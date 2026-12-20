import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../../../data/portfolio';
import { useState } from 'react';
import { usePortfolioStore } from '../../../store/usePortfolioStore';

const REAL_METRICS = [
  {
    value: '1 min -> 1 ms',
    label: 'SQL Latency Optimization',
    note: 'Production query & pipeline tuning',
  },
  {
    value: '4+ Years',
    label: 'Engineering Experience',
    note: 'Backend, mobile, AI & IT ops',
  },
  {
    value: `${PROJECTS.length} Systems`,
    label: 'Shipped & Documented',
    note: 'Finance, streaming, CRM & AI',
  },
] as const;

export function AboutApp() {
  const openWindow = usePortfolioStore((s) => s.openWindow);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const container = target.closest('.reinos-scroll') as HTMLElement | null;
    if (!container) return;

    let top = 0;
    let node: HTMLElement | null = target;
    while (node && node !== container) {
      top += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }

    container.scrollTo({
      top: Math.max(0, top - 16),
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-6 p-5 text-[#f4efe6] sm:p-6">
      {/* ================= INTERNATIONAL CV HEADER ================= */}
      <div className="rounded-lg border border-[#38332d] bg-[#141311] p-5">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#d97742]/50 bg-[#1f1a16] text-xl font-bold tracking-tight text-[#f4efe6]">
              R<span className="text-[#d97742]">.</span>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#d97742]">
                  Curriculum Vitae
                </span>
                <span className="text-[#4a433c]">/</span>
                <span className="font-mono-tech text-[11px] text-[#a9a095]">
                  {PROFILE.location}
                </span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[#f4efe6] sm:text-[26px]">
                {PROFILE.name}
              </h1>
              <p className="text-sm text-[#cfc7bc]">
                {PROFILE.title} · Distributed Backends, Cross-Platform Mobile & AI
              </p>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap gap-2 sm:justify-end">
            <a
              href={PROFILE.cvPath}
              download="cv_reinalddy_software_engineering.pdf"
              className="inline-flex min-h-[38px] items-center rounded-md bg-[#d97742] px-3.5 py-2 text-xs font-semibold text-[#181614] transition-colors hover:bg-[#e58854]"
            >
              Download PDF
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[38px] items-center rounded-md border border-[#3d3833] bg-[#1e1c19] px-3 py-2 text-xs font-medium text-[#f4efe6] transition-colors hover:border-[#d97742]"
            >
              {copied ? 'Email Copied' : 'Copy Email'}
            </button>
            <button
              type="button"
              onClick={() => openWindow('contact')}
              className="inline-flex min-h-[38px] items-center rounded-md border border-[#3d3833] bg-[#1e1c19] px-3 py-2 text-xs font-medium text-[#f4efe6] transition-colors hover:border-[#5b534b]"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Contact & Links Row */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#282420] pt-3.5 text-xs text-[#c7bfb4]">
          <span className="font-mono-tech">{PROFILE.email}</span>
          <span className="text-[#4a433c]">·</span>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-[#f4efe6] underline-offset-4 hover:text-[#d97742] hover:underline"
          >
            github.com/Reinalddy
          </a>
          <span className="text-[#4a433c]">·</span>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-[#f4efe6] underline-offset-4 hover:text-[#d97742] hover:underline"
          >
            linkedin.com/in/reinalddy
          </a>
        </div>

        {/* Verified Metrics Strip */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#282420] pt-4 sm:grid-cols-3">
          {REAL_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-0.5">
              <p className="font-mono-tech text-base font-semibold text-[#f4efe6]">
                {metric.value}
              </p>
              <p className="text-xs font-medium text-[#d97742]">{metric.label}</p>
              <p className="text-[11px] text-[#9e958a]">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Section Jump Bar (Single-page continuous CV) */}
      <nav
        aria-label="CV sections"
        className="flex flex-wrap items-center gap-2 border-b border-[#2e2a26] pb-3 text-xs"
      >
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8f877d]">
          Jump to:
        </span>
        {[
          { id: 'cv-summary', label: 'Summary' },
          { id: 'cv-experience', label: 'Experience' },
          { id: 'cv-skills', label: 'Technical Stack' },
          { id: 'cv-projects', label: 'Projects' },
          { id: 'cv-education', label: 'Education' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="rounded border border-[#2f2b27] bg-[#161513] px-2.5 py-1 text-[11px] font-medium text-[#d7d0c5] transition-colors hover:border-[#d97742] hover:text-[#f4efe6]"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* ================= 1. SUMMARY & ACHIEVEMENTS ================= */}
      <section id="cv-summary" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#d97742]">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-[#e3ddd3]">
            {PROFILE.summary}
          </p>
        </div>

        <div className="space-y-2.5 lg:col-span-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#d97742]">
            Key Achievements
          </h2>
          <div className="space-y-2">
            {PROFILE.achievements.map((item, idx) => (
              <div
                key={item.title}
                className="flex gap-3 rounded-md border border-[#2d2925] bg-[#161513] p-3"
              >
                <span className="font-mono-tech mt-0.5 text-xs font-semibold text-[#d97742]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-xs font-semibold text-[#f4efe6]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#bfb7ac]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 2. WORK EXPERIENCE ================= */}
      <section id="cv-experience" className="space-y-3 border-t border-[#2b2723] pt-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#d97742]">
            Work Experience
          </h2>
          <span className="font-mono-tech text-[11px] text-[#9e958a]">
            {EXPERIENCES.length} Roles
          </span>
        </div>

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

              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#d7d0c5]">
                {exp.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 3. TECHNICAL STACK ================= */}
      <section id="cv-skills" className="space-y-3 border-t border-[#2b2723] pt-5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#d97742]">
          Technical Stack
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="rounded-md border border-[#2f2b27] bg-[#161513] p-3.5"
            >
              <h3 className="text-xs font-semibold text-[#f4efe6]">
                {group.label}
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded border border-[#322d28] bg-[#1e1c19] px-2 py-0.5 text-[11px] text-[#e3ddd3]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 4. SELECTED PROJECTS ================= */}
      <section id="cv-projects" className="space-y-3 border-t border-[#2b2723] pt-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#d97742]">
            Selected Projects
          </h2>
          <button
            type="button"
            onClick={() => openWindow('projects')}
            className="font-mono-tech text-[11px] text-[#d97742] hover:underline"
          >
            Open Filterable View ({PROJECTS.length})
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PROJECTS.slice(0, 6).map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-md border border-[#2f2b27] bg-[#161513] p-3.5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#f4efe6]">
                      {project.name}
                    </h3>
                    <p className="font-mono-tech text-[11px] text-[#9e958a]">
                      {project.company}
                    </p>
                  </div>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded border border-[#474039] px-2 py-0.5 text-[11px] font-medium text-[#f4efe6] hover:border-[#d97742] hover:text-[#d97742]"
                    >
                      Live
                    </a>
                  ) : (
                    <span className="font-mono-tech text-[11px] text-[#8f877d]">
                      Private
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#cfc7bc]">
                  {project.description}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded bg-[#23201d] px-1.5 py-0.5 text-[10px] text-[#bfb7ac]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 5. EDUCATION ================= */}
      <section
        id="cv-education"
        className="flex flex-wrap items-baseline justify-between gap-2 rounded-md border border-[#2f2b27] bg-[#161513] p-4"
      >
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#d97742]">
            Education
          </h2>
          <h3 className="mt-1 text-sm font-semibold text-[#f4efe6]">
            {PROFILE.education.institution}
          </h3>
          <p className="text-xs text-[#cfc7bc]">{PROFILE.education.degree}</p>
          <p className="mt-1 text-xs text-[#9e958a]">{PROFILE.education.focus}</p>
        </div>
        <span className="font-mono-tech text-xs text-[#a9a095]">
          {PROFILE.education.period}
        </span>
      </section>
    </div>
  );
}
