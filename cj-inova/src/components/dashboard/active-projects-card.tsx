import Link from "next/link";

import { projetos } from "@/data/projetos";
import { getUsuario } from "@/data/usuarios";
import { ProjetoStatusBadge } from "@/components/projetos/projeto-status-badge";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ActiveProjectsCard() {
  const ativos = projetos
    .filter((p) => p.status === "Em Andamento" || p.status === "Em Teste")
    .slice(0, 4);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Projetos ativos</CardTitle>
        <CardDescription>Soluções nascidas de dores validadas</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col divide-y">
        {ativos.map((projeto) => {
          const responsavel = getUsuario(projeto.responsavelId);
          return (
            <Link
              key={projeto.id}
              href="/projetos"
              className="group flex flex-col gap-2 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium group-hover:underline">
                  {projeto.nome}
                </p>
                <ProjetoStatusBadge status={projeto.status} className="shrink-0" />
              </div>
              <p className="text-xs text-muted-foreground">
                {responsavel?.nome} · Próximo passo: {projeto.proximoPasso}
              </p>
              <div className="flex items-center gap-2">
                <Progress value={projeto.progresso} className="h-1.5" />
                <span className="text-xs tabular-nums text-muted-foreground">
                  {projeto.progresso}%
                </span>
              </div>
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}
