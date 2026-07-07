import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Quote, Rocket, Sparkles } from "lucide-react";

import { getDor } from "@/data/dores";
import { getProjeto } from "@/data/projetos";
import { getUsuario } from "@/data/usuarios";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DorStatusBadge } from "@/components/dores/dor-status-badge";
import { ImpactoBadge } from "@/components/dores/impacto-badge";
import { ProjetoStatusBadge } from "@/components/projetos/projeto-status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function DorDetailPage(props: PageProps<"/dores/[id]">) {
  const { id } = await props.params;
  const dor = getDor(id);
  if (!dor) notFound();

  const responsavel = getUsuario(dor.responsavelId);
  const projeto = dor.projetoId ? getProjeto(dor.projetoId) : undefined;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/dores"
        className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Voltar para o Banco de Dores
      </Link>

      <div>
        <div className="flex flex-wrap items-center gap-2">
          <DorStatusBadge status={dor.status} />
          <ImpactoBadge impacto={dor.impacto} />
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          {dor.titulo}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {dor.area} · {dor.processo}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Descrição da dor</CardTitle>
              <CardDescription>
                Entendimento antes da solução
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-foreground/90">
                {dor.descricao}
              </p>
            </CardContent>
          </Card>

          {dor.evidencias.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Evidências</CardTitle>
                <CardDescription>
                  O que valida que essa dor é real
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {dor.evidencias.map((evidencia, i) => (
                  <div
                    key={i}
                    className="flex gap-2.5 rounded-lg bg-muted/60 p-3 text-sm"
                  >
                    <Quote className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <p className="text-foreground/90">{evidencia}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Informações</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <InfoRow label="Responsável">
                <div className="flex items-center gap-2">
                  <Avatar className="size-6">
                    <AvatarFallback
                      className={cn("text-[10px] text-white", responsavel?.corAvatar)}
                    >
                      {responsavel?.iniciais}
                    </AvatarFallback>
                  </Avatar>
                  <span>{responsavel?.nome}</span>
                </div>
              </InfoRow>
              <InfoRow label="Origem">{dor.origem}</InfoRow>
              <InfoRow label="Frequência">{dor.frequencia}</InfoRow>
              <InfoRow label="Data de registro">
                {formatDate(dor.dataRegistro)}
              </InfoRow>
            </CardContent>
          </Card>

          {projeto ? (
            <Card className="border-primary/30 bg-accent/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Rocket className="size-4 text-primary" />
                  Projeto originado
                </CardTitle>
                <CardDescription>
                  Esta dor já gerou um projeto de inovação
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href="/projetos"
                    className="text-sm font-medium hover:underline"
                  >
                    {projeto.nome}
                  </Link>
                  <ProjetoStatusBadge status={projeto.status} />
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={projeto.progresso} className="h-1.5" />
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {projeto.progresso}%
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Próximo passo: {projeto.proximoPasso}
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-dashed">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Sparkles className="size-4 text-muted-foreground" />
                  Ainda sem projeto
                </CardTitle>
                <CardDescription>
                  Essa dor está em entendimento. Quando validada, pode virar um
                  projeto de inovação.
                </CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{children}</span>
    </div>
  );
}
