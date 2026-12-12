// Generates the CV from the same content the website uses (lib/content.ts),
// so the two never drift apart.
//
//   pnpm cv          → writes cv/cv.html and public/cv.pdf
//
// Needs Google Chrome or Microsoft Edge installed (used headless to print the PDF).

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { experience, periodLabel, profile, projects, stack } from "../lib/content.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const htmlOut = join(root, "cv", "cv.html");
const pdfOut = join(root, "public", "cv.pdf");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Which project backs each experience entry.
const PROJECT_FOR = { "Go-Roadee": "go-roadee", "Integra Health": "integra-health", Pagia: "pagia", Freelance: "cubeberify" };

const contact = [
  esc(`${profile.location} (${profile.utc})`),
  `<a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>`,
  ...profile.socials.filter((s) => s.label !== "X").map((s) => `<a href="${esc(s.href)}">${esc(bare(s.href))}</a>`),
];
if (process.env.NEXT_PUBLIC_SITE_URL) {
  contact.push(`<a href="${esc(profile.siteUrl)}">${esc(bare(profile.siteUrl))}</a>`);
}

const work = experience
  .filter((e) => PROJECT_FOR[e.org])
  .map((e) => {
    const p = projects.find((x) => x.slug === PROJECT_FOR[e.org]);
    const links = p.links
      .map((l) => (l.live ? `<a href="${esc(l.href)}">${esc(l.label)}</a>${l.note ? ` (${esc(l.note)})` : ""}` : `${esc(l.label)} (${esc(l.note ?? "coming soon")})`))
      .join(" · ");
    return `
    <article class="job">
      <header>
        <h3>${esc(e.org)} <span class="role">${esc(e.role)}</span></h3>
        <span class="when">${esc(periodLabel(e))}</span>
      </header>
      <p class="what">${p.name === e.org ? "" : `${esc(p.name)}: `}${esc(p.summary)}</p>
      <ul>${p.built.map((b) => `<li><strong>${esc(b.title)}:</strong> ${esc(b.body)}</li>`).join("")}</ul>
      <p class="meta"><span>${esc(p.stack.join(" · "))}</span>${links ? `<span>${links}</span>` : ""}<span>${esc(p.status.label)}</span></p>
    </article>`;
  })
  .join("");

const training = experience.filter((e) => !PROJECT_FOR[e.org]);

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(profile.name)} — CV</title>
<style>
  @page { size: A4; margin: 12mm 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 9.6pt/1.4 "Segoe UI", "Helvetica Neue", Arial, sans-serif; color: #17171a; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 22pt; letter-spacing: -0.02em; margin: 0; }
  .title { font-size: 12pt; color: #3a3a40; margin: 2px 0 6px; }
  .contact { font-size: 9pt; color: #55555c; display: flex; flex-wrap: wrap; gap: 4px 14px; }
  h2 { font-size: 8.5pt; letter-spacing: 0.14em; text-transform: uppercase; color: #2b45ff; margin: 12px 0 5px; padding-bottom: 3px; border-bottom: 1px solid #e3e3e8; }
  .summary { margin: 0; }
  .skills { display: grid; grid-template-columns: 82px 1fr; gap: 2px 10px; margin: 0; }
  .skills dt { color: #55555c; }
  .skills dd { margin: 0; }
  .job { margin-bottom: 8px; break-inside: avoid; }
  .job header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .job h3 { font-size: 11pt; margin: 0; }
  .role { font-weight: 400; color: #3a3a40; }
  .when { font-size: 9pt; color: #55555c; white-space: nowrap; }
  .what { margin: 2px 0 3px; }
  ul { margin: 0; padding-left: 16px; }
  li { margin: 1px 0; }
  .meta { margin: 4px 0 0; font-size: 8.5pt; color: #55555c; display: flex; flex-wrap: wrap; gap: 2px 12px; }
  .row { display: flex; justify-content: space-between; gap: 12px; }
</style>
</head>
<body>
  <h1>${esc(profile.name)}</h1>
  <p class="title">${esc(profile.title)} · ${esc(profile.availability)}</p>
  <p class="contact">${contact.map((c) => `<span>${c}</span>`).join("")}</p>

  <h2>Summary</h2>
  <p class="summary">${esc(profile.pitch)}</p>

  <h2>Skills</h2>
  <dl class="skills">${stack.map((g) => `<dt>${esc(g.group)}</dt><dd>${esc(g.items.join(", "))}</dd>`).join("")}</dl>

  <h2>Experience</h2>
  ${work}

  <h2>Education &amp; training</h2>
  ${training
    .map(
      (t) => `<div class="row"><span><strong>${esc(t.org)}</strong>, ${esc(t.role)}</span><span class="when">${esc(t.period)}</span></div>`,
    )
    .join("")}
</body>
</html>
`;

mkdirSync(dirname(htmlOut), { recursive: true });
writeFileSync(htmlOut, html);
console.log("✓ wrote", htmlOut);

const browsers = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const browser = browsers.find((b) => existsSync(b));
if (!browser) {
  console.error("✗ No Chrome/Edge found. Set CHROME_PATH, or open cv/cv.html and print it to PDF yourself.");
  process.exit(1);
}

execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${pdfOut}`,
  pathToFileURL(htmlOut).href,
], { stdio: "ignore" });
console.log("✓ wrote", pdfOut);
