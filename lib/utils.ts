import type { Lang } from '@/data/i18n';

export function getLang(input?: string | null): Lang {
  return input === 'en' ? 'en' : 'pt';
}

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}
