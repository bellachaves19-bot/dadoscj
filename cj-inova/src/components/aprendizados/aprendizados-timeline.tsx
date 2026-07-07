"use client";

import { motion } from "framer-motion";
import { Lightbulb, Rocket } from "lucide-react";
import Link from "next/link";

import type { Aprendizado } from "@/lib/types";
import { getUsuario } from "@/data/usuarios";
import { getProjeto } from "@/data/projetos";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function AprendizadosTimeline({ itens }: { itens: Aprendizado[] }) {
  const ordenados = [...itens].sort((a, b) => (a.data < b.data ? 1 : -1));

  return (
    <div className="relative flex flex-col gap-8 pl-8">
      <div className="absolute top-2 bottom-2 left-[9px] w-px bg-border" />
      {ordenados.map((item, index) => {
        const autor = getUsuario(item.autorId);
        const projeto = item.projetoRelacionadoId
          ? getProjeto(item.projetoRelacionadoId)
          : undefined;

        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="relative"
          >
            <div className="absolute top-1.5 -left-8 flex size-[19px] items-center justify-center rounded-full border-2 border-background bg-primary">
              <Lightbulb className="size-2.5 text-primary-foreground" />
            </div>

            <div className="rounded-xl border bg-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="outline" className="font-normal text-muted-foreground">
                  {formatDate(item.data, "dd MMM yyyy")}
                </Badge>
                <span className="text-xs text-muted-foreground">{item.origem}</span>
              </div>

              <p className="mt-3 text-sm font-medium leading-relaxed">
                {item.resumo}
              </p>

              <div className="mt-3 rounded-lg bg-accent/50 p-3">
                <p className="text-xs font-medium text-accent-foreground">
                  Aplicação prática
                </p>
                <p className="mt-1 text-sm text-foreground/90">
                  {item.aplicacaoPratica}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="font-normal text-muted-foreground">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {projeto && (
                    <Link
                      href="/projetos"
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                    >
                      <Rocket className="size-3" />
                      {projeto.nome}
                    </Link>
                  )}
                  <Avatar className="size-5">
                    <AvatarFallback className={cn("text-[9px] text-white", autor?.corAvatar)}>
                      {autor?.iniciais}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
