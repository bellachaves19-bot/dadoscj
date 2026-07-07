import type { Metadata } from "next";

import { radarItens } from "@/data/radar";
import { RadarFeed } from "@/components/radar/radar-feed";

export const metadata: Metadata = {
  title: "Radar de Inovação — CJ INOVA",
};

export default function RadarPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Radar de Inovação
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          O que está acontecendo fora do escritório e pode virar oportunidade dentro dele.
        </p>
      </div>

      <RadarFeed itens={radarItens} />
    </div>
  );
}
