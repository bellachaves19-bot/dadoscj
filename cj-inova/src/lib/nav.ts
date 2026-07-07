import {
  LayoutDashboard,
  Lightbulb,
  Rocket,
  Wrench,
  BookOpen,
  Radar,
  CalendarClock,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  description: string;
}

export const navItems: NavItem[] = [
  {
    href: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Visão geral do hub de inovação",
  },
  {
    href: "/dores",
    label: "Banco de Dores",
    icon: Lightbulb,
    description: "Dores validadas que originam projetos",
  },
  {
    href: "/projetos",
    label: "Projetos",
    icon: Rocket,
    description: "Kanban dos projetos em andamento",
  },
  {
    href: "/ferramentas",
    label: "Ferramentas",
    icon: Wrench,
    description: "GPTs, prompts, agentes, fluxos e templates",
  },
  {
    href: "/aprendizados",
    label: "Aprendizados",
    icon: BookOpen,
    description: "Linha do tempo de conhecimento gerado",
  },
  {
    href: "/radar",
    label: "Radar de Inovação",
    icon: Radar,
    description: "Novidades do mercado jurídico e tecnológico",
  },
  {
    href: "/reunioes",
    label: "Reuniões",
    icon: CalendarClock,
    description: "Atas, pendências e responsáveis",
  },
];
