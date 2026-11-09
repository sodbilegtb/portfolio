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
  name: "Sodbilegt Barsbold",
  // Kürzel für die Wortmarke oben links (z. B. Initialen).
  initials: "S",
  email: "sodbilegtb@gmail.com",
  github: "https://github.com/sodbilegtb",
  linkedin: "https://www.linkedin.com/in/sodbilegtb/",
  // Lebenslauf unter public/lebenslauf.pdf. Leerer Wert blendet den Button aus.
  resume: "/lebenslauf.pdf",
  // Wird für canonical, hreflang und sitemap.xml benutzt. Sobald die eigene
  // Domain steht, hier eintragen — sonst verweist die Sitemap ins Leere.
  siteUrl: "https://sodbilegt.dev",
};

/** Ein Projekt. `href` leer lassen ("") blendet den Link aus. */
export type Project = {
  slug: string;
  icon: "calendar" | "mic" | "box" | "book" | "globe" | "zap" | "layers";
  tag: { de: string; en: string };
  title: { de: string; en: string };
  description: { de: string; en: string };
  stack: string[];
  href: string;
};

export const projects: Project[] = [
  {
    slug: "bachelorarbeit-eks-aks",
    icon: "layers",
    tag: { de: "Bachelorarbeit", en: "Bachelor's thesis" },
    title: {
      de: "Portabilität von Kubernetes-Deployments",
      en: "Kubernetes Deployment Portability",
    },
    description: {
      de: "Wie weit trägt die Abstraktion von Kubernetes wirklich? Identische Manifeste auf AWS EKS und Azure AKS deployt und Schicht für Schicht verglichen — Ingress, Storage, VolumeSnapshots, NetworkPolicies, Istio. Ergebnis: syntaktisch gleiche Manifeste führen zu unterschiedlichem Laufzeitverhalten.",
      en: "How far does Kubernetes abstraction actually carry? Identical manifests deployed to AWS EKS and Azure AKS, compared layer by layer — ingress, storage, volume snapshots, network policies, Istio. The finding: syntactically identical manifests produce different runtime behaviour.",
    },
    stack: ["Kubernetes", "EKS", "AKS", "Terraform", "Helm", "Istio", "NGINX Ingress"],
    href: "https://github.com/sodbilegtb/Bachelorarbeit-EKS-AKS",
  },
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
    href: "https://github.com/sodbilegtb/inittify.eu",
  },
  {
    slug: "hopper",
    icon: "mic",
    tag: { de: "AWS-Hackathon", en: "AWS Hackathon" },
    title: { de: "Hopper", en: "Hopper" },
    description: {
      de: "Hilfe-Chatbot mit Sprach- und Texteingabe, gebaut beim AWS „AI for Good“-Hackathon für eine Stiftung, die Straßenkindern hilft. Kinder, die nicht tippen oder lesen können, sprechen einfach — perspektivisch werden sie an echte Ansprechpartner weitergeleitet.",
      en: "A help chatbot with voice and text input, built at the AWS “AI for Good” hackathon for a foundation supporting street children. Kids who can't type or read can simply speak — and are meant to be routed to a human helper.",
    },
    stack: ["Node.js", "Express", "S3", "Transcribe", "Polly", "Lex"],
    href: "https://github.com/sodbilegtb/offroadkids",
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
      de: "Komplette AWS-Umgebung als Code in vier wiederverwendbaren Modulen: VPC, Subnetze, EC2, RDS im privaten Subnetz und S3-Hosting. CI/CD über GitHub Actions mit Linting, Plan, Apply und automatischem Abbau der Testumgebung.",
      en: "A complete AWS environment as code in four reusable modules: VPC, subnets, EC2, RDS in a private subnet and S3 hosting. CI/CD through GitHub Actions with linting, plan, apply and automatic teardown of the test environment.",
    },
    stack: ["Terraform", "VPC", "EC2", "RDS", "S3", "GitHub Actions"],
    href: "https://github.com/sodbilegtb/AWS_IaC_Terraform",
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
    href: "https://github.com/sodbilegtb/threeJS-Bball",
  },
];

/** Skill-Gruppen. Die Überschrift ist zweisprachig, die Technologien nicht. */
export const skillGroups = [
  {
    title: { de: "Sprachen", en: "Languages" },
    items: ["TypeScript", "JavaScript", "Python", "Java", "Go", "PHP", "SQL", "HTML", "CSS"],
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
    items: ["Terraform", "Docker", "Kubernetes", "Helm", "Istio", "GitHub Actions", "GitLab CI", "Nginx", "Azure AKS"],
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
    date: { de: "seit Okt. 2026 · Berlin", en: "since Oct 2026 · Berlin" },
    role: { de: "M.Sc. Medieninformatik", en: "M.Sc. Media Informatics" },
    org: "TU Berlin · HU Berlin · FU Berlin",
    description: {
      de: "Schwerpunkte: Cloud Computing, Software Engineering und IT-Management.",
      en: "Focus areas: cloud computing, software engineering and IT management.",
    },
  },
  {
    current: true,
    date: { de: "seit Jan. 2026 · Berlin", en: "since Jan 2026 · Berlin" },
    role: {
      de: "Werkstudent Softwareentwicklung",
      en: "Working Student, Software Development",
    },
    org: "Fraunhofer Heinrich-Hertz-Institut (HHI)",
    description: {
      de: "Fullstack-Entwicklung einer Forschungsplattform für 5G und 6G: Next.js und TypeScript im Frontend, Datenbankanbindung über PostgreSQL und Drizzle ORM, Authentifizierung mit Better Auth und FusionAuth. Dazu Deployment, Git-Workflows und KI-gestützte Entwicklung.",
      en: "Fullstack development of a 5G and 6G research platform: Next.js and TypeScript on the front end, database access through PostgreSQL and Drizzle ORM, authentication with Better Auth and FusionAuth. Plus deployment, Git workflows and AI-assisted development.",
    },
  },
  {
    current: false,
    date: { de: "Mai – Sep. 2025 · Berlin", en: "May – Sep 2025 · Berlin" },
    role: {
      de: "Praktikant Fullstack-Entwicklung",
      en: "Fullstack Development Intern",
    },
    org: "starboxx GmbH & Co. KG",
    description: {
      de: "Frontend mit Schwerpunkt auf Barrierefreiheit und responsivem Design, Backend mit PHP und Datenbankanbindung. Dazu Recherche und Erstellung von Anforderungspapieren.",
      en: "Front-end work focused on accessibility and responsive design, back end with PHP and database integration, plus research and writing requirement specifications.",
    },
  },
  {
    current: true,
    date: { de: "seit Dez. 2023 · Berlin", en: "since Dec 2023 · Berlin" },
    role: {
      de: "Website-Administrator (ehrenamtlich)",
      en: "Website Administrator (volunteer)",
    },
    org: "MBF Berlin e.V.",
    description: {
      de: "Betreuung und Weiterentwicklung der Vereins-Website, Administration der Google-Workspace-Konten und Automatisierungen mit Apps Script.",
      en: "Maintaining and improving the association's website, administering Google Workspace accounts and building automations with Apps Script.",
    },
  },
  {
    current: false,
    date: {
      de: "Apr. 2022 – Okt. 2026 · HTW Berlin",
      en: "Apr 2022 – Oct 2026 · HTW Berlin",
    },
    role: { de: "B.Sc. Medieninformatik", en: "B.Sc. Media Informatics" },
    org: "Hochschule für Technik und Wirtschaft Berlin",
    description: {
      de: "Schwerpunkte: Webentwicklung, Cloud Computing und DevOps. Bachelorarbeit (1,0): „Grenzen von Abstraktion in cloud-nativen Systemen — eine Analyse der Portabilität von Kubernetes-Deployments auf EKS und AKS“.",
      en: "Focus areas: web development, cloud computing and DevOps. Bachelor's thesis, graded 1.0 (the highest grade in the German system): “Limits of abstraction in cloud-native systems — an analysis of Kubernetes deployment portability across EKS and AKS”.",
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
        "Werkstudent Softwareentwicklung bei Fraunhofer HHI und Masterstudent der Medieninformatik in Berlin. Webanwendungen mit Next.js und TypeScript, Cloud-Infrastruktur mit AWS, Kubernetes und Terraform.",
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
      badge: "Berlin · Werkstudent bei Fraunhofer HHI",
      role: "Fullstack- & Cloud-Entwickler.",
      lede: "Ich baue Webanwendungen von der Datenbank bis zum Interface — und die Cloud-Infrastruktur gleich mit dazu. Aktuell **Werkstudent bei Fraunhofer HHI** und **Masterstudent der Medieninformatik** in Berlin, nach einem Bachelor mit Schwerpunkt Cloud Computing und DevOps.",
      ctaProjects: "Projekte ansehen",
      ctaContact: "Kontakt",
    },
    about: {
      eyebrow: "Über mich",
      heading: "Von der Idee bis in die Cloud.",
      paragraphs: [
        "Ich bin " + profile.name + ", Entwickler aus Berlin. Was mich an Software reizt, ist der **vollständige Weg**: Ein Feature ist für mich nicht fertig, wenn es lokal läuft, sondern wenn es deployed, überwacht und reproduzierbar ist.",
        "Bei **Fraunhofer HHI** entwickle ich als Werkstudent eine Forschungsplattform für 5G und 6G — Next.js und TypeScript im Frontend, PostgreSQL mit Drizzle ORM dahinter, Authentifizierung über Better Auth und FusionAuth.",
        "Meinen Bachelor in Medieninformatik habe ich an der **HTW Berlin** abgeschlossen, mit einer Arbeit über die Portabilität von Kubernetes-Deployments zwischen AWS EKS und Azure AKS. Seit Oktober studiere ich **Medieninformatik im Master** mit Schwerpunkt Cloud Computing.",
        "Mein Interesse liegt bei **Cloud Engineering, DevOps und Platform Engineering** — diese Seite ist selbst ein Beispiel dafür: statisch gebaut, per Terraform provisioniert, automatisch deployed.",
      ],
      facts: [
        { k: "Standort", v: "Berlin, DE" },
        { k: "Aktuell", v: "Fraunhofer HHI" },
        { k: "Studium", v: "M.Sc. Medieninformatik" },
        { k: "Hochschule", v: "TU · HU · FU Berlin" },
        { k: "Sprachen", v: "DE C1 · EN B2 · MN" },
        { k: "Fokus", v: "Cloud · DevOps" },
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
      lede: "Sechs Projekte, die zeigen, womit ich am liebsten arbeite: Cloud, Produkt und ein bisschen 3D.",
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
      lede: "Ob Praktikum, Werkstudentenstelle, Masterarbeit oder einfach eine Frage zu AWS — schreib mir gerne. Ich antworte meistens am selben Tag.",
      resume: "Lebenslauf",
    },
    footer: { builtWith: "Gebaut mit" },
  },

  en: {
    meta: {
      title: `${profile.name} — Fullstack & Cloud Developer`,
      description:
        "Working student in software development at Fraunhofer HHI and Media Informatics Master\u2019s student in Berlin. Web applications with Next.js and TypeScript, cloud infrastructure with AWS, Kubernetes and Terraform.",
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
      badge: "Berlin · Working student at Fraunhofer HHI",
      role: "Fullstack & Cloud Developer.",
      lede: "I build web applications from the database to the interface — and the cloud infrastructure that runs them. Currently a **working student at Fraunhofer HHI** and a **Media Informatics Master's student** in Berlin, after a bachelor's focused on cloud computing and DevOps.",
      ctaProjects: "View projects",
      ctaContact: "Get in touch",
    },
    about: {
      eyebrow: "About",
      heading: "From idea to production.",
      paragraphs: [
        "I'm " + profile.name + ", a developer based in Berlin. What draws me to software is the **full path**: a feature isn't done when it runs locally — it's done when it's deployed, observable and reproducible.",
        "At **Fraunhofer HHI** I work as a working student on a 5G and 6G research platform — Next.js and TypeScript on the front end, PostgreSQL with Drizzle ORM behind it, authentication through Better Auth and FusionAuth.",
        "I completed my B.Sc. in Media Informatics at **HTW Berlin** with a thesis on the portability of Kubernetes deployments between AWS EKS and Azure AKS. Since October I've been studying **Media Informatics at Master's level**, focusing on cloud computing.",
        "My interest is in **cloud engineering, DevOps and platform engineering** — this site is an example of that: statically built, provisioned with Terraform, deployed automatically.",
      ],
      facts: [
        { k: "Location", v: "Berlin, DE" },
        { k: "Currently", v: "Fraunhofer HHI" },
        { k: "Studies", v: "M.Sc. Media Informatics" },
        { k: "University", v: "TU · HU · FU Berlin" },
        { k: "Languages", v: "DE C1 · EN B2 · MN" },
        { k: "Focus", v: "Cloud · DevOps" },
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
      lede: "Six projects that show what I like working on: cloud, product and a bit of 3D.",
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
      lede: "Whether it's an internship, a working-student role, a Master's thesis project or just an AWS question — feel free to reach out. I usually reply the same day.",
      resume: "Résumé",
    },
    footer: { builtWith: "Built with" },
  },
} as const;

export type Copy = (typeof copy)["de"];
