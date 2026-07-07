import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { dores } from "@/data/dores";
import { getUsuario } from "@/data/usuarios";
import { formatDate } from "@/lib/format";
import { DorStatusBadge } from "@/components/dores/dor-status-badge";
import { ImpactoBadge } from "@/components/dores/impacto-badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function RecentPainsCard() {
  const recentes = [...dores]
    .sort((a, b) => (a.dataRegistro < b.dataRegistro ? 1 : -1))
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Últimas dores cadastradas</CardTitle>
        <CardDescription>
          Antes de qualquer solução, entendemos a dor
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col divide-y">
        {recentes.map((dor) => {
          const responsavel = getUsuario(dor.responsavelId);
          return (
            <Link
              key={dor.id}
              href={`/dores/${dor.id}`}
              className="group flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium group-hover:underline">
                  {dor.titulo}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <ImpactoBadge impacto={dor.impacto} />
                  <DorStatusBadge status={dor.status} />
                  <span className="text-xs text-muted-foreground">
                    {dor.area} · {responsavel?.nome} · {formatDate(dor.dataRegistro)}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}
