import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />

      <div className="section-sep" />

      <About />

      <div className="section-sep" />

      <Skills />

      <div className="section-sep" />

      <Projects />

      <div className="section-sep" />

      <Contact />
    </>
  );
}
