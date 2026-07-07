import { Sparkles, Landmark, Zap, Gavel, TrendingUp, type LucideIcon } from "lucide-react";

import type { CategoriaRadar } from "@/lib/types";

export const radarCategoriaIcons: Record<CategoriaRadar, LucideIcon> = {
  "IA Generativa": Sparkles,
  LegalTech: Landmark,
  Automação: Zap,
  Regulatório: Gavel,
  Mercado: TrendingUp,
};

export const radarCategoriaOrder: CategoriaRadar[] = [
  "IA Generativa",
  "LegalTech",
  "Automação",
  "Regulatório",
  "Mercado",
];
