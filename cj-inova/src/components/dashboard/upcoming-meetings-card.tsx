import Link from "next/link";
import { Clock, MapPin } from "lucide-react";

import { reunioes } from "@/data/reunioes";
import { formatDate } from "@/lib/format";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function UpcomingMeetingsCard() {
  const hoje = new Date().toISOString().slice(0, 10);
  const proximas = reunioes
    .filter((r) => r.data >= hoje)
    .sort((a, b) => (a.data > b.data ? 1 : -1))
    .slice(0, 4);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Próximas reuniões</CardTitle>
        <CardDescription>Onde colaborar com o time</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col divide-y">
        {proximas.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Nenhuma reunião agendada no momento.
          </p>
        )}
        {proximas.map((reuniao) => (
          <Link
            key={reuniao.id}
            href={`/reunioes/${reuniao.id}`}
            className="group flex flex-col gap-1 py-3 first:pt-0 last:pb-0"
          >
            <p className="text-sm font-medium group-hover:underline">
              {reuniao.titulo}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span>{formatDate(reuniao.data, "dd 'de' MMMM")}</span>
              <span className="flex items-center gap-1">
                <Clock className="size-3" />
                {reuniao.horario}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="size-3" />
                {reuniao.local}
              </span>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
