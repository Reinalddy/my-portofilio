import { PROFILE } from '../../../data/portfolio';
import { usePortfolioStore } from '../../../store/usePortfolioStore';

export function AboutApp() {
  const openWindow = usePortfolioStore((s) => s.openWindow);

  return (
    <div className="space-y-6 p-5 text-[#f4efe6]">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#332f2b] pb-5">
        <div className="space-y-1.5">
          <p className="font-mono-tech text-xs text-[#d97742]">
            {PROFILE.location}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#f4efe6]">
            {PROFILE.name}
          </h1>
          <p className="text-sm text-[#c7bfb4]">{PROFILE.title}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={PROFILE.cvPath}
            download="cv_reinalddy_software_engineering.pdf"
            className="inline-flex min-h-[38px] items-center rounded-md bg-[#d97742] px-3.5 py-2 text-xs font-semibold text-[#181614] transition-colors hover:bg-[#e58854]"
          >
            Download CV (PDF)
          </a>
          <button
            type="button"
            onClick={() => openWindow('projects')}
            className="inline-flex min-h-[38px] items-center rounded-md border border-[#3d3833] bg-[#25221f] px-3.5 py-2 text-xs font-medium text-[#f4efe6] transition-colors hover:border-[#575049]"
          >
            View Projects
          </button>
        </div>
      </div>

      {/* Summary */}
      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#a9a095]">
          Profile
        </h2>
        <p className="text-sm leading-relaxed text-[#e3ddd3]">{PROFILE.summary}</p>
      </section>

      {/* Key Achievements - asymmetric editorial list */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#a9a095]">
          Key Engineering Highlights
        </h2>
        <div className="divide-y divide-[#2d2925] rounded-md border border-[#2d2925] bg-[#161513]">
          {PROFILE.achievements.map((item) => (
            <div key={item.title} className="p-3.5">
              <h3 className="text-sm font-semibold text-[#f4efe6]">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#bfb7ac]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="flex flex-wrap items-baseline justify-between gap-2 rounded-md border border-[#2d2925] bg-[#161513] p-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#a9a095]">
            Education
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[#f4efe6]">
            {PROFILE.education.institution}
          </h3>
          <p className="text-xs text-[#c7bfb4]">{PROFILE.education.degree}</p>
        </div>
        <span className="font-mono-tech text-xs text-[#a9a095]">
          {PROFILE.education.period}
        </span>
      </section>
    </div>
  );
}
