import { Bot, MessageSquareText, Cpu, Workflow, FileText, type LucideIcon } from "lucide-react";

import type { CategoriaFerramenta } from "@/lib/types";

export const categoriaIcons: Record<CategoriaFerramenta, LucideIcon> = {
  GPTs: Bot,
  Prompts: MessageSquareText,
  Agentes: Cpu,
  Fluxos: Workflow,
  Templates: FileText,
};

export const categoriaOrder: CategoriaFerramenta[] = [
  "GPTs",
  "Prompts",
  "Agentes",
  "Fluxos",
  "Templates",
];
