import { createFileRoute } from "@tanstack/react-router";

import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { Experience } from "@/components/experience/Experience";
import { Contact } from "@/components/contact/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Petryk Machozeki — Desenvolvedor Full-Stack | Suporte TI N1/N2" },
      {
        name: "description",
        content:
          "Portfólio de Petryk Machozeki, Desenvolvedor Full-Stack e Suporte TI N1/N2 em Curitiba/PR. Projetos com React, TypeScript, Node.js e Supabase.",
      },
      {
        property: "og:title",
        content: "Petryk Machozeki — Desenvolvedor Full-Stack",
      },
      {
        property: "og:description",
        content:
          "Desenvolvedor Full-Stack e Suporte TI N1/N2. Projetos com React, TypeScript, Node.js e Supabase.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
