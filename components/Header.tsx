import Link from 'next/link';
import type { Lang } from '@/data/i18n';
import { dict } from '@/data/i18n';
import { LangToggle } from './LangToggle';

export function Header({ lang }: { lang: Lang }) {
  const d = dict[lang];

  const items = [
    { href: '#home', label: d.nav.home },
    { href: '#about', label: d.nav.about },
    { href: '#projects', label: d.nav.projects },
    { href: '#experience', label: d.nav.experience },
    { href: '#interventions', label: d.nav.interventions },
    { href: '#contact', label: d.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-bg/80 border-b border-line">
      <div className="max-w-[1120px] mx-auto px-6 py-3 flex items-center justify-between gap-6">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-kicker text-muted">
            Portfólio institucional
          </p>
          <p className="text-sm font-medium truncate">
            Economia & Turismo · Braga
          </p>
        </div>

        <nav className="hidden md:flex items-center gap-5 text-sm text-muted">
          {items.map((it) => (
            <Link key={it.href} href={it.href} className="hover:text-fg">
              {it.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangToggle />
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center rounded-full border border-line px-3 py-1.5 text-xs hover:border-muted"
          >
            {d.nav.contact}
          </a>
        </div>
      </div>
    </header>
  );
}
