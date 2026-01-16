import type { Lang } from '@/data/i18n';
import { dict } from '@/data/i18n';
import type { Project } from '@/data/projects';

export function ProjectCaseStudy({
  lang,
  project,
  onClose,
}: {
  lang: Lang;
  project: Project;
  onClose: () => void;
}) {
  const d = dict[lang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-fg/40 backdrop-blur-sm"
    >
      <div className="max-w-[980px] mx-auto px-6 py-10">
        <div className="bg-bg border border-line rounded-2xl overflow-hidden">
          <div className="p-6 md:p-8 border-b border-line">
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-kicker text-muted">
                  {project.year} · {project.scope[lang]} · {project.role[lang]}
                </p>
                <h2 className="mt-2 font-serif text-2xl md:text-[34px] leading-tight">
                  {project.title[lang]}
                </h2>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {project.excerpt[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-full border border-line px-3 py-1 text-xs hover:border-muted"
              >
                {lang === 'pt' ? 'Fechar' : 'Close'}
              </button>
            </div>
          </div>

          <div className="p-6 md:p-8 grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-7">
              <Block title={d.labels.methodology}>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted">
                  {project.methodology[lang].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Block>

              <Block title={d.labels.deliverables}>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted">
                  {project.deliverables[lang].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Block>

              <Block title={d.labels.impact}>
                <p className="text-sm text-muted leading-relaxed">
                  {project.impact[lang]}
                </p>
              </Block>

              {project.notes ? (
                <div className="border-t border-line pt-5">
                  <p className="text-xs uppercase tracking-kicker text-muted">
                    Nota
                  </p>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {project.notes[lang]}
                  </p>
                </div>
              ) : null}
            </div>

            <aside className="space-y-6">
              <Meta title={d.labels.partners}>
                <ul className="space-y-2 text-sm text-muted">
                  {project.partners.map((p) => (
                    <li
                      key={p}
                      className="border-b border-line pb-2 last:border-b-0"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </Meta>

              <Meta title={d.labels.indicators}>
                <div className="space-y-3">
                  {project.impact.indicators.map((k) => (
                    <div
                      key={k.value + k.label[lang]}
                      className="border border-line rounded-xl p-3"
                    >
                      <p className="text-xs uppercase tracking-kicker text-muted">
                        {k.label[lang]}
                      </p>
                      <p className="mt-1 font-serif text-lg">{k.value}</p>
                    </div>
                  ))}
                </div>
              </Meta>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-kicker text-muted">{title}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Meta({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-kicker text-muted">{title}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}
