/**
 * ============================================================================
 *  ALLE INHALTE DER SEITE — hier bearbeitest du deinen Text.
 *  Du musst keine Komponente anfassen: Name, Texte, Projekte, Skills und
 *  Links stehen alle in dieser Datei, jeweils auf Deutsch und Englisch.
 * ============================================================================
 */

export type Lang = "de" | "en";

/** Persönliche Daten & Links — gelten für beide Sprachen. */
export const profile = {
  // TODO: Vollständigen Namen eintragen.
  name: "Sodbilegt",
  // Kürzel für die Wortmarke oben links (z. B. Initialen).
  initials: "S",
  email: "sodbilegtb@gmail.com",
  github: "https://github.com/sodbilegtb",
  // TODO: LinkedIn-URL eintragen.
  linkedin: "https://www.linkedin.com/in/DEIN-PROFIL",
  // Lebenslauf als PDF unter public/lebenslauf.pdf ablegen.
  resume: "/lebenslauf.pdf",
  // TODO: Auf deine echte Domain ändern (wird für SEO/Canonical-Tags gebraucht).
  siteUrl: "https://sodbileg.dev",
};

/** Ein Projekt. `href` leer lassen ("") blendet den Link aus. */
export type Project = {
  slug: string;
  icon: "calendar" | "mic" | "box" | "book" | "globe" | "zap";
  tag: { de: string; en: string };
  title: { de: string; en: string };
  description: { de: string; en: string };
  stack: string[];
  href: string;
};

export const projects: Project[] = [
  {
    slug: "inittify",
    icon: "calendar",
    tag: { de: "Produkt", en: "Product" },
    title: { de: "Inittify", en: "Inittify" },
    description: {
      de: "Plattform zum Entdecken von Events aus Musik, Sport und Kunst. Nutzer können Events liken, speichern und Details ansehen — Ticketkauf ist in Arbeit.",
      en: "A platform to discover events across music, sports and arts. Users can like and save events and browse details — ticketing is in progress.",
    },
    stack: ["Next.js", "Tailwind CSS", "MongoDB", "Cloudinary", "Vercel"],
    href: "", // TODO: Live-URL oder Repo-Link
  },
  {
    slug: "hopper",
    icon: "mic",
    tag: { de: "AWS-Hackathon", en: "AWS Hackathon" },
    title: { de: "Hopper", en: "Hopper" },
    description: {
      de: "Kinderfreundlicher Hilfe-Chatbot mit Sprach- und Texteingabe, gebaut beim AWS „AI for Good“-Hackathon. Kinder, die nicht tippen oder lesen können, sprechen einfach.",
      en: "A kid-friendly help chatbot with voice and text input, built at the AWS “AI for Good” hackathon. Kids who can't type or read can simply speak.",
    },
    stack: ["Node.js", "Express", "S3", "Transcribe", "Polly", "Lex"],
    href: "", // TODO
  },
  {
    slug: "aws-terraform-infra",
    icon: "box",
    tag: { de: "Infrastruktur", en: "Infrastructure" },
    title: {
      de: "AWS-Infrastruktur mit Terraform",
      en: "AWS Infrastructure with Terraform",
    },
    description: {
      de: "Komplette AWS-Umgebung als Code: VPC, Subnetze, EC2, RDS in privatem Subnetz und S3-Hosting — modular aufgebaut und über GitHub Actions deployed.",
      en: "A complete AWS environment as code: VPC, subnets, EC2, RDS in a private subnet and S3 hosting — modular and deployed via GitHub Actions.",
    },
    stack: ["Terraform", "VPC", "EC2", "RDS", "S3", "GitHub Actions"],
    href: "", // TODO
  },
  {
    slug: "study-app",
    icon: "book",
    tag: { de: "Lernen", en: "Learning" },
    title: { de: "Study App", en: "Study App" },
    description: {
      de: "Lern-App im Stil von Quizlet: Karteikarten anlegen, Sets verwalten und sich selbst abfragen.",
      en: "A Quizlet-style learning app: create flashcards, manage sets and quiz yourself.",
    },
    stack: ["React", "Node.js", "MongoDB"],
    href: "https://github.com/sodbilegtb/Study-App",
  },
  {
    slug: "basketball-3d",
    icon: "globe",
    tag: { de: "3D / WebGL", en: "3D / WebGL" },
    title: { de: "Basketballplatz in 3D", en: "3D Basketball Court" },
    description: {
      de: "Interaktiver Basketballplatz im Browser mit Three.js: texturierter Ball mit einfacher Physik, Körbe, Backboards und frei steuerbare Kamera.",
      en: "An interactive basketball court in the browser with Three.js: a textured ball with basic physics, hoops, backboards and a free-orbit camera.",
    },
    stack: ["Three.js", "WebGL", "JavaScript"],
    href: "", // TODO
  },
  {
    slug: "realtime-counter",
    icon: "zap",
    tag: { de: "Realtime", en: "Realtime" },
    title: { de: "Realtime Counter", en: "Realtime Counter" },
    description: {
      de: "Zähler, den mehrere Nutzer gleichzeitig sehen und hochzählen — Live-Updates über Socket.IO, persistiert im Backend.",
      en: "A counter multiple users share and increment at once — live updates over Socket.IO, persisted in the backend.",
    },
    stack: ["Vue.js", "Socket.IO", "Express"],
    href: "", // TODO
  },
];

/** Skill-Gruppen. Die Überschrift ist zweisprachig, die Technologien nicht. */
export const skillGroups = [
  {
    title: { de: "Sprachen", en: "Languages" },
    items: ["TypeScript", "JavaScript", "Python", "Java", "Go", "SQL", "HTML", "CSS"],
  },
  {
    title: { de: "Frontend", en: "Frontend" },
    items: ["React", "Next.js", "Vue.js", "Tailwind CSS", "Three.js"],
  },
  {
    title: { de: "Backend & Daten", en: "Backend & data" },
    items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "MongoDB", "Drizzle ORM"],
  },
  {
    title: { de: "AWS", en: "AWS" },
    items: ["EC2", "S3", "RDS", "VPC", "EKS", "CloudFront", "DynamoDB", "SQS / SNS", "CodePipeline"],
  },
  {
    title: { de: "DevOps & Container", en: "DevOps & containers" },
    items: ["Terraform", "Docker", "Kubernetes", "GitHub Actions", "GitLab CI", "Nginx", "Azure AKS"],
  },
  {
    title: { de: "Auth & Testing", en: "Auth & testing" },
    items: ["OIDC", "Better Auth", "FusionAuth", "Unit", "Integration", "E2E"],
  },
];

/** Werdegang. `current: true` färbt den Punkt in der Timeline. */
export const timeline = [
  {
    current: true,
    // TODO: Startdatum prüfen.
    date: { de: "seit 2025 · Berlin", en: "since 2025 · Berlin" },
    role: {
      de: "Fullstack Software Developer",
      en: "Fullstack Software Developer",
    },
    org: "Fraunhofer Heinrich-Hertz-Institut (HHI)",
    description: {
      // TODO: Durch deine echten Aufgaben ersetzen.
      de: "Entwicklung von Webanwendungen im Forschungsumfeld — Frontend mit React und TypeScript, Backend mit Node.js, dazu Containerisierung und Deployment.",
      en: "Building web applications in a research environment — frontend with React and TypeScript, backend with Node.js, plus containerisation and deployment.",
    },
  },
  {
    current: false,
    date: {
      de: "Okt. 2026 – 2028 · HTW Berlin",
      en: "Oct 2026 – 2028 · HTW Berlin",
    },
    role: { de: "M.Sc. Medieninformatik", en: "M.Sc. Media Informatics" },
    org: "Hochschule für Technik und Wirtschaft Berlin",
    description: {
      de: "Vertiefung in verteilten Systemen, Cloud-Architektur und interaktiven Medien.",
      en: "Specialising in distributed systems, cloud architecture and interactive media.",
    },
  },
  {
    current: false,
    date: {
      de: "abgeschlossen Juli 2026 · HTW Berlin",
      en: "completed July 2026 · HTW Berlin",
    },
    role: { de: "B.Sc. Medieninformatik", en: "B.Sc. Media Informatics" },
    org: "Hochschule für Technik und Wirtschaft Berlin",
    description: {
      // TODO: Thema der Bachelorarbeit eintragen.
      de: "Bachelorarbeit: [Thema ergänzen]. Schwerpunkte: Webentwicklung, Softwarearchitektur, interaktive Systeme.",
      en: "Bachelor's thesis: [add topic]. Focus areas: web development, software architecture, interactive systems.",
    },
  },
];

/** Die Deploy-Pipeline in der Infrastruktur-Sektion. */
export const pipeline = [
  {
    icon: "github" as const,
    title: "GitHub",
    sub: { de: "Push auf main", en: "Push to main" },
  },
  {
    icon: "workflow" as const,
    title: "GitHub Actions",
    sub: { de: "Build + OIDC-Login", en: "Build + OIDC login" },
  },
  {
    icon: "database" as const,
    title: "Amazon S3",
    sub: { de: "privat, nur via OAC", en: "private, OAC only" },
  },
  {
    icon: "globe" as const,
    title: "CloudFront",
    sub: { de: "CDN + HTTPS (ACM)", en: "CDN + HTTPS (ACM)" },
  },
  {
    icon: "pin" as const,
    title: { de: "Deine Domain", en: "Your domain" },
    sub: { de: "Route 53", en: "Route 53" },
  },
];

/** Alle übrigen Texte, nach Sektion sortiert. */
export const copy = {
  de: {
    meta: {
      title: `${profile.name} — Fullstack- & Cloud-Entwickler`,
      description:
        "Fullstack Software Developer bei Fraunhofer HHI in Berlin. Webanwendungen mit React, TypeScript und Node.js, AWS-Infrastruktur mit Terraform.",
    },
    nav: {
      about: "Über mich",
      experience: "Werdegang",
      projects: "Projekte",
      skills: "Skills",
      infra: "Infrastruktur",
      contact: "Kontakt",
      themeLabel: "Farbschema wechseln",
      langLabel: "Switch to English",
      menuLabel: "Menü öffnen",
    },
    hero: {
      badge: "Berlin · Fullstack Developer bei Fraunhofer HHI",
      role: "Fullstack- & Cloud-Entwickler.",
      lede: "Ich baue Webanwendungen von der Datenbank bis zum Interface — und die AWS-Infrastruktur gleich mit dazu. Aktuell **Fullstack Developer bei Fraunhofer HHI**, Bachelor in Medieninformatik an der **HTW Berlin** abgeschlossen, Master ab Oktober.",
      ctaProjects: "Projekte ansehen",
      ctaContact: "Kontakt",
    },
    about: {
      eyebrow: "Über mich",
      heading: "Von der Idee bis in die Cloud.",
      paragraphs: [
        "Ich bin " + profile.name + ", Entwickler aus Berlin. Was mich an Software reizt, ist der **vollständige Weg**: Ein Feature ist für mich nicht fertig, wenn es lokal läuft, sondern wenn es deployed, überwacht und reproduzierbar ist.",
        "Bei **Fraunhofer HHI** arbeite ich als Fullstack Developer an Webanwendungen mit React, TypeScript und Node.js. Parallel dazu habe ich mein Bachelorstudium **Medieninformatik an der HTW Berlin** abgeschlossen und starte im Oktober in den Master.",
        "Neben der Arbeit beschäftige ich mich viel mit **AWS, Kubernetes und Infrastructure as Code** — diese Seite ist selbst ein Beispiel dafür: statisch gebaut, per Terraform provisioniert, automatisch deployed.",
      ],
      facts: [
        { k: "Standort", v: "Berlin, DE" },
        { k: "Aktuell", v: "Fraunhofer HHI" },
        { k: "Studium", v: "M.Sc. ab Okt. 2026" },
        { k: "Hochschule", v: "HTW Berlin" },
        { k: "Sprachen", v: "DE · EN · MN" },
        { k: "Fokus", v: "Fullstack · Cloud" },
      ],
    },
    experience: {
      eyebrow: "Werdegang",
      heading: "Arbeit & Ausbildung",
      lede: "Was ich bisher gemacht habe — und wo ich gerade stehe.",
    },
    projects: {
      eyebrow: "Projekte",
      heading: "Ausgewählte Arbeiten",
      lede: "Sechs Projekte, die zeigen, womit ich am liebsten arbeite: Produkt, Cloud und ein bisschen 3D.",
      view: "Ansehen",
    },
    skills: {
      eyebrow: "Skills",
      heading: "Womit ich arbeite",
      lede: "Technologien, die ich in Projekten oder im Job tatsächlich eingesetzt habe.",
    },
    infra: {
      eyebrow: "Infrastruktur",
      heading: "Wie diese Seite ausgeliefert wird",
      lede: "Kein Server, keine manuellen Uploads. Ein Push auf main baut die Seite, lädt sie nach S3 und invalidiert den CDN-Cache — die gesamte AWS-Umgebung liegt als Terraform-Code im Repository.",
    },
    contact: {
      eyebrow: "Kontakt",
      heading: "Lass uns reden.",
      lede: "Ob Werkstudentenstelle, Projekt oder einfach eine Frage zu AWS — schreib mir gerne. Ich antworte meistens am selben Tag.",
      resume: "Lebenslauf",
    },
    footer: { builtWith: "Gebaut mit" },
  },

  en: {
    meta: {
      title: `${profile.name} — Fullstack & Cloud Developer`,
      description:
        "Fullstack software developer at Fraunhofer HHI in Berlin. Web applications with React, TypeScript and Node.js, AWS infrastructure with Terraform.",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      infra: "Infrastructure",
      contact: "Contact",
      themeLabel: "Toggle colour scheme",
      langLabel: "Auf Deutsch wechseln",
      menuLabel: "Open menu",
    },
    hero: {
      badge: "Berlin · Fullstack Developer at Fraunhofer HHI",
      role: "Fullstack & Cloud Developer.",
      lede: "I build web applications from the database to the interface — and the AWS infrastructure that runs them. Currently **Fullstack Developer at Fraunhofer HHI**, B.Sc. Media Informatics at **HTW Berlin** completed, starting my Master's in October.",
      ctaProjects: "View projects",
      ctaContact: "Get in touch",
    },
    about: {
      eyebrow: "About",
      heading: "From idea to production.",
      paragraphs: [
        "I'm " + profile.name + ", a developer based in Berlin. What draws me to software is the **full path**: a feature isn't done when it runs locally — it's done when it's deployed, observable and reproducible.",
        "At **Fraunhofer HHI** I work as a fullstack developer on web applications using React, TypeScript and Node.js. Alongside that I completed my B.Sc. in **Media Informatics at HTW Berlin** and start my Master's in October.",
        "Outside of work I spend a lot of time with **AWS, Kubernetes and Infrastructure as Code** — this site is an example of that: statically built, provisioned with Terraform, deployed automatically.",
      ],
      facts: [
        { k: "Location", v: "Berlin, DE" },
        { k: "Currently", v: "Fraunhofer HHI" },
        { k: "Studies", v: "M.Sc. from Oct 2026" },
        { k: "University", v: "HTW Berlin" },
        { k: "Languages", v: "DE · EN · MN" },
        { k: "Focus", v: "Fullstack · Cloud" },
      ],
    },
    experience: {
      eyebrow: "Experience",
      heading: "Work & education",
      lede: "What I've done so far — and where I am right now.",
    },
    projects: {
      eyebrow: "Projects",
      heading: "Selected work",
      lede: "Six projects that show what I like working on: product, cloud and a bit of 3D.",
      view: "View project",
    },
    skills: {
      eyebrow: "Skills",
      heading: "What I work with",
      lede: "Technologies I've actually used in projects or on the job.",
    },
    infra: {
      eyebrow: "Infrastructure",
      heading: "How this site is delivered",
      lede: "No server, no manual uploads. A push to main builds the site, uploads it to S3 and invalidates the CDN cache — the whole AWS environment lives as Terraform code in the repository.",
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let's talk.",
      lede: "Whether it's a working-student role, a project or just an AWS question — feel free to reach out. I usually reply the same day.",
      resume: "Résumé",
    },
    footer: { builtWith: "Built with" },
  },
} as const;

export type Copy = (typeof copy)["de"];
