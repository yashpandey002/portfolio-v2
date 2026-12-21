type Job = {
  when: string;
  company: string;
  role: string;
  current?: boolean;
  /** part of the company name the football lands on */
  perch?: string;
};

const JOBS: Job[] = [
  {
    when: "March 2025 – Present",
    company: "Snowmountain AI, Qwikbuild",
    perch: "Qwikbuild",
    role: "Founding Engineer",
    current: true,
  },
  {
    when: "March 2024 – August 2024",
    company: "Dhimath",
    role: "Fullstack Developer Intern",
  },
];

function WithPerch({
  text,
  perch,
  id,
}: {
  text: string;
  perch?: string;
  id: string;
}) {
  if (!perch || !text.includes(perch)) return text;
  const [before, after] = text.split(perch);
  return (
    <>
      {before}
      <span data-perch={id}>{perch}</span>
      {after}
    </>
  );
}

export function Work() {
  return (
    <section className="sect" id="work" aria-label="Experience">
      <div className="side">
        <h2 className="label">experience</h2>
      </div>
      <ol className="tl">
        {JOBS.map((job) => (
          <li className={job.current ? "now" : undefined} key={job.company}>
            <span className="when">{job.when}</span>
            <span className="dot" aria-hidden="true">
              <i />
            </span>
            <div className="body">
              <h3>
                <WithPerch text={job.company} perch={job.perch} id="work" />
                {job.current ? <span className="tag">Now</span> : null}
              </h3>
              <div className="role">{job.role}</div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
