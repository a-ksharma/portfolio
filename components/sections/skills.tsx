import { skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[var(--rule)] py-12 sm:py-16"
    >
      <div className="space-y-8">
        <h2
          id="skills-heading"
          className="text-2xl font-bold tracking-tight text-[var(--text)]"
        >
          Skills
        </h2>

        <dl className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.category} className="space-y-1.5">
              <dt className="font-[family-name:var(--font-heading)] text-sm font-semibold text-[var(--text)]">
                {group.category}
              </dt>
              <dd className="text-sm leading-relaxed text-[var(--muted)]">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
