import { EXPERIENCES, SKILL_GROUPS } from '../../../data/portfolio';

export function ExperienceApp() {
  return (
    <div className="space-y-6 p-5 text-[#f4efe6]">
      {/* Work Timeline */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#a9a095]">
          Work History
        </h2>
        <div className="space-y-3">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="rounded-md border border-[#2f2b27] bg-[#161513] p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#f4efe6]">
                    {exp.role}
                  </h3>
                  <p className="text-xs text-[#d97742]">
                    {exp.company} · {exp.industry}
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-[#a9a095]">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#d7d0c5]">
                {exp.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#a9a095]">
          Core Technologies
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="rounded-md border border-[#2f2b27] bg-[#161513] p-3.5"
            >
              <h3 className="text-xs font-semibold text-[#f4efe6]">{group.label}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#c4bbb0]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
