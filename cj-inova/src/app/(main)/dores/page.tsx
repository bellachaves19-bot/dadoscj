import type { Metadata } from "next";

import { dores } from "@/data/dores";
import { DoresTable } from "@/components/dores/dores-table";
import { RegistrarDorDialog } from "@/components/dores/registrar-dor-dialog";

export const metadata: Metadata = {
  title: "Banco de Dores — CJ INOVA",
};

export default function DoresPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Banco de Dores
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Nos apaixonamos pela dor, não pela solução. Toda inovação começa aqui.
          </p>
        </div>
        <div className="hidden sm:block">
          <RegistrarDorDialog />
        </div>
      </div>

      <DoresTable dores={dores} />
    </div>
  );
}
