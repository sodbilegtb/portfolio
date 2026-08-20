import { profile } from "./content";

/**
 * Strukturierte Daten für Suchmaschinen (schema.org/Person).
 * Sorgt dafür, dass Google Name, Beruf und Links richtig zuordnet.
 */
export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: "Fullstack Software Developer",
  worksFor: {
    "@type": "Organization",
    name: "Fraunhofer Heinrich-Hertz-Institut (HHI)",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Hochschule für Technik und Wirtschaft Berlin (HTW Berlin)",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Berlin",
    addressCountry: "DE",
  },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Amazon Web Services",
    "Terraform",
    "Kubernetes",
  ],
};
