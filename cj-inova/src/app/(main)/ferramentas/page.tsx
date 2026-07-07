import type { Metadata } from "next";

import { ferramentas } from "@/data/ferramentas";
import { categoriaOrder } from "@/lib/ferramentas-meta";
import { FerramentaCard } from "@/components/ferramentas/ferramenta-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata: Metadata = {
  title: "Ferramentas — CJ INOVA",
};

export default function FerramentasPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Ferramentas</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          O que o time constrói ou adapta para resolver dores validadas.
        </p>
      </div>

      <Tabs defaultValue={categoriaOrder[0]}>
        <TabsList>
          {categoriaOrder.map((categoria) => (
            <TabsTrigger key={categoria} value={categoria}>
              {categoria}
            </TabsTrigger>
          ))}
        </TabsList>

        {categoriaOrder.map((categoria) => {
          const itens = ferramentas.filter((f) => f.categoria === categoria);
          return (
            <TabsContent key={categoria} value={categoria} className="mt-4">
              {itens.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted-foreground">
                  Nenhuma ferramenta cadastrada nesta categoria ainda.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {itens.map((ferramenta) => (
                    <FerramentaCard key={ferramenta.id} ferramenta={ferramenta} />
                  ))}
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
