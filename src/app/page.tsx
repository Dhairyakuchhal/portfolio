import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Research } from "@/components/Research";
import { InteractiveSection } from "@/components/InteractiveSection";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Research />
        <InteractiveSection />
        <Projects />
        <About />
      </main>
      <Footer />
    </>
  );
}
