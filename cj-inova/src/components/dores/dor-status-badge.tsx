import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { StatusDor } from "@/lib/types";

const styles: Record<StatusDor, string> = {
  Nova: "bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-500",
  "Em análise":
    "bg-amber-700/10 text-amber-700 dark:bg-amber-600/15 dark:text-amber-600",
  Validada:
    "bg-violet-600/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-500",
  "Em projeto": "bg-teal-600/10 text-teal-600 dark:bg-teal-600/15",
  Resolvida:
    "bg-green-700/10 text-green-700 dark:bg-green-600/15 dark:text-green-600",
  Descartada: "bg-muted text-muted-foreground",
};

export function DorStatusBadge({
  status,
  className,
}: {
  status: StatusDor;
  className?: string;
}) {
  return (
    <Badge className={cn("border-transparent font-medium", styles[status], className)}>
      {status}
    </Badge>
  );
}
