import { ArrowRight, Github, Linkedin, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contactInfo } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid"
    >
      <div className="pointer-events-none absolute inset-0 bg-[image:var(--gradient-hero)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-28 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex animate-reveal items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute h-2 w-2 rounded-full bg-success animate-pulse-ring" />
              <span className="h-2 w-2 rounded-full bg-success" />
            </span>
            Disponível para novos projetos
          </span>

          <div className="relative mt-6">
            <span className="pointer-events-none absolute -left-10 -top-10 h-48 w-[28rem] max-w-full rounded-full bg-[image:var(--gradient-primary)] opacity-25 blur-3xl" />
            <h1
              className="relative animate-reveal text-5xl font-black leading-[1.05] tracking-tight text-foreground sm:text-7xl"
              style={{ animationDelay: "80ms" }}
            >
              Petryk <span className="text-gradient">Machozeki</span>
            </h1>
          </div>

          <p
            className="mt-5 animate-reveal text-lg font-semibold text-foreground/90 sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            Desenvolvedor Full-Stack <span className="text-muted-foreground">|</span> Suporte TI
            N1/N2
          </p>

          <p
            className="mt-4 max-w-xl animate-reveal text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            Construo aplicações reais e performáticas com React, Node.js e Supabase — unindo a
            mentalidade de quem resolve problemas de TI com a paixão por criar produtos.
          </p>

          <div
            className="mt-8 flex animate-reveal flex-wrap items-center gap-4"
            style={{ animationDelay: "320ms" }}
          >
            <Button asChild size="lg">
              <a href="#projetos">
                Ver Projetos
                <ArrowRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contato">Entrar em Contato</a>
            </Button>
          </div>

          <div
            className="mt-6 flex animate-reveal flex-wrap items-center gap-6 text-sm"
            style={{ animationDelay: "360ms" }}
          >
            <span className="font-bold text-foreground">4 <span className="font-normal text-muted-foreground">projetos no ar</span></span>
            <span className="text-border">·</span>
            <span className="font-bold text-foreground">2+ <span className="font-normal text-muted-foreground">anos em TI</span></span>
            <span className="text-border">·</span>
            <span className="font-normal text-muted-foreground">Curitiba/PR</span>
          </div>

          <div
            className="mt-8 flex animate-reveal flex-wrap items-center gap-5 text-sm text-muted-foreground"
            style={{ animationDelay: "400ms" }}
          >
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {contactInfo.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}