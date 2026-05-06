export type NavItem = {
  id: string;
  label: string;
  href: string;
};

/** Destacados manuales: primero en la lista. Usá `liveUrl` sin `githubUrl` si el repo no es público. Los repos públicos del perfil se agregan vía API (sin duplicar el nombre del repo si ya ponés `githubUrl` aquí). */
export type FeaturedProject = {
  slug: string;
  name: string;
  description: string;
  language?: string;
  stars?: number;
  githubUrl?: string;
  liveUrl?: string;
};

export type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
};

export type NowCard = {
  label: string;
  body: string;
  emphasized?: boolean;
};

export type EducationItem = {
  year: string;
  title: string;
  subtitle: string;
};
