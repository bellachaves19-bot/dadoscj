import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ImpactoDor } from "@/lib/types";

const styles: Record<ImpactoDor, string> = {
  Baixo: "bg-muted text-muted-foreground",
  Médio: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  Alto: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
  Crítico: "bg-destructive/15 text-destructive",
};

export function ImpactoBadge({
  impacto,
  className,
}: {
  impacto: ImpactoDor;
  className?: string;
}) {
  return (
    <Badge className={cn("border-transparent font-medium", styles[impacto], className)}>
      {impacto}
    </Badge>
  );
}
