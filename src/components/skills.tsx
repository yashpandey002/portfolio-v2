const SKILLS: { group: string; items: string; perch?: string }[] = [
  { group: "languages", items: "Python, Typescript" },
  {
    group: "backend",
    items: "Node.js, FastAPI, Next.js, Hono, Express",
    // the football lands on this word
    perch: "FastAPI",
  },
  { group: "frontend", items: "React, Tailwind CSS, Shadcn UI" },
  { group: "data", items: "PostgreSQL, Redis" },
  { group: "tooling", items: "Docker" },
  { group: "observability", items: "Uptrace" },
];

export function Skills() {
  return (
    <section className="sect" id="skills" aria-label="Skills">
      <div className="side">
        <h2 className="label">skills</h2>
      </div>
      <dl className="kit">
        {SKILLS.map(({ group, items, perch }) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              {perch ? (
                <span>
                  {items.split(perch)[0]}
                  <span data-perch="skills">{perch}</span>
                  {items.split(perch)[1]}
                </span>
              ) : (
                items
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
