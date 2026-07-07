import Link from "next/link";
import { Star, Rocket } from "lucide-react";

import type { Ferramenta } from "@/lib/types";
import { getUsuario } from "@/data/usuarios";
import { getProjeto } from "@/data/projetos";
import { formatDate } from "@/lib/format";
import { categoriaIcons } from "@/lib/ferramentas-meta";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

export function FerramentaCard({ ferramenta }: { ferramenta: Ferramenta }) {
  const autor = getUsuario(ferramenta.autorId);
  const projeto = ferramenta.projetoOrigemId
    ? getProjeto(ferramenta.projetoOrigemId)
    : undefined;
  const Icon = categoriaIcons[ferramenta.categoria];

  return (
    <Card className="gap-3 py-4">
      <CardHeader className="gap-0 px-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Icon className="size-4" />
            </div>
            <p className="text-sm font-medium leading-snug">{ferramenta.nome}</p>
          </div>
          {ferramenta.favorito && (
            <Star className="size-4 shrink-0 fill-warning text-warning" />
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 px-4">
        <p className="text-sm text-muted-foreground">{ferramenta.descricao}</p>

        <div className="flex flex-wrap gap-1.5">
          {ferramenta.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="font-normal text-muted-foreground">
              {tag}
            </Badge>
          ))}
        </div>

        {projeto && (
          <Link
            href="/projetos"
            className="flex items-center gap-1.5 rounded-md bg-accent/60 px-2 py-1.5 text-xs text-accent-foreground hover:bg-accent"
          >
            <Rocket className="size-3 shrink-0" />
            <span className="truncate">Criada no projeto: {projeto.nome}</span>
          </Link>
        )}

        <div className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Avatar className="size-5">
              <AvatarFallback className={cn("text-[9px] text-white", autor?.corAvatar)}>
                {autor?.iniciais}
              </AvatarFallback>
            </Avatar>
            <span>{autor?.nome}</span>
          </div>
          <span>{ferramenta.usos} usos · {formatDate(ferramenta.atualizadoEm)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
