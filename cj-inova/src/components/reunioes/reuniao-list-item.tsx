import Link from "next/link";
import { Clock, MapPin, ArrowUpRight } from "lucide-react";

import type { Reuniao } from "@/lib/types";
import { getUsuario } from "@/data/usuarios";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function ReuniaoListItem({ reuniao }: { reuniao: Reuniao }) {
  const pendenciasAbertas = reuniao.pendencias.filter(
    (p) => p.status !== "Concluída"
  ).length;
  const futura = reuniao.data >= new Date().toISOString().slice(0, 10);

  return (
    <Link href={`/reunioes/${reuniao.id}`}>
      <Card className="group py-4 transition-shadow hover:shadow-md">
        <CardContent className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium group-hover:underline">{reuniao.titulo}</p>
              <Badge
                variant="outline"
                className={cn(
                  "font-normal",
                  futura
                    ? "text-primary border-primary/30"
                    : "text-muted-foreground"
                )}
              >
                {futura ? "Agendada" : "Realizada"}
              </Badge>
              {pendenciasAbertas > 0 && (
                <Badge className="border-transparent bg-amber-700/10 font-medium text-amber-700 dark:bg-amber-600/15 dark:text-amber-600">
                  {pendenciasAbertas} pendência{pendenciasAbertas > 1 ? "s" : ""}
                </Badge>
              )}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span>{formatDate(reuniao.data, "dd 'de' MMMM 'de' yyyy")}</span>
              <span className="flex items-center gap-1">
                <Clock className="size-3" />
                {reuniao.horario}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="size-3" />
                {reuniao.local}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="flex -space-x-2">
              {reuniao.participanteIds.slice(0, 4).map((id) => {
                const u = getUsuario(id);
                return (
                  <Avatar key={id} className="size-7 border-2 border-background">
                    <AvatarFallback className={cn("text-[10px] text-white", u?.corAvatar)}>
                      {u?.iniciais}
                    </AvatarFallback>
                  </Avatar>
                );
              })}
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
