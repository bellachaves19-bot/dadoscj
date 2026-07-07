import { Lightbulb, Rocket, Wrench, BookOpen } from "lucide-react";

import { dores } from "@/data/dores";
import { projetos } from "@/data/projetos";
import { ferramentas } from "@/data/ferramentas";
import { aprendizados } from "@/data/aprendizados";

import { StatCard } from "@/components/dashboard/stat-card";
import { MethodologyFlow } from "@/components/dashboard/methodology-flow";
import { AnnouncementsCard } from "@/components/dashboard/announcements-card";
import { RecentPainsCard } from "@/components/dashboard/recent-pains-card";
import { UpcomingMeetingsCard } from "@/components/dashboard/upcoming-meetings-card";
import { ActiveProjectsCard } from "@/components/dashboard/active-projects-card";
import { DoresStatusChart } from "@/components/dashboard/dores-status-chart";

export default function DashboardPage() {
  const doresAtivas = dores.filter(
    (d) => d.status !== "Resolvida" && d.status !== "Descartada"
  ).length;
  const projetosAtivos = projetos.filter(
    (p) => p.status === "Em Andamento" || p.status === "Em Teste"
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Bem-vinda de volta, Beatriz
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Transformando dores em inovação.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Dores ativas"
          value={doresAtivas}
          icon={Lightbulb}
          hint={`${dores.length} registradas no total`}
        />
        <StatCard
          label="Projetos em andamento"
          value={projetosAtivos}
          icon={Rocket}
          hint={`${projetos.length} projetos no total`}
        />
        <StatCard
          label="Ferramentas catalogadas"
          value={ferramentas.length}
          icon={Wrench}
          hint="GPTs, prompts, agentes e mais"
        />
        <StatCard
          label="Aprendizados registrados"
          value={aprendizados.length}
          icon={BookOpen}
          hint="Conhecimento gerado pelo time"
        />
      </div>

      <MethodologyFlow />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <AnnouncementsCard />
          <RecentPainsCard />
        </div>
        <div className="flex flex-col gap-6">
          <UpcomingMeetingsCard />
          <ActiveProjectsCard />
          <DoresStatusChart />
        </div>
      </div>
    </div>
  );
}
