import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { About } from "./About";
import { Experience } from "./Experience";
import { Projects } from "./Projects";
import { Skills } from "./Skills";
import { Infrastructure } from "./Infrastructure";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { copy, type Copy, type Lang } from "@/lib/content";

/** Setzt die komplette Seite in einer Sprache zusammen. */
export function Page({ lang }: { lang: Lang }) {
  const t = copy[lang] as unknown as Copy;

  return (
    <>
      <Nav lang={lang} t={t} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Experience t={t} lang={lang} />
        <Projects t={t} lang={lang} />
        <Skills t={t} lang={lang} />
        <Infrastructure t={t} lang={lang} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
