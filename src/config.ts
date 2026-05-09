export interface SiteConfig {
  language: string
  siteTitle: string
  siteDescription: string
}

export interface NavigationLink {
  label: string
  href: string
}

export interface NavigationConfig {
  brandName: string
  links: NavigationLink[]
}

export interface HeroConfig {
  eyebrow: string
  titleLines: string[]
  leadText: string
  supportingNotes: string[]
}

export interface ManifestoConfig {
  videoPath: string
  text: string
}

export interface FacilityArticle {
  title: string
  paragraphs: string[]
}

export interface FacilityItem {
  slug: string
  name: string
  code: string
  address: string
  status: string
  email: string
  phone: string
  ctaText: string
  ctaHref: string
  image: string
  utcOffset: number
  article: FacilityArticle
}

export interface FacilitiesConfig {
  sectionLabel: string
  detailBackText: string
  detailNotFoundText: string
  detailReturnText: string
  items: FacilityItem[]
}

export interface ContactLink {
  label: string
  value: string
  href: string
}

export interface ContactConfig {
  sectionLabel: string
  statusText: string
  links: ContactLink[]
}

export interface ArchiveItem {
  src: string
  label: string
}

export interface ArchivesConfig {
  sectionLabel: string
  vaultTitle: string
  closeText: string
  items: ArchiveItem[]
}

export interface FooterConfig {
  copyrightText: string
  statusText: string
}

export const siteConfig: SiteConfig = {
  language: "fr",
  siteTitle: "Axel Turchini — Software Engineer",
  siteDescription: "Portfolio d'Axel Turchini, Software Engineer avec 5 ans d'expérience. Expertise principale : Java / Spring & Angular.",
}

export const navigationConfig: NavigationConfig = {
  brandName: "AXEL TURCHINI",
  links: [
    { label: "EXPÉRIENCES", href: "#facilities" },
    { label: "RÉALISATIONS", href: "#archives" },
    { label: "CONTACT", href: "#contact" },
  ],
}

export const heroConfig: HeroConfig = {
  eyebrow: "SOFTWARE ENGINEER",
  titleLines: ["AXEL", "TURCHINI"],
  leadText: "Expertise : Java / Spring & Angular. 5 ans d'expérience, 7 projets réalisés. Architectures robustes et maintenables.",
  supportingNotes: [
    "Stack : Java, Javascript, Typescript, Dart, Python, Springboot, Angular, Flutter, NodeJS, React, NextJS.",
    "Data & DevOps : Postgres, MongoDB, Docker, Jenkins, GitHub Actions, AWS, Google Cloud.",
    "Communauté : GitHub (turchiniaxel) | Langues : Français (Courant), Anglais (Intermédiaire)",
  ],
}

export const manifestoConfig: ManifestoConfig = {
  videoPath: "",
  text: "Vision Architecturale & Méthodologies : Mon profil démontre une forte maturité sur les concepts de conception logicielle visant la robustesse et la maintenabilité. J'ai une maîtrise approfondie des architectures (Microservices, Event-driven, Clean Architecture, RAG), des paradigmes (DDD, TDD, BDD) ainsi que des principes de conception comme SOLID et les patterns REST API.",
}

export const facilitiesConfig: FacilitiesConfig = {
  sectionLabel: "EXPÉRIENCES PROFESSIONNELLES",
  detailBackText: "RETOUR AUX EXPÉRIENCES",
  detailNotFoundText: "Expérience non trouvée.",
  detailReturnText: "Retour à l'accueil",
  items: [
    {
      slug: "post",
      name: "POST",
      code: "EXP-00",
      address: "Avril 2026 – Présent",
      status: "EN COURS",
      email: "SPRING / IA",
      phone: "ARCHITECTE",
      ctaText: "VOIR DÉTAILS →",
      ctaHref: "#/facility/post",
      image: "/images/expertise-arch.jpg",
      utcOffset: 1,
      article: {
        title: "ARCHITECTE - POST",
        paragraphs: [
          "Architecture : Définition et mise en place d'architectures logicielles complexes.",
          "Technologies : Expertise approfondie sur Spring et intégration de solutions d'Intelligence Artificielle.",
          "Stratégie : Lead technique sur les orientations technologiques et innovation."
        ],
      },
    },
    {
      slug: "arhs-group",
      name: "ARHS GROUP",
      code: "EXP-01",
      address: "Déc. 2023 – Avril 2026",
      status: "TERMINÉ",
      email: "JAVA / SPRING BOOT",
      phone: "ANGULAR / RXJS",
      ctaText: "VOIR DÉTAILS →",
      ctaHref: "#/facility/arhs-group",
      image: "/images/expertise-arch.jpg",
      utcOffset: 1,
      article: {
        title: "SOFTWARE DEVELOPER - ARHS GROUP",
        paragraphs: [
          "Architecture : Conception et développement de microservices robustes via Java et Spring Boot.",
          "Frontend : Développement d'interfaces complexes avec Angular et RxJS pour une gestion réactive des flux.",
          "Industrialisation : Maintenance de pipelines CI/CD (GitLab CI/Jenkins) et conteneurisation Docker.",
          "Innovation : Intégration de solutions d'IA générative pour l'optimisation interne.",
          "Méthodologies : Agile, SOLID."
        ],
      },
    },
    {
      slug: "empyris",
      name: "EMPYRIS SARL",
      code: "EXP-02",
      address: "Août 2021 – Déc. 2023",
      status: "TERMINÉ",
      email: "NESTJS / ANGULAR",
      phone: "FLUTTER / AWS",
      ctaText: "VOIR DÉTAILS →",
      ctaHref: "#/facility/empyris",
      image: "/images/expertise-fullstack.jpg",
      utcOffset: 1,
      article: {
        title: "SOFTWARE DEVELOPER - EMPYRIS SARL",
        paragraphs: [
          "Full Stack : Développement d'applications utilisant NestJS (Node.js) en backend et Angular/React en frontend.",
          "Mobile : Développement multiplateforme avec Flutter.",
          "Refactoring : Migration d'architectures monolithiques vers une approche orientée services pour améliorer la modularité.",
          "Data & Cloud : Optimisation de bases de données (SQL & NoSQL) et configuration de services AWS."
        ],
      },
    },
    {
      slug: "careit",
      name: "CAREIT",
      code: "EXP-03",
      address: "Févr. 2021 – Août 2021",
      status: "TERMINÉ",
      email: ".NET / ANGULAR",
      phone: "CLEAN CODE",
      ctaText: "VOIR DÉTAILS →",
      ctaHref: "#/facility/careit",
      image: "/images/expertise-ai.jpg",
      utcOffset: 1,
      article: {
        title: "SOFTWARE DEVELOPER - CAREIT",
        paragraphs: [
          "Maintenance : Évolutions et corrections d'applications sous .NET Framework et Angular.",
          "Dette Technique : Application des principes du Clean Code pour stabiliser le système.",
          "Collaboration : Travail en équipe Agile avec focus sur la livraison continue (CD) et la révision de code."
        ],
      },
    },
    {
      slug: "formations",
      name: "FORMATIONS & CERTIFS",
      code: "EDU-01",
      address: "2019 – 2026",
      status: "CONTINU",
      email: "ACCENTURE",
      phone: "VOXXEDDAYS",
      ctaText: "VOIR DÉTAILS →",
      ctaHref: "#/facility/formations",
      image: "/images/expertise-mgmt.jpg",
      utcOffset: 1,
      article: {
        title: "FORMATIONS ET CERTIFICATIONS",
        paragraphs: [
          "2026 : Certification Reinvention with Agentic AI – Accenture",
          "2025 : Conférence VoxxedDays Luxembourg",
          "2020 : Titre RNCP niveau 5, Développeur web et web mobile",
          "2019 : Licence de Sciences Humaines et Sociales, mention Psychologie"
        ],
      },
    },
  ],
}

export const contactConfig: ContactConfig = {
  sectionLabel: "TERMINAL DE COMMUNICATION",
  statusText: "DISPONIBLE POUR MISSIONS",
  links: [
    { label: "EMAIL", value: "axel.turchini@example.com", href: "mailto:axel.turchini@example.com" },
    { label: "GITHUB", value: "github.com/turchiniaxel", href: "https://github.com/turchiniaxel" },
    { label: "LINKEDIN", value: "linkedin.com/in/axelturchini", href: "https://linkedin.com/in/axelturchini" }
  ]
}

export const archivesConfig: ArchivesConfig = {
  sectionLabel: "RÉALISATIONS",
  vaultTitle: "ARCHIVE DES PROJETS",
  closeText: "FERMER",
  items: [
    {
      src: "/images/archive-saas.jpg",
      label: "PROJET JAVA/SPRING / 2023",
    },
    {
      src: "/images/archive-ai.jpg",
      label: "AGENTIC AI / 2024",
    },
    {
      src: "/images/archive-mobile.jpg",
      label: "APPLICATION FLUTTER / 2022",
    },
    {
      src: "/images/archive-infra.jpg",
      label: "ARCHITECTURE MICROSERVICES / 2023",
    },
  ],
}

export const footerConfig: FooterConfig = {
  copyrightText: "© 2026 AXEL TURCHINI",
  statusText: "PARIS, FR // TOUS SYSTÈMES OPÉRATIONNELS",
}
