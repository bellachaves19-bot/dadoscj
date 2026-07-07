import type { Metadata } from "next";

import { reunioes } from "@/data/reunioes";
import { ReuniaoListItem } from "@/components/reunioes/reuniao-list-item";

export const metadata: Metadata = {
  title: "Reuniões — CJ INOVA",
};

export default function ReunioesPage() {
  const ordenadas = [...reunioes].sort((a, b) => (a.data < b.data ? 1 : -1));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Reuniões</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Atas, pendências e responsáveis do time de inovação.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {ordenadas.map((reuniao) => (
          <ReuniaoListItem key={reuniao.id} reuniao={reuniao} />
        ))}
      </div>
    </div>
  );
}
