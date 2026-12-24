import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import { Approach } from "./Approach";
import { Contact } from "./Contact";
import { Education } from "./Education";
import { Experience } from "./Experience";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Projects } from "./Projects";
import { Proof } from "./Proof";
import { Services } from "./Services";
import { Stack } from "./Stack";
import { WorkStack } from "./WorkStack";

export function Home({ lang, dict }: { lang: Lang; dict: Dict }) {
  return (
    <>
      <Header lang={lang} dict={dict} />
      <main id="main">
        <Hero dict={dict} />
        <WorkStack dict={dict} />
        <Projects dict={dict} />
        <Approach dict={dict} />
        <Services dict={dict} />
        <Experience dict={dict} />
        <Stack dict={dict} />
        <Proof dict={dict} />
        <Education dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
