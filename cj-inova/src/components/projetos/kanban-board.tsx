"use client";

import { motion } from "framer-motion";

import type { Projeto, StatusProjeto } from "@/lib/types";
import { ProjetoCard } from "@/components/projetos/projeto-card";

const colunas: StatusProjeto[] = [
  "Ideação",
  "Em Andamento",
  "Em Teste",
  "Concluído",
  "Pausado",
];

export function KanbanBoard({ projetos }: { projetos: Projeto[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {colunas.map((status, colIndex) => {
        const items = projetos.filter((p) => p.status === status);
        return (
          <div key={status} className="w-72 shrink-0">
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="text-sm font-medium">{status}</h2>
              <span className="text-xs text-muted-foreground">
                {items.length}
              </span>
            </div>
            <div className="flex flex-col gap-3 rounded-xl bg-muted/40 p-2">
              {items.map((projeto, index) => (
                <motion.div
                  key={projeto.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: colIndex * 0.05 + index * 0.04,
                  }}
                >
                  <ProjetoCard projeto={projeto} />
                </motion.div>
              ))}
              {items.length === 0 && (
                <p className="px-2 py-6 text-center text-xs text-muted-foreground">
                  Nenhum projeto nesta etapa
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
