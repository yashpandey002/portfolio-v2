import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Football } from "@/components/football";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Skills } from "@/components/skills";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Contact />
      </main>
      <div className="turf" aria-hidden="true" />
      <Football />
    </>
  );
}
