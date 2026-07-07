import {
  Lightbulb,
  SearchCheck,
  Rocket,
  Wrench,
  BookOpen,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";

export interface MethodologyStep {
  label: string;
  description: string;
  icon: LucideIcon;
}

export const methodologyFlow: MethodologyStep[] = [
  {
    label: "Dor",
    description: "Nos apaixonamos pela dor, não pela solução",
    icon: Lightbulb,
  },
  {
    label: "Entendimento",
    description: "Investigamos causa raiz e impacto real",
    icon: SearchCheck,
  },
  {
    label: "Projeto",
    description: "Toda solução nasce de uma dor validada",
    icon: Rocket,
  },
  {
    label: "Ferramenta",
    description: "Construímos ou adaptamos o que resolve",
    icon: Wrench,
  },
  {
    label: "Aprendizado",
    description: "Registramos o que descobrimos no caminho",
    icon: BookOpen,
  },
  {
    label: "Melhoria Contínua",
    description: "O ciclo realimenta o próximo passo",
    icon: RefreshCw,
  },
];
