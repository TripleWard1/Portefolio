'use client';

import { useMemo, useState } from 'react';
import type { Lang } from '@/data/i18n';
import { projects, type Project, type ProjectTag } from '@/data/projects';
import { FiltersBar } from '@/components/FiltersBar';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectCaseStudy } from '@/components/ProjectCaseStudy';

export default function ProjectsClient({ lang }: { lang: Lang }) {
  const [active, setActive] = useState<ProjectTag | 'all'>('all');
  const [open, setOpen] = useState<Project | null>(null);

  const allTags = useMemo(() => {
    const s = new Set<ProjectTag>();
    projects.forEach((p) => p.tags.forEach((t) => s.add(t)));
    return Array.from(s);
  }, []);

  const filtered = useMemo(() => {
    if (active === 'all') return projects;
    return projects.filter((p) => p.tags.includes(active));
  }, [active]);

  return (
    <>
      <div className="flex items-center justify-between flex-wrap gap-4">
        <FiltersBar tags={allTags} active={active} onChange={setActive} />
        <p className="text-xs text-muted">
          {filtered.length} {lang === 'pt' ? 'projetos' : 'projects'}
        </p>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {filtered.map((p) => (
          <ProjectCard
            key={p.id}
            lang={lang}
            project={p}
            onOpen={() => setOpen(p)}
          />
        ))}
      </div>

      {open ? (
        <ProjectCaseStudy
          lang={lang}
          project={open}
          onClose={() => setOpen(null)}
        />
      ) : null}
    </>
  );
}
