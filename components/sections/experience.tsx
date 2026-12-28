import { experiences } from "@/content/experience";
import { educationList } from "@/content/education";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[var(--rule)] py-12 sm:py-16"
    >
      <div className="space-y-10">
        <h2
          id="experience-heading"
          className="text-2xl font-bold tracking-tight text-[var(--text)]"
        >
          Experience &amp; Education
        </h2>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <article
              key={`${exp.company}-${exp.startDate}`}
              className="prose-measure space-y-3 border-b border-[var(--rule)] pb-8 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)]">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-[var(--muted)]">
                    {exp.company} &middot; {exp.location}
                  </p>
                </div>
                <p className="text-sm text-[var(--muted)] sm:shrink-0">
                  {exp.startDate} - {exp.endDate}
                </p>
              </div>

              {exp.bullets.length > 0 && (
                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text)]">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {exp.stack.length > 0 && (
                <ul
                  aria-label={`${exp.company} stack`}
                  className="flex flex-wrap gap-2 pt-1"
                >
                  {exp.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-[var(--rule)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        <div className="space-y-6 border-t border-[var(--rule)] pt-8">
          <h3 className="text-lg font-semibold text-[var(--text)]">Education</h3>
          <div className="space-y-4">
            {educationList.map((edu) => (
              <div
                key={`${edu.institution}-${edu.startDate}`}
                className="prose-measure flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <p className="text-base font-semibold text-[var(--text)]">
                    {edu.degree}
                  </p>
                  <p className="text-sm text-[var(--muted)]">
                    {edu.institution} &middot; {edu.location}
                  </p>
                </div>
                <p className="text-sm text-[var(--muted)] sm:shrink-0">
                  {edu.startDate} - {edu.endDate}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
