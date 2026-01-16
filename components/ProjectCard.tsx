import type { Lang } from '@/data/i18n';
import type { Project } from '@/data/projects';

export function ProjectCard({
  lang,
  project,
  onOpen,
}: {
  lang: Lang;
  project: Project;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="text-left w-full border border-line bg-bg hover:border-muted transition rounded-2xl p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-kicker text-muted">
            {project.year} · {project.scope[lang]}
          </p>
          <h3 className="mt-2 font-serif text-xl leading-snug">
            {project.title[lang]}
          </h3>
        </div>
        <span className="text-xs text-muted whitespace-nowrap">
          {project.tags[0]}
        </span>
      </div>

      <p className="mt-3 text-sm text-muted leading-relaxed">
        {project.excerpt[lang]}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.slice(0, 3).map((t) => (
          <span
            key={t}
            className="text-xs rounded-full border border-line px-2 py-1 text-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </button>
  );
}
