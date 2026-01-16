import type { Metadata } from 'next';
import type { Lang } from '@/data/i18n';
import { dict } from '@/data/i18n';

export function buildPageMetadata(lang: Lang, title?: string): Metadata {
  const d = dict[lang];
  const t = title
    ? `${title} · ${d.hero.kicker}`
    : `Portfólio · ${d.hero.kicker}`;
  const desc = d.hero.lead;

  return {
    title: t,
    description: desc,
    openGraph: {
      title: t,
      description: desc,
      images: [
        {
          url: 'https://i.imgur.com/SvJ4bdR.jpeg',
          width: 1600,
          height: 900,
          alt: 'Capa editorial',
        },
      ],
    },
  };
}
