import Nav from "@/components/Nav";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Contact from "@/components/contact/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <div id="hero-end" />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
