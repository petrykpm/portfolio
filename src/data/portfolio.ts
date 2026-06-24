import dmMotos from "@/assets/projects/dm-motos.jpg";
import chamados from "@/assets/projects/chamados.jpg";
import subcontrol from "@/assets/projects/subcontrol.jpg";
import pixelFinance from "@/assets/projects/pixel-finance.jpg";
import {
  Atom,
  Boxes,
  Component,
  Database,
  FileCode2,
  Github,
  Hexagon,
  Server,
  Smartphone,
  Triangle,
  Wind,
  type LucideIcon,
} from "lucide-react";

export const contactInfo = {
  email: "petryk.pm@gmail.com",
  phone: "(41) 99116-4086",
  phoneHref: "+5541991164086",
  github: "https://github.com/petrykpm",
  githubLabel: "github.com/petrykpm",
  linkedin: "https://linkedin.com/in/petryk-machozeki",
  linkedinLabel: "linkedin.com/in/petryk-machozeki",
  location: "Curitiba/PR, Brasil",
};

export type SkillLevel = "Avançado" | "Intermediário";

export interface Skill {
  name: string;
  level: SkillLevel;
  icon: LucideIcon;
}

export const skills: Skill[] = [
  { name: "React", level: "Avançado", icon: Atom },
  { name: "TypeScript", level: "Avançado", icon: FileCode2 },
  { name: "Node.js", level: "Intermediário", icon: Hexagon },
  { name: "Supabase", level: "Avançado", icon: Database },
  { name: "PostgreSQL", level: "Intermediário", icon: Database },
  { name: "Tailwind CSS", level: "Avançado", icon: Wind },
  { name: "Git/GitHub", level: "Avançado", icon: Github },
  { name: "Vercel", level: "Avançado", icon: Triangle },
  { name: "PWA", level: "Intermediário", icon: Smartphone },
  { name: "Capacitor/Android", level: "Intermediário", icon: Smartphone },
  { name: "Express", level: "Intermediário", icon: Server },
  { name: "shadcn/ui", level: "Avançado", icon: Component },
];

export interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  deploy?: string;
  github?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "DM Motos",
    description:
      "PWA de gestão de ordens de serviço para oficina mecânica, com versão Android (APK) via Capacitor. Exportação de PDF, relatórios financeiros e upload de fotos.",
    image: dmMotos,
    tech: ["React", "TypeScript", "Supabase", "Capacitor"],
    deploy: "https://d-motos.vercel.app",
    github: "https://github.com/petrykpm/DMotos",
    featured: true,
  },
  {
    title: "Chamados Técnicos",
    description:
      "Sistema de gerenciamento de chamados de suporte TI com autenticação JWT, painel admin, múltiplos usuários e histórico completo de atendimentos.",
    image: chamados,
    tech: ["React", "Node.js", "Express", "PostgreSQL"],
  },
  {
    title: "SubControl",
    description:
      "App de controle de assinaturas mensais com categorias, alertas e relatórios de gastos recorrentes.",
    image: subcontrol,
    tech: ["React", "TypeScript", "Supabase"],
    github: "https://github.com/petrykpm/Controle-assinaturas",
  },
  {
    title: "Pixel Perfect Finance",
    description:
      "Aplicativo financeiro com categorias, relatórios e dashboard para acompanhamento das finanças pessoais.",
    image: pixelFinance,
    tech: ["React", "TypeScript", "Supabase"],
  },
];

export interface ExperienceItem {
  role: string;
  place: string;
  period: string;
  description: string;
}

export const experiences: ExperienceItem[] = [
  {
    role: "Técnico de Suporte TI N1/N2",
    place: "Help Desk · Field Service · Redes corporativas",
    period: "Experiência corporativa",
    description:
      "Atendimento e resolução de incidentes em hardware, software e redes corporativas, atuando em Help Desk e Field Service com suporte presencial e remoto.",
  },
  {
    role: "Graduação em Análise e Desenvolvimento de Sistemas (ADS)",
    place: "PUCPR — Pontifícia Universidade Católica do Paraná",
    period: "Conclusão em junho de 2026",
    description:
      "Formação superior com foco em desenvolvimento de aplicações web modernas, banco de dados e engenharia de software.",
  },
];

// Decorative colors for project tech badges
const techColors: Record<string, string> = {
  React: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  TypeScript: "border-blue-500/30 bg-blue-500/10 text-blue-300",
  "Node.js": "border-green-500/30 bg-green-500/10 text-green-300",
  Supabase: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  PostgreSQL: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
  Express: "border-zinc-400/30 bg-zinc-400/10 text-zinc-200",
  Capacitor: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
};

export function techBadgeClass(tech: string): string {
  return techColors[tech] ?? "border-primary/30 bg-primary/10 text-primary";
}