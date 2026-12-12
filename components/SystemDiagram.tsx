/**
 * Hero visual: the system Great builds, with data packets flowing between
 * the mobile app, the API, the database and the web app. Pure SVG + CSS.
 */
const NODES = [
  { id: "mobile", x: 70, y: 70, label: "Mobile app", sub: "React Native · Expo" },
  { id: "web", x: 70, y: 290, label: "Web app", sub: "Next.js · React" },
  { id: "api", x: 300, y: 180, label: "API", sub: "NestJS · Node.js" },
  { id: "db", x: 300, y: 330, label: "Database", sub: "MongoDB" },
];

const EDGES = [
  { d: "M150 92 C 230 92, 220 170, 260 178", delay: "0s" },
  { d: "M150 312 C 230 312, 220 200, 260 190", delay: "0.9s" },
  { d: "M300 214 L 300 300", delay: "1.6s" },
  { d: "M260 196 C 210 220, 210 280, 150 300", delay: "2.2s" },
];

export default function SystemDiagram() {
  return (
    <figure className="relative w-full max-w-[460px]" aria-label="Diagram: mobile and web apps talk to a NestJS API backed by MongoDB">
      <svg viewBox="0 0 420 400" className="w-full overflow-visible" role="img" aria-hidden>
        {EDGES.map((e, i) => (
          <g key={i}>
            <path d={e.d} fill="none" stroke="var(--line)" strokeWidth="1.5" />
            <path
              d={e.d}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="flow"
              style={{ ["--d" as string]: e.delay }}
            />
          </g>
        ))}

        {NODES.map((n) => {
          const w = n.id === "api" || n.id === "db" ? 150 : 160;
          const x = n.id === "api" || n.id === "db" ? n.x - 40 : n.x - 70;
          return (
            <g key={n.id}>
              {n.id === "api" && (
                <rect x={x} y={n.y - 32} width={w} height={64} rx={14} fill="none" stroke="var(--accent)" className="pulse-ring" />
              )}
              <rect x={x} y={n.y - 32} width={w} height={64} rx={14} fill="var(--surface)" stroke="var(--line)" />
              <circle cx={x + 18} cy={n.y - 10} r={3.5} fill="var(--accent)" />
              <text x={x + 30} y={n.y - 6} fill="var(--fg)" fontSize="14" fontWeight="600" fontFamily="var(--font-geist-sans)">
                {n.label}
              </text>
              <text x={x + 18} y={n.y + 16} fill="var(--muted)" fontSize="11" fontFamily="var(--font-geist-mono)">
                {n.sub}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-center font-mono text-[11px] text-muted">
        What I build: every layer, end to end
      </figcaption>
    </figure>
  );
}
