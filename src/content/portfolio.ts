import type {
  EducationItem,
  ExperienceItem,
  FeaturedProject,
  NavItem,
  NowCard,
} from "@/types/portfolio";

export const site = {
  name: "Lautaro Romano",
  tagline: "Senior Backend Developer",
  title: "Lautaro Romano - Portfolio",
  description:
    "Lautaro Romano — Senior Backend Developer. TypeScript, Java, Golang.",
  url: "https://github.com/LautaroRomano",
  avatar: "https://avatars.githubusercontent.com/u/71612453?v=4",
  githubUsername: "LautaroRomano",
} as const;

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "github-stats", label: "GitHub Stats", href: "#github-stats" },
  { id: "contact", label: "Contact", href: "#contact" },
  { id: "education", label: "Education", href: "#education" },
  { id: "now", label: "Now", href: "#now" },
];

export const heroSkillsPreview = ["TypeScript", "Java", "DevOps", "Golang", "PostgreSQL"] as const;

export const bio =
  `Desarrollador Backend autodidacta con más de 4 años de experiencia profesional construyendo
microservicios, APIs RESTful y sistemas de datos intensivos para infraestructura crítica.
Experiencia comprobada en Golang, Node.js, Spring Boot, PostgreSQL y SQL Server, con
conocimientos prácticos en sistemas SCADA para redes de distribución eléctrica. Excelente
comunicador, con gran capacidad de aprendizaje y liderazgo natural de equipos. Finalizando la
carrera de Ingeniería en Sistemas en la UTN FRT (2026). En búsqueda de un rol como Backend
Developer o Tech Lead en un equipo remoto y técnicamente sólido.`

export const skills = ["TypeScript", "Java", "JavaScript"] as const;

/**
 * Orden fijo al inicio: deploys / repos privados / textos propios.
 * Si incluís `githubUrl`, ese repo no se repite en la lista que viene de la API.
 * Los repos públicos del perfil se listan después (con enlace al repo y, si existe, al `homepage` del repo en GitHub).
 */
export const projects: FeaturedProject[] = [
  {
    slug: "lemonpad",
    name: "LEMONPAD",
    description:
      "Sistema de pedidos online con menú QR para restaurantes y delivery.",
    liveUrl: "https://lemonpad.app/",
    language: "TypeScript",
  },
];

export const experience: ExperienceItem[] = [
  {
    title: "Software Engineer",
    company: "Digicom",
    period: "2022 – Present",
    bullets: [
      "Argentine technology company specialized in SCADA systems, data radios and RTUs for telemetry and remote control of electricity distribution networks.",
      "Designed and implemented RESTful APIs in Golang and Node.js to integrate RTUs, communications infrastructure and SCADA systems, handling 10,000+ daily requests with sub-200ms latency on critical operations.",
      "Developed 8 microservices in Go, decoupling core system modules and reducing critical incidents by 40% while improving horizontal scalability.",
      "Optimized production PostgreSQL and SQL Server databases, cutting complex-query response times by up to 60% through tuning, indexing and schema redesign.",
      "Contributed to architecture decisions and Agile planning (Scrum), helping improve team delivery velocity by ~25% through better practices and code reviews.",
      "Provided technical mentorship to one junior developer, accelerating onboarding and adoption of engineering standards while raising overall code quality.",
    ],
  },
  {
    title: "Freelance Backend Developer",
    company: "Independent",
    period: "2022 – Present",
    bullets: [
      "End-to-end delivery of digital products for independent clients, from requirements gathering through production rollout.",
      "Bronovios (bronovios.com): built the web platform offering courses and advisory services for an immigration-focused creator community on YouTube, Instagram and TikTok, including user management, content workflows and scalable backend services.",
      "Lemonpad (lemonpad.app): centralized web platform for bars and restaurants to take online orders and track sales, customers, inventory and suppliers.",
      "Cloud & DevOps — containerised applications with Docker for development and production; foundational CI/CD with GitHub Actions to automate builds and deployments.",
      "AWS — hands-on with EC2 and S3 for hosting and object storage; comfortable on Linux with basic shell scripting for automation.",
      "Infrastructure — familiarity with infrastructure-as-code ideas and deploying microservice-based workloads.",
    ],
  },
];

export const nowCards: NowCard[] = [
  {
    label: "Focused on",
    body: "Senior Backend Developer",
    emphasized: true,
  },
  {
    label: "Open to",
    body: "Full-time roles, contract work, and interesting open-source collaborations.",
  },
  {
    label: "Location",
    body: "Available for remote work globally. Open to relocation for the right opportunity.",
  },
];

export const education: EducationItem[] = [
  {
    year: "2022",
    title: "Ing. en Ingeniería de Sistemas de Información",
    subtitle: "Universidad Tecnológica Nacional",
  },
  {
    year: "2026",
    title: "● Último año",
    subtitle: "Graduación en 2026.",
  },
];

export const contact = {
  email: "LautaroRomano@users.noreply.github.com",
  githubUrl: site.url,
  linkedinUrl: "https://www.linkedin.com/in/lautaro-romano",
} as const;
