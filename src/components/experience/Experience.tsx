import { Briefcase, GraduationCap } from "lucide-react";

import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { experiences } from "@/data/portfolio";

const icons = [Briefcase, GraduationCap];

export function Experience() {
  return (
    <section id="experiencia" className="border-y border-border bg-card/30 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="Experiência" title="Trajetória" />

        <ol className="mt-14 space-y-8 border-l border-border pl-8">
          {experiences.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal
                key={item.role}
                as="li"
                delay={i * 100}
                className="relative"
              >
                <span className="absolute -left-[3.05rem] grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {item.period}
                </p>
                <h3 className="mt-1 text-lg font-bold text-foreground">{item.role}</h3>
                <p className="text-sm font-medium text-muted-foreground">{item.place}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}