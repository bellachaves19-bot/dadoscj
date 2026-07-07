import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { StatusPendencia } from "@/lib/types";

const styles: Record<StatusPendencia, string> = {
  Pendente: "bg-amber-700/10 text-amber-700 dark:bg-amber-600/15 dark:text-amber-600",
  "Em andamento": "bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-500",
  Concluída: "bg-success/10 text-success",
};

export function PendenciaStatusBadge({ status }: { status: StatusPendencia }) {
  return (
    <Badge className={cn("border-transparent font-medium", styles[status])}>
      {status}
    </Badge>
  );
}
