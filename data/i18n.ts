export type Lang = 'pt' | 'en';

type Dict = {
  nav: {
    home: string;
    about: string;
    projects: string;
    experience: string;
    interventions: string;
    contact: string;
  };
  hero: {
    kicker: string;
    title: string;
    lead: string;
    ctaProjects: string;
    ctaContact: string;
  };
  sections: {
    featured: string;
    areas: string;
    partners: string;
    projects: string;
    about: string;
    experience: string;
    interventions: string;
    contact: string;
  };
  about: { title: string; body: string };
  contact: { title: string; lead: string; emailLabel: string };
  labels: {
    year: string;
    role: string;
    scope: string;
    partners: string;
    methodology: string;
    deliverables: string;
    impact: string;
    indicators: string;
    next: string;
  };
  placeholders: { tbd: string; confidential: string };
};

export const dict: Record<Lang, Dict> = {
  pt: {
    nav: {
      home: 'Home',
      about: 'Sobre',
      projects: 'Projetos',
      experience: 'Experiência',
      interventions: 'Intervenções',
      contact: 'Contactos',
    },
    hero: {
      kicker: 'Economia & Turismo · Município de Braga',
      title:
        'Portfólio editorial de projetos em turismo e desenvolvimento territorial.',
      lead: 'Plataforma institucional para apresentar trabalho em desenvolvimento turístico, financiamento, produtos e experiências, parcerias e iniciativas de valorização territorial — com rigor, clareza e foco em impacto.',
      ctaProjects: 'Ver projetos',
      ctaContact: 'Contactar',
    },
    sections: {
      featured: 'Projetos em destaque',
      areas: 'Áreas de atuação',
      partners: 'Contextos & parceiros',
      projects: 'Projetos',
      about: 'Sobre',
      experience: 'Experiência',
      interventions: 'Intervenções',
      contact: 'Contactos',
    },
    about: {
      title: 'Perfil institucional',
      body: 'Técnico Superior na Divisão de Economia e Turismo do Município de Braga. Trabalho no desenho e implementação de projetos de desenvolvimento turístico, candidaturas e financiamento, criação de produtos e experiências, e articulação com parceiros institucionais em contextos nacionais e europeus.',
    },
    contact: {
      title: 'Contactos',
      lead: 'Disponível para colaboração institucional, partilha de conhecimento e desenvolvimento de iniciativas com impacto territorial.',
      emailLabel: 'Email institucional',
    },
    labels: {
      year: 'Ano',
      role: 'Papel',
      scope: 'Escala',
      partners: 'Parceiros',
      methodology: 'Abordagem',
      deliverables: 'Entregáveis',
      impact: 'Impacto',
      indicators: 'Indicadores',
      next: 'Próximos passos',
    },
    placeholders: {
      tbd: 'A definir',
      confidential: 'Informação reservada (disponível sob pedido)',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      interventions: 'Interventions',
      contact: 'Contact',
    },
    hero: {
      kicker: 'Economy & Tourism · Municipality of Braga',
      title:
        'Editorial portfolio of tourism & territorial development projects.',
      lead: 'An institutional platform to present work in tourism development, funding applications, product/experience design, partnerships, and place-based initiatives — with clarity, rigor and impact.',
      ctaProjects: 'View projects',
      ctaContact: 'Get in touch',
    },
    sections: {
      featured: 'Featured projects',
      areas: 'Areas of work',
      partners: 'Contexts & partners',
      projects: 'Projects',
      about: 'About',
      experience: 'Experience',
      interventions: 'Interventions',
      contact: 'Contact',
    },
    about: {
      title: 'Institutional profile',
      body: 'Senior Technician at the Economy & Tourism Division of the Municipality of Braga. I work on the design and implementation of tourism development projects, funding applications, product and experience creation, and institutional partnerships in national and European settings.',
    },
    contact: {
      title: 'Contact',
      lead: 'Available for institutional collaboration, knowledge exchange and place-based initiatives with measurable impact.',
      emailLabel: 'Institutional email',
    },
    labels: {
      year: 'Year',
      role: 'Role',
      scope: 'Scope',
      partners: 'Partners',
      methodology: 'Approach',
      deliverables: 'Deliverables',
      impact: 'Impact',
      indicators: 'Indicators',
      next: 'Next steps',
    },
    placeholders: {
      tbd: 'To be defined',
      confidential: 'Restricted information (available upon request)',
    },
  },
};
