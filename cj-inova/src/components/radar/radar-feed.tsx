"use client";

import * as React from "react";

import type { RadarItem } from "@/lib/types";
import { radarCategoriaOrder } from "@/lib/radar-meta";
import { RadarCard } from "@/components/radar/radar-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TODAS = "Todas";
const TODAS_RELEVANCIAS = "Todas as relevâncias";

export function RadarFeed({ itens }: { itens: RadarItem[] }) {
  const [categoria, setCategoria] = React.useState<string>(TODAS);
  const [relevancia, setRelevancia] = React.useState<string>(TODAS_RELEVANCIAS);

  const filtrados = itens
    .filter((i) => categoria === TODAS || i.categoria === categoria)
    .filter((i) => relevancia === TODAS_RELEVANCIAS || i.relevancia === relevancia)
    .sort((a, b) => (a.data < b.data ? 1 : -1));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Select value={categoria} onValueChange={setCategoria}>
          <SelectTrigger className="sm:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={TODAS}>{TODAS} as categorias</SelectItem>
            {radarCategoriaOrder.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={relevancia} onValueChange={setRelevancia}>
          <SelectTrigger className="sm:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={TODAS_RELEVANCIAS}>{TODAS_RELEVANCIAS}</SelectItem>
            <SelectItem value="Alta">Alta</SelectItem>
            <SelectItem value="Média">Média</SelectItem>
            <SelectItem value="Baixa">Baixa</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground sm:ml-auto">
          {filtrados.length} de {itens.length} novidades
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtrados.map((item) => (
          <RadarCard key={item.id} item={item} />
        ))}
        {filtrados.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-muted-foreground">
            Nenhuma novidade encontrada com esses filtros.
          </p>
        )}
      </div>
    </div>
  );
}
