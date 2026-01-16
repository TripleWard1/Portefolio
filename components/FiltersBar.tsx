'use client';

import type { ProjectTag } from '@/data/projects';

export function FiltersBar({
  tags,
  active,
  onChange,
}: {
  tags: ProjectTag[];
  active: ProjectTag | 'all';
  onChange: (next: ProjectTag | 'all') => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onChange('all')}
        className={`text-xs rounded-full border px-3 py-1.5 ${
          active === 'all'
            ? 'bg-fg text-bg border-fg'
            : 'border-line text-muted hover:text-fg'
        }`}
      >
        All
      </button>
      {tags.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onChange(t)}
          className={`text-xs rounded-full border px-3 py-1.5 ${
            active === t
              ? 'bg-fg text-bg border-fg'
              : 'border-line text-muted hover:text-fg'
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
