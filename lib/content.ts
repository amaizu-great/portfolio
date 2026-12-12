// ─────────────────────────────────────────────────────────────
// Every piece of copy on the site lives in this file.
// Anything marked  TODO  is waiting on something from you.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Great Amaizu",
  firstName: "Great",
  title: "Full-stack & mobile developer",
  pitch:
    "I build products end to end: Next.js on the web, React Native and Expo on mobile, and NestJS with MongoDB behind them. Shipping on the web since 2023.",
  location: "Port Harcourt, Nigeria",
  timezone: "Africa/Lagos",
  utc: "UTC+1",
  since: 2023,
  availability: "Open to remote roles: frontend, backend, full-stack and mobile",
  email: "greatamaizu@gmail.com", // TODO: confirm this is the address you want recruiters to use
  cv: "/cv.pdf", // TODO: add your CV at public/cv.pdf
  socials: [
    // TODO: confirm these are still current
    { label: "GitHub", href: "https://github.com/amaizu-great" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/great-amaizu-b6965b238/" },
    { label: "X", href: "https://x.com/amaizu_great" },
  ],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000", // TODO: set NEXT_PUBLIC_SITE_URL when deployed
};

export const stack = [
  { group: "Languages", items: ["TypeScript", "JavaScript"] },
  { group: "Web", items: ["Next.js", "React", "Tailwind CSS", "PWA"] },
  { group: "Mobile", items: ["React Native", "Expo"] },
  { group: "Backend", items: ["Node.js", "NestJS", "REST APIs"] },
  { group: "Data", items: ["MongoDB"] },
];

/** Maps each role you're applying for to proof from your projects. */
export const roles = [
  {
    role: "Frontend",
    line: "Fast, accessible interfaces in Next.js and React, from landing pages to installable PWAs.",
    proof: ["Integra Health portal", "pagia.io", "cubeberify.com", "Go-Roadee admin"],
  },
  {
    role: "Backend",
    line: "NestJS APIs on Node.js and MongoDB, structured with modules, guards and DTOs.",
    proof: ["Go-Roadee backend"],
  },
  {
    role: "Full-stack",
    line: "One person across the whole system: database, API, web dashboard and mobile client.",
    proof: ["Go-Roadee platform"],
  },
  {
    role: "Mobile",
    line: "Production React Native apps with Expo, from navigation and state to release builds.",
    proof: ["Go-Roadee rider & driver apps", "Pagia app"],
  },
];

export type Shot = {
  label: string;
  hint: string;
  src: string | null; // put the file in public/work/<slug>/ and set the path here
  srcDark?: string; // optional dark-mode version; when set, `src` shows in light mode and this in dark mode
  size?: [width: number, height: number]; // pixel size of the image, so the frame matches it (no cropping)
  bar?: { light: string; dark?: string }; // phone shots: status-bar colour = top colour of the screenshot (light image, dark image)
  kind: "desktop" | "phone";
};

export type Project = {
  slug: string;
  name: string;
  kicker: string;
  summary: string;
  role: string; // TODO: confirm your title on each project
  period?: string; // TODO: add dates, e.g. "2024 — 2025"
  platforms: string[];
  stack: string[];
  status: { label: string; tone: "live" | "soon" | "demo" | "info" };
  links: { label: string; href: string; live: boolean; note?: string }[];
  accent: string;
  overview: string[];
  built: { title: string; body: string }[]; // TODO: check these details match what you actually built
  shots: Shot[];
};

export const projects: Project[] = [
  {
    slug: "go-roadee",
    name: "Go-Roadee",
    kicker: "Ride-hailing platform · Nigeria",
    summary:
      "A Nigerian ride-hailing platform: rider app, driver app, admin dashboard and the backend that connects them.",
    role: "Full-stack & mobile developer",
    period: "Nov 2026 — Dec 2026 · Current",
    platforms: ["iOS", "Android", "Web admin", "API"],
    stack: ["React Native", "Expo", "TypeScript", "NestJS", "Node.js", "MongoDB"],
    status: { label: "Apps launching soon", tone: "soon" },
    links: [
      { label: "go-roadee.com", href: "https://go-roadee.com", live: false, note: "Landing page coming soon" },
      // TODO: add App Store / Play Store links when the apps are published
    ],
    accent: "#F5B91C",
    overview: [
      "Go-Roadee is a ride-hailing platform built for Nigerian cities. It has four parts: a rider app, a driver app, an admin dashboard and the backend they all share.",
      "I work across all four. It's the project that best shows how I build a product end to end.",
    ],
    built: [
      {
        title: "Rider app",
        body: "Expo / React Native app for riders.",
      },
      {
        title: "Driver app",
        body: "A separate Expo / React Native app for drivers.",
      },
      {
        title: "Admin dashboard",
        body: "Web dashboard for running the platform.",
      },
      {
        title: "Backend",
        body: "NestJS API on MongoDB that serves both apps and the dashboard.",
      },
    ],
    shots: [
      // Driver app screens, captured from the app running in a browser with its built-in demo data.
      // The map layer was swapped at capture time for a Google-Maps-style one (the app ships an illustrated placeholder map).
      { label: "Driver app: new trip request", hint: "Incoming request with fare, pickup and drop-off", src: "/work/go-roadee/driver-request-light.webp", srcDark: "/work/go-roadee/driver-request-dark.webp", size: [1179, 2556], bar: { light: "#f3f4f6", dark: "#242f3e" }, kind: "phone" },
      { label: "Driver app: picking up the rider", hint: "Turn-by-turn to the pickup point", src: "/work/go-roadee/driver-pickup-light.webp", srcDark: "/work/go-roadee/driver-pickup-dark.webp", size: [1179, 2556], bar: { light: "#f3f4f6", dark: "#242f3e" }, kind: "phone" },
      { label: "Driver app: trip in progress", hint: "Dropping off the rider", src: "/work/go-roadee/driver-ontrip-light.webp", srcDark: "/work/go-roadee/driver-ontrip-dark.webp", size: [1179, 2556], bar: { light: "#f3f4f6", dark: "#242f3e" }, kind: "phone" },
    ],
  },
  {
    slug: "pagia",
    name: "Pagia",
    kicker: "Digital library for African stories",
    summary:
      "A reading and publishing platform for African literature. I rebuilt the website and designed and built the mobile app.",
    role: "Frontend & mobile developer",
    period: "21 Apr 2025 — 21 Jul 2025",
    platforms: ["Web", "iOS", "Android"],
    stack: ["Next.js", "React Native", "Expo", "TypeScript", "Tailwind CSS"],
    status: { label: "Site live · App in demo", tone: "demo" },
    links: [
      { label: "pagia.io", href: "https://pagia.io", live: true },
      // TODO: add a demo video or Expo preview link for the app
    ],
    accent: "#22C55E",
    overview: [
      "Pagia lets readers discover and read African stories, authors publish and earn from their books, and bookstores open digital storefronts.",
      "After the team lost its designer I redesigned and rebuilt the website, then designed and built the mobile app myself. The app isn't on the stores yet, so it's shown here as a demo.",
    ],
    built: [
      {
        title: "Website (live)",
        body: "Redesigned and rebuilt the pagia.io website.",
      },
      {
        title: "Mobile app (demo)",
        body: "Designed and built the whole Expo app. Not on the app stores yet.",
      },
      {
        title: "Product design",
        body: "Took over UI design for the website and the app after the team's designer left.",
      },
    ],
    shots: [
      { label: "pagia.io: home", hint: "Hero section, 1440px wide", src: "/work/pagia/home.webp", size: [1918, 821], kind: "desktop" },
      { label: "App: discover", hint: "Home / discovery screen", src: "/work/pagia/app-discover-light.webp", srcDark: "/work/pagia/app-discover-dark.webp", size: [1179, 2406], bar: { light: "#f7f7f7", dark: "#070e0e" }, kind: "phone" },
      { label: "App: book detail", hint: "Book page with read, buy and stats", src: "/work/pagia/app-book-light.webp", srcDark: "/work/pagia/app-book-dark.webp", size: [1179, 2406], bar: { light: "#555c62", dark: "#52595f" }, kind: "phone" },
      { label: "App: reader", hint: "Reader opening a book", src: "/work/pagia/app-reader.webp", size: [1179, 2406], bar: { light: "#f4ecd8" }, kind: "phone" },
    ],
  },
  {
    slug: "integra-health",
    name: "Integra Health",
    kicker: "Digital health · Nigeria",
    summary:
      "Digital health company behind HealthDocX. I'm a frontend developer there, working on the HDX patient portal, a Next.js progressive web app.",
    role: "Frontend developer",
    period: "Jan 2026 — Present",
    platforms: ["Web", "Installable PWA"],
    stack: ["Next.js", "React", "TypeScript", "PWA", "Tailwind CSS"],
    status: { label: "Current role", tone: "live" },
    links: [
      { label: "integrahealth.africa", href: "https://www.integrahealth.africa", live: true },
    ],
    accent: "#3B82F6",
    overview: [
      "Integra Health Services is a Nigerian digital health company. Its products include HealthDocX, digital patient records for clinics and hospitals, and the HDX patient portal.",
      "I joined as a frontend developer in January 2026 and work on the patient portal.",
      "The portal is a Next.js PWA, so patients can install it on their phone's home screen like an app without going through an app store.",
    ],
    built: [
      {
        title: "Patient-facing UI",
        body: "Built the patient portal frontend in Next.js and TypeScript.",
      },
      {
        title: "Installable PWA",
        body: "Shipped as a progressive web app, so patients can install it on their phone like an app.",
      },
    ],
    shots: [
      { label: "integrahealth.africa: home", hint: "Homepage, 1440px wide", src: "/work/integra-health/home.webp", size: [2880, 1800], kind: "desktop" },
      { label: "integrahealth.africa on mobile", hint: "Homepage on a phone", src: "/work/integra-health/phone.webp", size: [1179, 2556], bar: { light: "#f7f7f7" }, kind: "phone" },
    ],
  },
  {
    slug: "cubeberify",
    name: "Cubeberify",
    kicker: "Client landing page · Next.js",
    summary:
      "Marketing site for a service that builds websites and runs Facebook and Instagram ads for small businesses. Built in Next.js for a client.",
    role: "Freelance web developer",
    platforms: ["Web"],
    stack: ["Next.js", "React", "TypeScript"],
    status: { label: "Live", tone: "live" },
    links: [{ label: "cubeberify.com", href: "https://www.cubeberify.com", live: true }],
    accent: "#F97316",
    overview: [
      "Cubeberify helps small businesses get found online with websites and ads, and sends new leads straight to WhatsApp.",
      "I built their marketing site in Next.js as a client project. It covers services, how it works, pricing, a client case study, FAQ and contact.",
    ],
    built: [
      {
        title: "Marketing site",
        body: "Built the whole landing page in Next.js, from the hero to services, pricing, the case study and FAQ.",
      },
      {
        title: "Lead flow",
        body: "The calls to action open a WhatsApp chat with the business, the channel it sells through.",
      },
      {
        title: "English & French",
        body: "The site is available in both English and French.",
      },
    ],
    shots: [
      { label: "cubeberify.com: home", hint: "Hero section, 1440px wide", src: "/work/cubeberify/home-light.webp", srcDark: "/work/cubeberify/home-dark.webp", size: [1893, 823], kind: "desktop" },
      { label: "cubeberify.com on mobile", hint: "Homepage on a phone", src: "/work/cubeberify/phone-light.webp", srcDark: "/work/cubeberify/phone-dark.webp", size: [1179, 1934], bar: { light: "#fbfdf8", dark: "#0b1109" }, kind: "phone" },
    ],
  },
];

export const experience = [
  // TODO: add a date for the Cubeberify freelance entry
  {
    org: "Go-Roadee",
    role: "Full-stack & mobile developer",
    period: "Nov 2026 — Dec 2026",
    current: true,
    note: "Rider and driver apps in Expo, admin dashboard and NestJS + MongoDB backend.",
  },
  {
    org: "Integra Health",
    role: "Frontend developer",
    period: "Jan 2026 — Present",
    current: true,
    note: "Frontend on the HDX patient portal, a Next.js PWA.",
  },
  {
    org: "Pagia",
    role: "Frontend & mobile developer",
    period: "Apr 2025 — Jul 2025",
    current: false,
    note: "Rebuilt pagia.io and designed and built the Expo app.",
  },
  {
    org: "Freelance",
    role: "Web developer",
    period: "",
    current: false,
    note: "Next.js marketing site for Cubeberify (client).",
  },
  {
    org: "AltSchool Africa",
    role: "Software engineering (frontend)",
    period: "2023 — 2024",
    current: false,
    note: "Formal training in frontend engineering.",
  },
];

/** "Nov 2026 — Dec 2026 · Current"; "Present" already implies current. */
export function periodLabel(e: { period: string; current: boolean }) {
  if (!e.period) return e.current ? "Current" : "";
  return e.current && !e.period.includes("Present") ? `${e.period} · Current` : e.period;
}

export const about = [
  "I started building for the web in 2023 and moved quickly from frontend into the whole stack. Today I'm comfortable owning a feature from the MongoDB schema and the NestJS endpoint through to the screen in a React Native app.",
  "I've often been the only person between a design and a shipped product, and sometimes I've been the designer too. So I care about the details people notice: fast loads, smooth interactions and code the next developer can pick up.",
  "Away from the keyboard I play football, support Manchester United and watch a lot of anime.",
];
