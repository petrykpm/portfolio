import { ExternalLink, Github } from "lucide-react";

import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { projects, techBadgeClass } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projetos" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projetos"
          title="Coisas que eu construí"
          description="Aplicações reais desenvolvidas com foco em usabilidade, performance e código limpo."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              as="article"
              delay={i * 80}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                <img
                  src={project.image}
                  alt={`Prévia do projeto ${project.title}`}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {project.featured && (
                  <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow">
                    ⭐ Destaque
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className={cn(
                        "rounded-md border px-2.5 py-1 text-xs font-medium",
                        techBadgeClass(t),
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.deploy ? (
                    <Button asChild size="sm">
                      <a href={project.deploy} target="_blank" rel="noreferrer">
                        <ExternalLink /> Ver Deploy
                      </a>
                    </Button>
                  ) : null}
                  {project.github ? (
                    <Button asChild size="sm" variant="outline">
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <Github /> GitHub
                      </a>
                    </Button>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}