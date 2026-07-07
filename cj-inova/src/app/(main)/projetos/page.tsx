import type { Metadata } from "next";

import { projetos } from "@/data/projetos";
import { KanbanBoard } from "@/components/projetos/kanban-board";

export const metadata: Metadata = {
  title: "Projetos — CJ INOVA",
};

export default function ProjetosPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Projetos</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Todo projeto nasce obrigatoriamente de uma dor validada.
        </p>
      </div>

      <KanbanBoard projetos={projetos} />
    </div>
  );
}
