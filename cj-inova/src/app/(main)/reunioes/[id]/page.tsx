import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ListChecks, MapPin, Rocket } from "lucide-react";

import { getReuniao } from "@/data/reunioes";
import { getUsuario } from "@/data/usuarios";
import { getProjeto } from "@/data/projetos";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PendenciaStatusBadge } from "@/components/reunioes/pendencia-status-badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function ReuniaoDetailPage(
  props: PageProps<"/reunioes/[id]">
) {
  const { id } = await props.params;
  const reuniao = getReuniao(id);
  if (!reuniao) notFound();

  const projeto = reuniao.projetoRelacionadoId
    ? getProjeto(reuniao.projetoRelacionadoId)
    : undefined;
  const futura = reuniao.data >= new Date().toISOString().slice(0, 10);

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/reunioes"
        className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Voltar para Reuniões
      </Link>

      <div>
        <Badge
          variant="outline"
          className={cn(
            "font-normal",
            futura ? "text-primary border-primary/30" : "text-muted-foreground"
          )}
        >
          {futura ? "Agendada" : "Realizada"}
        </Badge>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          {reuniao.titulo}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>{formatDate(reuniao.data, "dd 'de' MMMM 'de' yyyy")}</span>
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {reuniao.horario}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="size-3.5" />
            {reuniao.local}
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {reuniao.participanteIds.map((id) => {
            const u = getUsuario(id);
            return (
              <div
                key={id}
                className="flex items-center gap-1.5 rounded-full border py-0.5 pr-3 pl-0.5 text-xs"
              >
                <Avatar className="size-5">
                  <AvatarFallback className={cn("text-[9px] text-white", u?.corAvatar)}>
                    {u?.iniciais}
                  </AvatarFallback>
                </Avatar>
                {u?.nome}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pauta</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2">
                {reuniao.pauta.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-muted-foreground">{i + 1}.</span>
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ata</CardTitle>
              <CardDescription>
                {reuniao.ata
                  ? "Registro do que foi discutido e decidido"
                  : "Esta reunião ainda não aconteceu"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {reuniao.ata ? (
                <p className="text-sm leading-relaxed text-foreground/90">
                  {reuniao.ata}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  A ata será registrada após a realização da reunião.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ListChecks className="size-4 text-muted-foreground" />
                Pendências
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {reuniao.pendencias.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Nenhuma pendência registrada.
                </p>
              )}
              {reuniao.pendencias.map((pendencia) => {
                const responsavel = getUsuario(pendencia.responsavelId);
                return (
                  <div key={pendencia.id} className="rounded-lg border p-3">
                    <p className="text-sm font-medium leading-snug">
                      {pendencia.descricao}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Avatar className="size-5">
                          <AvatarFallback
                            className={cn("text-[9px] text-white", responsavel?.corAvatar)}
                          >
                            {responsavel?.iniciais}
                          </AvatarFallback>
                        </Avatar>
                        {responsavel?.nome} · {formatDate(pendencia.prazo)}
                      </div>
                      <PendenciaStatusBadge status={pendencia.status} />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {projeto && (
            <Card className="border-primary/30 bg-accent/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Rocket className="size-4 text-primary" />
                  Projeto relacionado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Link href="/projetos" className="text-sm font-medium hover:underline">
                  {projeto.nome}
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
