'use client';

import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { Lang } from '@/data/i18n';
import { getLang } from '@/lib/utils';

export function LangToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const lang = useMemo<Lang>(() => getLang(sp.get('lang')), [sp]);

  function setLang(next: Lang) {
    const params = new URLSearchParams(sp.toString());
    params.set('lang', next);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-line bg-bg px-1 py-1">
      <button
        type="button"
        onClick={() => setLang('pt')}
        className={`px-2 py-1 text-xs rounded-full ${
          lang === 'pt' ? 'bg-fg text-bg' : 'text-muted hover:text-fg'
        }`}
        aria-pressed={lang === 'pt'}
      >
        PT
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2 py-1 text-xs rounded-full ${
          lang === 'en' ? 'bg-fg text-bg' : 'text-muted hover:text-fg'
        }`}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
    </div>
  );
}
