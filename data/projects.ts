export type ProjectTag =
  | 'Financiamento'
  | 'Produto Turístico'
  | 'Valorização Territorial'
  | 'Parcerias'
  | 'Estratégia'
  | 'Dados & Indicadores';

export type Project = {
  id: string;
  year: number;
  title: { pt: string; en: string };
  excerpt: { pt: string; en: string };
  scope: { pt: string; en: string };
  role: { pt: string; en: string };
  tags: ProjectTag[];
  partners: string[];
  methodology: { pt: string[]; en: string[] };
  deliverables: { pt: string[]; en: string[] };
  impact: {
    pt: string;
    en: string;
    indicators: Array<{ label: { pt: string; en: string }; value: string }>;
  };
  notes?: { pt: string; en: string };
};

export const projects: Project[] = [
  {
    id: 'territorial-experience-framework',
    year: 2025,
    title: {
      pt: 'Framework de experiências territoriais com base em evidência',
      en: 'Evidence-based territorial experience framework',
    },
    excerpt: {
      pt: 'Estrutura editorial e operacional para desenhar, testar e escalar experiências turísticas com parceiros locais.',
      en: 'An editorial and operational structure to design, test and scale tourism experiences with local partners.',
    },
    scope: {
      pt: 'Municipal / Intermunicipal',
      en: 'Municipal / Inter-municipal',
    },
    role: {
      pt: 'Coordenação técnica · desenho metodológico',
      en: 'Technical coordination · methodological design',
    },
    tags: [
      'Produto Turístico',
      'Valorização Territorial',
      'Dados & Indicadores',
    ],
    partners: [
      'Entidades locais',
      'Rede institucional',
      'Operadores (seleção)',
    ],
    methodology: {
      pt: [
        'Diagnóstico e mapeamento',
        'Cocriação com parceiros',
        'Piloto e iteração',
        'Matriz de indicadores',
      ],
      en: [
        'Assessment and mapping',
        'Co-creation with partners',
        'Pilot and iteration',
        'Indicator matrix',
      ],
    },
    deliverables: {
      pt: [
        'Modelo de ficha de experiência',
        'Guia de implementação',
        'Kit editorial (copy + imagem)',
        'Dashboard de métricas (placeholder)',
      ],
      en: [
        'Experience template',
        'Implementation guide',
        'Editorial kit (copy + imagery)',
        'Metrics dashboard (placeholder)',
      ],
    },
    impact: {
      pt: 'Melhoria da consistência e qualidade das experiências; maior legibilidade para parceiros e decisores.',
      en: 'Improved consistency and quality of experiences; clearer communication for partners and decision-makers.',
      indicators: [
        {
          label: { pt: 'Experiências piloto', en: 'Pilot experiences' },
          value: 'A definir',
        },
        {
          label: { pt: 'Parceiros envolvidos', en: 'Partners engaged' },
          value: 'A definir',
        },
      ],
    },
    notes: {
      pt: 'Detalhes de indicadores e outputs podem ser apresentados em contexto formal.',
      en: 'Indicator details and outputs can be presented in a formal setting.',
    },
  },
  {
    id: 'funding-portfolio',
    year: 2024,
    title: {
      pt: 'Portefólio de candidaturas e financiamento',
      en: 'Funding applications portfolio',
    },
    excerpt: {
      pt: 'Estruturação de pipeline de candidaturas com governance, prazos, evidência e narrativa de impacto.',
      en: 'Structuring an applications pipeline with governance, timelines, evidence and impact narrative.',
    },
    scope: { pt: 'Municipal', en: 'Municipal' },
    role: {
      pt: 'Gestão técnica · articulação institucional',
      en: 'Technical management · institutional coordination',
    },
    tags: ['Financiamento', 'Estratégia', 'Parcerias'],
    partners: [
      'Unidades internas',
      'Entidades financiadoras',
      'Parceiros técnicos',
    ],
    methodology: {
      pt: [
        'Calendarização e gestão de risco',
        'Narrativa e coerência programática',
        'Recolha de evidência',
        'Revisão técnica',
      ],
      en: [
        'Planning and risk management',
        'Program narrative and coherence',
        'Evidence gathering',
        'Technical review',
      ],
    },
    deliverables: {
      pt: [
        'Modelo de dossier',
        'Biblioteca de evidência',
        'Matriz de parceiros',
        'Linha editorial para apresentações',
      ],
      en: [
        'Dossier template',
        'Evidence library',
        'Partner matrix',
        'Editorial line for presentations',
      ],
    },
    impact: {
      pt: 'Maior previsibilidade, transparência interna e consistência na comunicação institucional.',
      en: 'Greater predictability, internal transparency and consistency in institutional communication.',
      indicators: [
        {
          label: {
            pt: 'Candidaturas submetidas',
            en: 'Applications submitted',
          },
          value: 'A definir',
        },
        {
          label: { pt: 'Taxa de sucesso', en: 'Success rate' },
          value: 'A definir',
        },
      ],
    },
  },
  {
    id: 'institutional-partnerships',
    year: 2023,
    title: {
      pt: 'Parcerias institucionais e posicionamento em redes',
      en: 'Institutional partnerships & network positioning',
    },
    excerpt: {
      pt: 'Participação e representação em contextos nacionais e europeus com foco em valor territorial e cooperação.',
      en: 'Representation in national and European contexts focused on territorial value and cooperation.',
    },
    scope: { pt: 'Nacional / Europeu', en: 'National / European' },
    role: {
      pt: 'Representação técnica · coordenação',
      en: 'Technical representation · coordination',
    },
    tags: ['Parcerias', 'Valorização Territorial'],
    partners: [
      'Redes temáticas',
      'Entidades públicas',
      'Parceiros europeus (placeholder)',
    ],
    methodology: {
      pt: [
        'Alinhamento estratégico',
        'Produção de sínteses e notas',
        'Coordenação com stakeholders',
        'Follow-up e reporting',
      ],
      en: [
        'Strategic alignment',
        'Briefs and syntheses',
        'Stakeholder coordination',
        'Follow-up and reporting',
      ],
    },
    deliverables: {
      pt: [
        'Notas institucionais',
        'Briefings executivos',
        'Mapas de stakeholders',
        'Relatórios de participação',
      ],
      en: [
        'Institutional notes',
        'Executive briefings',
        'Stakeholder maps',
        'Participation reports',
      ],
    },
    impact: {
      pt: 'Reforço de visibilidade institucional e criação de oportunidades para colaboração e projetos.',
      en: 'Stronger institutional visibility and improved conditions for collaboration and projects.',
      indicators: [
        {
          label: { pt: 'Intervenções / sessões', en: 'Panels / sessions' },
          value: 'A definir',
        },
        {
          label: {
            pt: 'Novos contactos institucionais',
            en: 'New institutional contacts',
          },
          value: 'A definir',
        },
      ],
    },
  },
];
