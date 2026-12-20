import { useMemo, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../../../data/portfolio';

type FilterCategory = 'All' | ProjectItem['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Backend & Distributed',
  'Mobile & Full Stack',
  'AI & Data',
];

export function ProjectsApp() {
  const [category, setCategory] = useState<FilterCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat = category === 'All' || project.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.company.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-4 p-5 text-[#f4efe6]">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#332f2b] pb-4">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Project categories">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#d97742] text-[#181614]'
                    : 'bg-[#25221f] text-[#cfc8bd] hover:bg-[#302c28]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <label className="relative block">
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by tech or name..."
            className="w-48 rounded-md border border-[#3a3530] bg-[#141311] px-3 py-1.5 text-xs text-[#f4efe6] placeholder-[#8f877d] focus:border-[#d97742] focus:outline-none"
          />
        </label>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-md border border-[#2d2925] bg-[#161513] p-8 text-center">
          <p className="text-sm font-medium text-[#f4efe6]">
            No projects match "{query || category}".
          </p>
          <p className="mt-1 text-xs text-[#a9a095]">
            Clear the search filter or switch back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="mt-3 rounded-md bg-[#2a2622] px-3.5 py-1.5 text-xs font-medium text-[#f4efe6] hover:bg-[#38332e]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="rounded-md border border-[#2f2b27] bg-[#161513] p-4 transition-colors hover:border-[#4a433c]"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#f4efe6]">
                      {project.name}
                    </h3>
                    <span className="font-mono-tech text-[11px] text-[#a9a095]">
                      {project.company}
                    </span>
                  </div>
                  <p className="text-xs text-[#b5aca0]">{project.role}</p>
                </div>

                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded border border-[#474039] px-2.5 py-1 text-xs font-medium text-[#f4efe6] transition-colors hover:border-[#d97742] hover:text-[#d97742]"
                  >
                    Open Live
                  </a>
                ) : (
                  <span className="font-mono-tech rounded border border-[#2d2925] px-2 py-0.5 text-[11px] text-[#9c9388]">
                    Private
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[#dad3c8]">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded bg-[#23201d] px-2 py-0.5 text-[11px] text-[#c7bfb4]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
