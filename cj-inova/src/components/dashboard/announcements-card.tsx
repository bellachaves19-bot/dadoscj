import { Megaphone, PartyPopper, TriangleAlert } from "lucide-react";

import { avisos } from "@/data/avisos";
import { formatRelativeDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { TipoAviso } from "@/lib/types";

const tipoConfig: Record<TipoAviso, { icon: typeof Megaphone; className: string }> = {
  info: { icon: Megaphone, className: "bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-500" },
  urgente: { icon: TriangleAlert, className: "bg-destructive/10 text-destructive" },
  conquista: { icon: PartyPopper, className: "bg-success/10 text-success" },
};

export function AnnouncementsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Avisos</CardTitle>
        <CardDescription>O que está acontecendo agora na inovação</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {avisos.map((aviso) => {
          const config = tipoConfig[aviso.tipo];
          return (
            <div key={aviso.id} className="flex gap-3 rounded-lg border p-3">
              <div
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-md",
                  config.className
                )}
              >
                <config.icon className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium leading-snug">{aviso.titulo}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {aviso.mensagem}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatRelativeDate(aviso.data)}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
