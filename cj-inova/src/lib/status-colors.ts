import type { StatusDor } from "@/lib/types";

export const dorStatusColors: Record<
  Exclude<StatusDor, "Descartada">,
  { light: string; dark: string }
> = {
  Nova: { light: "#2563eb", dark: "#3b82f6" },
  "Em análise": { light: "#b45309", dark: "#d97706" },
  Validada: { light: "#7c3aed", dark: "#8b5cf6" },
  "Em projeto": { light: "#0d9488", dark: "#0d9488" },
  Resolvida: { light: "#15803d", dark: "#16a34a" },
};
