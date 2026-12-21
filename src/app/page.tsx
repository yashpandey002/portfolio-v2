import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Football } from "@/components/football";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Skills } from "@/components/skills";
import { Work } from "@/components/work";
import { SITE_URL } from "@/lib/site";
import { socials } from "@/lib/socials";

// Tells search engines who this site is about (schema.org Person).
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yash Pandey",
  url: SITE_URL,
  image: `${SITE_URL}/yp.svg`,
  jobTitle: "Founding Engineer",
  worksFor: { "@type": "Organization", name: "QwikBuild (Snowmountain AI)" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  email: "mailto:pandeyyash002@gmail.com",
  sameAs: socials.map((s) => s.href),
  knowsAbout: [
    "Python",
    "FastAPI",
    "TypeScript",
    "React",
    "Next.js",
    "AI agents",
  ],
};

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
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
