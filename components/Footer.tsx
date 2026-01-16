import type { Lang } from '@/data/i18n';

export function Footer({ lang }: { lang: Lang }) {
  const note =
    lang === 'pt'
      ? 'Documento digital — versão editorial. Atualizado conforme projetos e contextos institucionais.'
      : 'Digital document — editorial version. Updated as projects and institutional contexts evolve.';

  return (
    <footer className="border-t border-line">
      <div className="max-w-[1120px] mx-auto px-6 py-8 text-sm text-muted">
        <p>{note}</p>
        <p className="mt-2 text-xs">
          © {new Date().getFullYear()} · Economia & Turismo · Município de Braga
        </p>
      </div>
    </footer>
  );
}
