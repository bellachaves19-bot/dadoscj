import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { StatusProjeto } from "@/lib/types";

const styles: Record<StatusProjeto, string> = {
  Ideação: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  "Em Andamento": "bg-primary/15 text-primary",
  "Em Teste": "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  Concluído: "bg-success/15 text-success",
  Pausado: "bg-muted text-muted-foreground",
};

export function ProjetoStatusBadge({
  status,
  className,
}: {
  status: StatusProjeto;
  className?: string;
}) {
  return (
    <Badge className={cn("border-transparent font-medium", styles[status], className)}>
      {status}
    </Badge>
  );
}
