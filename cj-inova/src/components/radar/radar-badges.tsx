import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { RelevanciaRadar, StatusRadar } from "@/lib/types";

const relevanciaStyles: Record<RelevanciaRadar, string> = {
  Alta: "bg-destructive/10 text-destructive",
  Média: "bg-amber-700/10 text-amber-700 dark:bg-amber-600/15 dark:text-amber-600",
  Baixa: "bg-muted text-muted-foreground",
};

export function RelevanciaBadge({ relevancia }: { relevancia: RelevanciaRadar }) {
  return (
    <Badge className={cn("border-transparent font-medium", relevanciaStyles[relevancia])}>
      Relevância {relevancia}
    </Badge>
  );
}

const statusStyles: Record<StatusRadar, string> = {
  Novo: "bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-500",
  "Em avaliação": "bg-amber-700/10 text-amber-700 dark:bg-amber-600/15 dark:text-amber-600",
  Adotado: "bg-success/10 text-success",
  Descartado: "bg-muted text-muted-foreground",
};

export function StatusRadarBadge({ status }: { status: StatusRadar }) {
  return (
    <Badge className={cn("border-transparent font-medium", statusStyles[status])}>
      {status}
    </Badge>
  );
}
