"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

import type { Dor } from "@/lib/types";
import { getUsuario } from "@/data/usuarios";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DorStatusBadge } from "@/components/dores/dor-status-badge";
import { ImpactoBadge } from "@/components/dores/impacto-badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const TODAS = "Todas";
const TODOS = "Todos";

export function DoresTable({ dores }: { dores: Dor[] }) {
  const router = useRouter();
  const [busca, setBusca] = React.useState("");
  const [area, setArea] = React.useState<string>(TODAS);
  const [status, setStatus] = React.useState<string>(TODOS);

  const areas = React.useMemo(
    () => [TODAS, ...Array.from(new Set(dores.map((d) => d.area))).sort()],
    [dores]
  );
  const statuses = React.useMemo(
    () => [TODOS, ...Array.from(new Set(dores.map((d) => d.status)))],
    [dores]
  );

  const filtradas = dores.filter((d) => {
    if (area !== TODAS && d.area !== area) return false;
    if (status !== TODOS && d.status !== status) return false;
    if (busca && !d.titulo.toLowerCase().includes(busca.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar dor..."
            className="pl-8"
          />
        </div>
        <Select value={area} onValueChange={setArea}>
          <SelectTrigger className="sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {areas.map((a) => (
              <SelectItem key={a} value={a}>
                {a}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground sm:ml-auto">
          {filtradas.length} de {dores.length} dores
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Dor</TableHead>
              <TableHead>Processo</TableHead>
              <TableHead>Área</TableHead>
              <TableHead>Impacto</TableHead>
              <TableHead>Frequência</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Responsável</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtradas.map((dor) => {
              const responsavel = getUsuario(dor.responsavelId);
              return (
                <TableRow
                  key={dor.id}
                  tabIndex={0}
                  onClick={() => router.push(`/dores/${dor.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") router.push(`/dores/${dor.id}`);
                  }}
                  className={cn("cursor-pointer focus-visible:bg-muted/50 focus-visible:outline-none")}
                >
                  <TableCell className="max-w-[280px] whitespace-normal">
                    <p className="font-medium">{dor.titulo}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Registrada em {formatDate(dor.dataRegistro)}
                    </p>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {dor.processo}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{dor.area}</TableCell>
                  <TableCell>
                    <ImpactoBadge impacto={dor.impacto} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {dor.frequencia}
                  </TableCell>
                  <TableCell>
                    <DorStatusBadge status={dor.status} />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="size-6">
                        <AvatarFallback
                          className={cn("text-[10px] text-white", responsavel?.corAvatar)}
                        >
                          {responsavel?.iniciais}
                        </AvatarFallback>
                      </Avatar>
                      <span className="whitespace-nowrap text-sm">
                        {responsavel?.nome}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
            {filtradas.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
                  Nenhuma dor encontrada com esses filtros.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
