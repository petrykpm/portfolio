import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { skills } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="border-y border-border bg-card/30 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Tecnologias & ferramentas"
          description="Stack que utilizo no dia a dia para construir e dar suporte a aplicações modernas."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 40}>
              <div className="group flex h-full items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-[var(--shadow-card)]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary/60 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <skill.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-foreground">{skill.name}</span>
                  <span className="block text-xs text-muted-foreground">{skill.level}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}