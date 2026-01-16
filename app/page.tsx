import ProjectsClient from './projects-client';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Section } from '@/components/Section';
import { dict, type Lang } from '@/data/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { getLang } from '@/lib/utils';

export function generateMetadata({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}): Metadata {
  const lang = getLang(
    typeof searchParams?.lang === 'string' ? searchParams?.lang : null
  );
  return buildPageMetadata(lang);
}

export default function Page({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const lang: Lang = getLang(
    typeof searchParams?.lang === 'string' ? searchParams?.lang : null
  );
  const d = dict[lang];

  // Client-only state lives in a small component island below (ProjectsBlock).
  return (
    <main id="home">
      <Header lang={lang} />

      {/* HERO */}
      <div className="max-w-[1120px] mx-auto px-6 pt-10 md:pt-14 pb-10">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-kicker text-muted">
              {d.hero.kicker}
            </p>
            <h1 className="mt-3 font-serif text-4xl md:text-[56px] leading-[1.05]">
              {d.hero.title}
            </h1>
            <p className="mt-5 text-base md:text-lg text-muted leading-relaxed max-w-[62ch]">
              {d.hero.lead}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center rounded-full bg-fg text-bg px-5 py-2 text-sm hover:opacity-90"
              >
                {d.hero.ctaProjects}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-line px-5 py-2 text-sm hover:border-muted"
              >
                {d.hero.ctaContact}
              </a>
            </div>

            <div className="mt-10 grid sm:grid-cols-3 gap-4 border-t border-line pt-6">
              <Metric
                label={lang === 'pt' ? 'Projetos' : 'Projects'}
                value={
                  lang === 'pt'
                    ? 'Desenvolvimento turístico'
                    : 'Tourism development'
                }
              />
              <Metric
                label={lang === 'pt' ? 'Financiamento' : 'Funding'}
                value={
                  lang === 'pt'
                    ? 'Candidaturas · evidência'
                    : 'Applications · evidence'
                }
              />
              <Metric
                label={lang === 'pt' ? 'Parcerias' : 'Partnerships'}
                value={
                  lang === 'pt' ? 'Governance · redes' : 'Governance · networks'
                }
              />
            </div>
          </div>

          <div className="md:col-span-5">
            <figure className="border border-line rounded-2xl overflow-hidden bg-bg">
              <div className="relative aspect-[4/5]">
                <Image
                  src="https://i.imgur.com/Dx42oze.jpeg"
                  alt="Retrato editorial"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <figcaption className="p-4 text-xs text-muted border-t border-line">
                {lang === 'pt'
                  ? 'Fotografia editorial · uso institucional'
                  : 'Editorial photography · institutional use'}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <Section id="about" kicker={d.sections.about} title={d.about.title}>
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-8">
            <p className="text-sm md:text-base text-muted leading-relaxed max-w-[78ch]">
              {d.about.body}
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <InfoBox
                title={lang === 'pt' ? 'Foco' : 'Focus'}
                lines={[
                  lang === 'pt'
                    ? 'Desenvolvimento turístico orientado a impacto'
                    : 'Impact-oriented tourism development',
                  lang === 'pt'
                    ? 'Valorização territorial e produtos'
                    : 'Place-based value and products',
                ]}
              />
              <InfoBox
                title={lang === 'pt' ? 'Forma de trabalho' : 'Working style'}
                lines={[
                  lang === 'pt'
                    ? 'Narrativa + evidência + governance'
                    : 'Narrative + evidence + governance',
                  lang === 'pt'
                    ? 'Clareza para decisão e parceria'
                    : 'Clarity for decision-making and partnerships',
                ]}
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <figure className="border border-line rounded-2xl overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://i.imgur.com/SvJ4bdR.jpeg"
                  alt="Imagem de capa"
                  fill
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs text-muted border-t border-line">
                {lang === 'pt' ? 'Capa editorial' : 'Editorial cover'}
              </figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* PROJECTS (client island for filters + modal) */}
      <ProjectsBlock lang={lang} />

      {/* EXPERIENCE */}
      <Section
        id="experience"
        kicker={d.sections.experience}
        title={lang === 'pt' ? 'Experiência (modelo)' : 'Experience (template)'}
      >
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-8">
            <TimelineItem
              when={lang === 'pt' ? '2020 — Presente' : '2020 — Present'}
              title={
                lang === 'pt'
                  ? 'Técnico Superior · Economia & Turismo'
                  : 'Senior Technician · Economy & Tourism'
              }
              body={
                lang === 'pt'
                  ? 'Responsável por projetos, candidaturas, articulação institucional e desenvolvimento de produtos/experiências turísticas.'
                  : 'Responsible for projects, funding applications, institutional coordination, and tourism product/experience development.'
              }
            />
            <TimelineItem
              when={lang === 'pt' ? '—' : '—'}
              title={
                lang === 'pt'
                  ? 'Entrada adicional (placeholder)'
                  : 'Additional entry (placeholder)'
              }
              body={
                lang === 'pt'
                  ? 'Adicionar formação, projetos anteriores ou responsabilidades relevantes.'
                  : 'Add education, previous roles or relevant responsibilities.'
              }
            />
          </div>

          <div className="md:col-span-4">
            <AsideNote
              title={lang === 'pt' ? 'Competências-chave' : 'Key capabilities'}
              items={[
                lang === 'pt'
                  ? 'Desenho e gestão de projeto'
                  : 'Project design and delivery',
                lang === 'pt'
                  ? 'Financiamento e dossiers'
                  : 'Funding applications and dossiers',
                lang === 'pt'
                  ? 'Parcerias e governance'
                  : 'Partnerships and governance',
                lang === 'pt'
                  ? 'Narrativa, síntese e apresentação'
                  : 'Narrative, synthesis and presentation',
              ]}
            />
          </div>
        </div>
      </Section>

      {/* INTERVENTIONS */}
      <Section
        id="interventions"
        kicker={d.sections.interventions}
        title={
          lang === 'pt' ? 'Intervenções (modelo)' : 'Interventions (template)'
        }
      >
        <div className="grid md:grid-cols-3 gap-4">
          <EntryCard
            title={
              lang === 'pt'
                ? 'Painel / conferência (placeholder)'
                : 'Panel / conference (placeholder)'
            }
            meta={
              lang === 'pt'
                ? 'Ano · entidade · tema'
                : 'Year · institution · topic'
            }
            body={
              lang === 'pt'
                ? 'Descrição curta do contexto e contributo.'
                : 'Short description of context and contribution.'
            }
          />
          <EntryCard
            title={
              lang === 'pt'
                ? 'Publicação / nota técnica (placeholder)'
                : 'Publication / brief (placeholder)'
            }
            meta={lang === 'pt' ? 'Ano · contexto' : 'Year · context'}
            body={
              lang === 'pt'
                ? 'Resumo editorial com ligação (se aplicável).'
                : 'Editorial summary with link (if applicable).'
            }
          />
          <EntryCard
            title={
              lang === 'pt'
                ? 'Workshops / redes (placeholder)'
                : 'Workshops / networks (placeholder)'
            }
            meta={lang === 'pt' ? 'Ano · rede' : 'Year · network'}
            body={
              lang === 'pt'
                ? 'Como a participação se traduz em impacto territorial.'
                : 'How participation translates into territorial impact.'
            }
          />
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" kicker={d.sections.contact} title={d.contact.title}>
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-8">
            <p className="text-sm md:text-base text-muted leading-relaxed max-w-[78ch]">
              {d.contact.lead}
            </p>

            <div className="mt-6 border border-line rounded-2xl p-5">
              <p className="text-xs uppercase tracking-kicker text-muted">
                {d.contact.emailLabel}
              </p>
              <p className="mt-2 font-serif text-lg">
                {lang === 'pt'
                  ? 'nome.apelido@cm-braga.pt'
                  : 'name.surname@cm-braga.pt'}
              </p>
              <p className="mt-2 text-xs text-muted">
                {lang === 'pt'
                  ? 'Placeholder — substituir pelo email correto.'
                  : 'Placeholder — replace with your correct email.'}
              </p>
            </div>
          </div>

          <div className="md:col-span-4">
            <AsideNote
              title={lang === 'pt' ? 'Usos típicos' : 'Typical uses'}
              items={[
                lang === 'pt'
                  ? 'Reuniões com decisores'
                  : 'Meetings with decision-makers',
                lang === 'pt'
                  ? 'Candidaturas e apresentações'
                  : 'Applications and formal decks',
                lang === 'pt'
                  ? 'Parcerias institucionais'
                  : 'Institutional partnerships',
              ]}
            />
          </div>
        </div>
      </Section>

      <Footer lang={lang} />
    </main>
  );
}

/* --- Small UI atoms (kept in page.tsx to respect “homepage mostly here”) --- */

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-kicker text-muted">{label}</p>
      <p className="mt-1 text-sm">{value}</p>
    </div>
  );
}

function InfoBox({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="border border-line rounded-2xl p-5">
      <p className="text-xs uppercase tracking-kicker text-muted">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-muted">
        {lines.map((l) => (
          <li key={l} className="border-b border-line pb-2 last:border-b-0">
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TimelineItem({
  when,
  title,
  body,
}: {
  when: string;
  title: string;
  body: string;
}) {
  return (
    <div className="border border-line rounded-2xl p-5 mb-4">
      <p className="text-xs uppercase tracking-kicker text-muted">{when}</p>
      <h3 className="mt-2 font-serif text-xl">{title}</h3>
      <p className="mt-2 text-sm text-muted leading-relaxed">{body}</p>
    </div>
  );
}

function AsideNote({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border border-line rounded-2xl p-5">
      <p className="text-xs uppercase tracking-kicker text-muted">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-muted">
        {items.map((x) => (
          <li key={x} className="border-b border-line pb-2 last:border-b-0">
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function EntryCard({
  title,
  meta,
  body,
}: {
  title: string;
  meta: string;
  body: string;
}) {
  return (
    <div className="border border-line rounded-2xl p-5">
      <p className="text-xs uppercase tracking-kicker text-muted">{meta}</p>
      <h3 className="mt-2 font-serif text-xl leading-snug">{title}</h3>
      <p className="mt-2 text-sm text-muted leading-relaxed">{body}</p>
    </div>
  );
}

function ProjectsBlock({ lang }: { lang: Lang }) {
  const d = dict[lang];
  return (
    <Section
      id="projects"
      kicker={d.sections.projects}
      title={d.sections.featured}
    >
      <ProjectsClient lang={lang} />
    </Section>
  );
}
