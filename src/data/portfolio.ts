import { personalData } from "../../utils/data/personal-data";

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  availability: string;
  headline: string;
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  resumeUrl: string;
}

export interface ExperienceItem {
  date: string;
  role: string;
  company: string;
  badge?: string;
  link?: string;
  linkLabel?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectMedia {
  type?: "image" | "video";
  src: string;
  poster?: string;
  label: string;
  fit?: "cover" | "contain";
  bgClass?: string;
}

export interface ProjectDemoVideo {
  src: string;
  title: string;
  buttonLabel?: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  link?: string;
  linkLabel?: string;
  productLink?: string;
  productLabel?: string;
  demoVideo?: ProjectDemoVideo;
  images: ProjectMedia[];
  stack: string[];
  featured?: boolean;
}

export interface SkillEntry {
  name: string;
  iconKey?: string;
  title?: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: SkillEntry[];
}

export interface EducationItem {
  title: string;
  institution: string;
  date: string;
  detail?: string;
}

export const PROFILE: ProfileData = {
  name: "Marcos Solis",
  role: "Desarrollador Full Stack",
  location: "Santa Fe, Argentina",
  availability: "Disponible para equipos tech y proyectos freelance",
  headline:
    "Diseño, desarrollo y mantengo aplicaciones web completas en producción: plataformas SaaS, sistemas de reservas, ecommerce y paneles de administración con foco en TypeScript, Next.js, Node.js y bases de datos SQL.",
  email: "marcossolis023@gmail.com",
  phoneDisplay: "+54 9 342 592-8293",
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=5493425928293&text=" +
    encodeURIComponent("Hola Marcos, te escribo por tu portfolio."),
  linkedinUrl: "https://www.linkedin.com/in/marcos-solis-512862283/",
  githubUrl: "https://github.com/marcossolis07",
  portfolioUrl: "https://marcossolis.netlify.app/",
  resumeUrl: personalData.resume,
};

export const HERO_HIGHLIGHTS = [
  {
    value: "Productos en producción",
    label: "Soporte y evolución mensual activa",
  },
  {
    value: "End-to-End",
    label: "TypeScript, Next.js, Node.js & Drizzle ORM",
  },
  {
    value: "UTN · Santa Fe",
    label: "Tecnicatura en Tecnología de la Información",
  },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    date: "Dic 2025 – Actualidad",
    role: "Desarrollador Full Stack",
    company: "Capital Motor",
    badge: "Mantenimiento activo",
    link: "https://capitalmotors.com.ar/",
    linkLabel: "capitalmotors.com.ar",
    summary:
      "Diseño, desarrollo y mantenimiento mensual continuo de una plataforma SaaS multi-cliente en producción para concesionarias de autos, con clientes activos como TL Autos y GL Autos.",
    highlights: [
      "Monorepo Turborepo con catálogo público personalizable por agencia, panel administrativo y panel operativo.",
      "Módulos de stock vehicular, CRM de leads, tesorería y financiación, boletos PDF, integración con Mercado Libre, gateway WhatsApp y copiloto operativo con IA.",
      "Migraciones automatizadas multi-base (Drizzle/Turso) y suite de pruebas Vitest y Playwright.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Astro",
      "Node.js",
      "Express",
      "Turborepo",
      "Drizzle ORM",
      "Turso/LibSQL",
      "Better Auth",
      "Vitest",
      "Playwright",
    ],
  },
  {
    date: "Sep 2026 – Actualidad",
    role: "Desarrollador Full Stack",
    company: "DRS Club",
    badge: "Mantenimiento activo",
    link: "https://www.drsclub.online/",
    linkLabel: "drsclub.online",
    summary:
      "Desarrollo end-to-end y soporte evolutivo mensual de la plataforma de reservas online y operación interna para club privado de SimRacing F1.",
    highlights: [
      "Sistema de turnos en tiempo real para simuladores DRS 1–4 con tarifas dinámicas, señas y perfiles públicos de pilotos con QR y logros.",
      "Panel operativo interno con calendario semanal, excepciones por fecha, bloqueos y notificaciones Web Push y Email.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Turso/LibSQL",
      "NextAuth",
      "Zod",
      "Web Push",
      "Resend",
      "PWA",
    ],
  },
  {
    date: "Ene 2024 – Actualidad",
    role: "Desarrollador Web",
    company: "Colegio de Psicopedagogos de Santa Fe",
    link: "https://psicopedagogossantafe.org/",
    linkLabel: "psicopedagogossantafe.org",
    summary:
      "Desarrollo, mantenimiento evolutivo y mejoras funcionales y visuales del sitio institucional en WordPress.",
    highlights: [
      "Centralización de novedades, eventos, información administrativa y capacitaciones para asociados.",
      "Relevamiento directo de necesidades con autoridades y gestión autónoma de entregas.",
    ],
    stack: ["WordPress", "PHP", "CSS3"],
  },
  {
    date: "Ene 2024 – Mar 2024",
    role: "Support & Implementation Consultant",
    company: "Brio Team",
    summary:
      "Implementación de soluciones de software, digitalización de formularios y procesos internos y soporte técnico en equipo.",
    highlights: [
      "Automatización de tareas y reportes operativos mediante uso avanzado de Excel.",
    ],
    stack: ["Soporte Técnico", "Implementación", "Excel Avanzado"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Capital Motor — Sistema para Concesionarias",
    category: "SaaS Multi-cliente · En producción",
    featured: true,
    description:
      "Plataforma integral reutilizable para agencias automotrices en producción con clientes como TL Autos y GL Autos: sitio público personalizable, panel administrativo y panel operativo multi-cliente.",
    highlights: [
      "Stock vehicular, CRM de contactos, tesorería/financiación y boletos PDF.",
      "Integración con Mercado Libre, gateway WhatsApp y copiloto operativo con IA.",
    ],
    link: "https://capitalmotors.com.ar/",
    linkLabel: "Página de producto",
    demoVideo: {
      src: "/videos/capital-motors-demo.mp4",
      title: "Demo — Capital Motors (Gestión para agencias de autos)",
      buttonLabel: "Ver demo en video",
    },
    images: [
      {
        type: "video",
        src: "/videos/capital-motors-preview.mp4",
        poster: "/img/projects/capital-motors-poster.webp",
        label: "Demo del panel",
      },
      {
        type: "image",
        src: "/img/projects/capital-motors-dashboard.png",
        label: "Dashboard financiero",
        fit: "contain",
        bgClass: "bg-white p-2 sm:p-3",
      },
      {
        type: "image",
        src: "/img/projects/capital-motors-vehiculos.png",
        label: "Stock y vehículos",
        fit: "contain",
        bgClass: "bg-white p-2 sm:p-3",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Turborepo",
      "Drizzle ORM",
      "Turso",
      "Node.js",
      "Astro",
      "Playwright",
    ],
  },
  {
    title: "DRS Club — Reservas y Gestión SimRacing",
    category: "Producto Web & Operación · En producción",
    featured: true,
    description:
      "Web de reservas online y panel operativo interno para el primer club privado de SimRacing de Santa Fe, con gestión en tiempo real de simuladores, tarifas y comunidad de pilotos.",
    highlights: [
      "Flujo de reserva por modalidad, fecha, horario y puestos DRS 1–4 con cálculo de seña.",
      "Perfiles públicos de pilotos con QR, logros y panel admin con calendario y bloqueos.",
    ],
    link: "https://www.drsclub.online/",
    linkLabel: "Visitar web",
    images: [
      { type: "image", src: "/img/projects/drs-club-landing.png", label: "Web principal" },
      { type: "image", src: "/img/projects/drs-club-reservas.png", label: "Sistema de reservas" },
      { type: "image", src: "/img/projects/drs-club-admin.png", label: "Panel de administración" },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Turso",
      "NextAuth",
      "Web Push",
      "PWA",
    ],
  },
  {
    title: "El Rincón de Norma — Ecommerce",
    category: "Ecommerce Freelance · En producción",
    description:
      "Tienda online completa con catálogo filtrable, buscador, carrito y flujo de compra, acompañada de un panel administrativo autogestionable para productos, stock, pedidos e importación masiva.",
    highlights: [
      "Panel admin con gestión de catálogo, carga masiva e integración Cloudinary.",
      "Instalable como PWA, monitoreo con Sentry y suite de tests Vitest + Playwright.",
    ],
    link: "https://www.elrincondenorma.com/",
    linkLabel: "Visitar tienda",
    images: [
      { type: "image", src: "/img/projects/el-rincon-norma-tienda.webp", label: "Tienda online" },
      {
        type: "image",
        src: "/img/projects/el-rincon-norma-admin.png",
        label: "Panel de administración",
        fit: "contain",
        bgClass: "bg-[#faf8f8] p-1.5 sm:p-2",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Turso",
      "Cloudinary",
      "Sentry",
    ],
  },
  {
    title: "Mercedes Nails Studio — Reservas y Turnos",
    category: "Sistema de Turnos Freelance · En producción",
    description:
      "Sitio web de servicios con reserva online de turnos para estudio de manicura y panel de administración para agenda, horarios disponibles, cargos adicionales y recordatorios.",
    highlights: [
      "Autenticación con Better Auth y notificaciones automáticas por Web Push y Email (Resend).",
      "Validación de esquemas con Zod y base de datos SQL en Turso con Drizzle ORM.",
    ],
    link: "https://www.mercedes-nails.com/",
    linkLabel: "Visitar web",
    images: [
      { type: "image", src: "/img/projects/mercedes-nails-landing.webp", label: "Sitio público" },
      { type: "image", src: "/img/projects/mercedes-nails-admin.webp", label: "Panel de turnos" },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Turso",
      "Better Auth",
      "Web Push",
      "Resend",
    ],
  },
  {
    title: "Colegio de Psicopedagogos de Santa Fe",
    category: "Sitio Institucional · Mantenimiento activo",
    description:
      "Aplicación web institucional para el Colegio de Profesionales de la Psicopedagogía de Santa Fe. Centraliza novedades, eventos, documentación administrativa y capacitaciones para asociados.",
    highlights: [
      "Gestión de contenidos autoadministrable y mantenimiento evolutivo continuo.",
    ],
    link: "https://psicopedagogossantafe.org/",
    linkLabel: "Visitar web",
    images: [{ type: "image", src: "/img/projects/psicopedagogia.webp", label: "Sitio institucional" }],
    stack: ["WordPress", "PHP", "CSS3"],
  },
  {
    title: "Amigo Peludo — Adopción y Rescate",
    category: "Proyecto Full Stack · Java + Next.js",
    description:
      "Plataforma comunitaria para difundir adopción, rescate y búsqueda de mascotas perdidas o encontradas, construida con frontend en Next.js y API REST en Java con Spring Boot.",
    highlights: [
      "Autenticación JWT con Spring Security, carga de imágenes en Cloudinary y despliegue con Docker.",
    ],
    link: "https://www.amigopeludo.website/",
    linkLabel: "Visitar web",
    images: [{ type: "image", src: "/img/projects/amigo-peludo.webp", label: "Plataforma web" }],
    stack: [
      "Next.js",
      "TypeScript",
      "Java",
      "Spring Boot",
      "JWT",
      "MySQL",
      "Docker",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend",
    subtitle: "Interfaces modernas, accesibles y responsivas",
    items: [
      { name: "TypeScript", iconKey: "TypeScript" },
      { name: "React", iconKey: "React" },
      { name: "Next.js", iconKey: "Next" },
      { name: "Astro", iconKey: "Astro" },
      { name: "Tailwind CSS", iconKey: "Tailwind" },
      { name: "JavaScript", iconKey: "JavaScript" },
      { name: "HTML5", iconKey: "HTML" },
      { name: "CSS3", iconKey: "CSS" },
    ],
  },
  {
    title: "Backend & APIs",
    subtitle: "Lógica de negocio, auth y servicios",
    items: [
      { name: "Node.js", iconKey: "Node" },
      { name: "Express", iconKey: "Express" },
      { name: "Java", iconKey: "Java" },
      { name: "Spring Boot", iconKey: "SpringBoot" },
      { name: "PHP", iconKey: "PHP" },
      { name: "Better Auth / NextAuth", iconKey: "ShieldAuth" },
      { name: "Zod", iconKey: "Zod" },
    ],
  },
  {
    title: "Bases de datos & ORM",
    subtitle: "Modelado relacional, migraciones y consultas",
    items: [
      { name: "Drizzle ORM", iconKey: "Drizzle" },
      { name: "Turso / LibSQL", iconKey: "Turso" },
      { name: "PostgreSQL", iconKey: "PostgreSQL" },
      { name: "MySQL", iconKey: "MySQL" },
      { name: "MongoDB", iconKey: "MongoDB" },
    ],
  },
  {
    title: "Testing, DevOps & Herramientas",
    subtitle: "Calidad, despliegue y productividad",
    items: [
      { name: "Vitest", iconKey: "Vitest" },
      { name: "Playwright", iconKey: "Playwright" },
      { name: "Turborepo", iconKey: "Turborepo" },
      { name: "Docker", iconKey: "Docker" },
      { name: "Git", iconKey: "Git" },
      { name: "GitHub", iconKey: "GitHub" },
      { name: "Linux", iconKey: "Linux" },
      { name: "WordPress", iconKey: "WordPress" },
      {
        name: "Herramientas IA",
        iconKey: "Cursor",
        title: "Cursor, OpenCode y Codex en el flujo de desarrollo",
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: "Tecnicatura Universitaria en Tecnología de la Información",
    institution: "Universidad Tecnológica Nacional (UTN)",
    date: "Jul 2024 – Actualidad",
  },
  {
    title: "Full Stack Web Developer Bootcamp (800+ horas)",
    institution: "Plataforma 5",
    date: "Jul 2023 – Oct 2023",
  },
  {
    title: "Técnico Profesional Electromecánico",
    institution: "Escuela Dr. Manuel Pizarro Nº 479",
    date: "2015 – 2020",
  },
];

export const LANGUAGES = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "A2 · Lectura técnica" },
];
