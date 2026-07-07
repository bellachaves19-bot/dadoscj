import type { Metadata } from "next";

import { aprendizados } from "@/data/aprendizados";
import { AprendizadosTimeline } from "@/components/aprendizados/aprendizados-timeline";

export const metadata: Metadata = {
  title: "Aprendizados — CJ INOVA",
};

export default function AprendizadosPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Aprendizados</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          O conhecimento que o time gera ao transformar dores em inovação.
        </p>
      </div>

      <div className="max-w-3xl">
        <AprendizadosTimeline itens={aprendizados} />
      </div>
    </div>
  );
}
