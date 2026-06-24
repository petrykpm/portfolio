import { Code2, Headphones, MapPin, GraduationCap } from "lucide-react";

import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

const highlights = [
  { icon: Headphones, label: "Suporte TI N1/N2", value: "Help Desk & Field Service" },
  { icon: Code2, label: "Stack principal", value: "React · Node.js · Supabase" },
  { icon: GraduationCap, label: "Formação", value: "ADS — PUCPR (2026)" },
  { icon: MapPin, label: "Localização", value: "Curitiba/PR" },
];

export function About() {
  return (
    <section id="sobre" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Sobre mim"
          title="Quem está por trás do código"
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Sou um profissional de TI com experiência sólida em{" "}
              <span className="font-medium text-foreground">suporte N1/N2</span>, atuando em Help
              Desk, Service Desk e Field Service — resolvendo problemas reais de hardware, software e
              redes em ambientes corporativos.
            </p>
            <p>
              Estou me formando em{" "}
              <span className="font-medium text-foreground">
                Análise e Desenvolvimento de Sistemas pela PUCPR
              </span>{" "}
              (conclusão em 2026) e sou apaixonado por construir aplicações reais com{" "}
              <span className="font-medium text-foreground">React, Node.js e Supabase</span>.
            </p>
            <p>
              Essa combinação entre o lado técnico de infraestrutura e o desenvolvimento de produtos
              me permite enxergar um sistema de ponta a ponta. Baseado em{" "}
              <span className="font-medium text-foreground">Curitiba/PR</span>.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 80}
                className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
              >
                <item.icon className="h-6 w-6 text-primary" />
                <p className="mt-4 text-sm text-muted-foreground">{item.label}</p>
                <p className="mt-1 font-semibold text-foreground">{item.value}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}