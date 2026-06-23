import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { CurrentWork } from "@/components/CurrentWork";
import { Research } from "@/components/Research";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <CurrentWork />
        <Research />
        <Projects />
        <About />
      </main>
      <Footer />
    </>
  );
}
