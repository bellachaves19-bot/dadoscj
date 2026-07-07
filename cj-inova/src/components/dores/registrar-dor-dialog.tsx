"use client";

import * as React from "react";
import { Lightbulb, Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const areas = [
  "Contencioso Cível",
  "Trabalhista",
  "Tributário",
  "Societário",
  "Controladoria Jurídica",
];

export function RegistrarDorDialog() {
  const [open, setOpen] = React.useState(false);
  const [titulo, setTitulo] = React.useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOpen(false);
    toast.success("Dor registrada com sucesso", {
      description:
        "Ela entra na fila de entendimento do time de inovação. (demonstração — dado não persistido)",
      icon: <Lightbulb className="size-4" />,
    });
    setTitulo("");
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-1.5">
          <Plus className="size-4" />
          <span className="hidden sm:inline">Registrar Dor</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Registrar nova dor</DialogTitle>
            <DialogDescription>
              Nos apaixonamos pela dor, não pela solução. Descreva o problema
              real antes de pensar em como resolvê-lo.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-1.5">
              <Label htmlFor="dor-titulo">Qual é a dor?</Label>
              <Input
                id="dor-titulo"
                placeholder="Ex: Triagem manual de citações consome horas do time"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="dor-descricao">Descreva o contexto</Label>
              <Textarea
                id="dor-descricao"
                placeholder="O que acontece, com que frequência, e quem é impactado?"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-1.5">
                <Label>Área</Label>
                <Select defaultValue={areas[0]}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {areas.map((area) => (
                      <SelectItem key={area} value={area}>
                        {area}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="dor-origem">Origem</Label>
                <Input id="dor-origem" placeholder="Ex: Reunião de equipe" />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Registrar dor</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
