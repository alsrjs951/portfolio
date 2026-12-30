import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">
        프로젝트로 바로 가기
      </a>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
      </main>
      <Contact />
    </>
  );
}
