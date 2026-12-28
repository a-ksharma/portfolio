import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { DsaPractice } from "@/components/sections/dsa-practice";
import { Skills } from "@/components/sections/skills";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-6">
      <Hero />
      <Projects />
      <Experience />
      <DsaPractice />
      <Skills />
      <Certifications />
      <Contact />
    </div>
  );
}
