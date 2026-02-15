import { Hero3 } from "@/components/landing/hero-3";
import { Features2 } from "@/components/landing/features-2";
import { Projects } from "@/components/landing/projects";
import { About } from "@/components/landing/about";
import { SocialProof5 } from "@/components/landing/social-proof-5";
import { Contact } from "@/components/landing/contact";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero3 />
      <Features2 />
      <Projects />
      <About />
      <SocialProof5 />
      <Contact />
      <Footer />
    </main>
  );
}
