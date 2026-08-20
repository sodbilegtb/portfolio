import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { copy, profile } from "@/lib/content";
import { personSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: copy.en.meta.title,
  description: copy.en.meta.description,
  alternates: {
    canonical: "/",
    languages: { en: "/", de: "/de/" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: copy.en.meta.title,
    description: copy.en.meta.description,
    siteName: profile.name,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Page lang="en" />
    </>
  );
}
