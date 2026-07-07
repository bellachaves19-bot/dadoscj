import Link from "next/link";
import { Lightbulb } from "lucide-react";

import type { Projeto } from "@/lib/types";
import { getDor } from "@/data/dores";
import { getUsuario } from "@/data/usuarios";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";

export function ProjetoCard({ projeto }: { projeto: Projeto }) {
  const responsavel = getUsuario(projeto.responsavelId);
  const dor = getDor(projeto.dorId);

  return (
    <Card className="gap-4 py-4 transition-shadow hover:shadow-md">
      <CardContent className="flex flex-col gap-3">
        <p className="text-sm font-medium leading-snug">{projeto.nome}</p>

        {dor && (
          <Link
            href={`/dores/${dor.id}`}
            className="flex items-start gap-1.5 rounded-md bg-accent/60 px-2 py-1.5 text-xs text-accent-foreground hover:bg-accent"
          >
            <Lightbulb className="mt-0.5 size-3 shrink-0" />
            <span className="line-clamp-2">Nasceu de: {dor.titulo}</span>
          </Link>
        )}

        <p className="text-xs text-muted-foreground">
          Próximo passo: {projeto.proximoPasso}
        </p>

        <div className="flex items-center gap-2">
          <Progress value={projeto.progresso} className="h-1.5" />
          <span className="text-xs tabular-nums text-muted-foreground">
            {projeto.progresso}%
          </span>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Avatar className="size-6">
            <AvatarFallback
              className={cn("text-[10px] text-white", responsavel?.corAvatar)}
            >
              {responsavel?.iniciais}
            </AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">
            {responsavel?.nome}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
