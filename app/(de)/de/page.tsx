import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { copy, profile } from "@/lib/content";
import { personSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: copy.de.meta.title,
  description: copy.de.meta.description,
  alternates: {
    canonical: "/de/",
    languages: { en: "/", de: "/de/" },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/de/",
    title: copy.de.meta.title,
    description: copy.de.meta.description,
    siteName: profile.name,
  },
};

export default function Startseite() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Page lang="de" />
    </>
  );
}
