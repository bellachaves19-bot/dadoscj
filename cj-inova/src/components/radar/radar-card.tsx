import type { RadarItem } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { radarCategoriaIcons } from "@/lib/radar-meta";
import { RelevanciaBadge, StatusRadarBadge } from "@/components/radar/radar-badges";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function RadarCard({ item }: { item: RadarItem }) {
  const Icon = radarCategoriaIcons[item.categoria];

  return (
    <Card className="gap-3 py-4">
      <CardHeader className="gap-0 px-4">
        <div className="flex items-start gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Icon className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium leading-snug">{item.titulo}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {item.fonte} · {formatDate(item.data)}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 px-4">
        <p className="text-sm text-muted-foreground">{item.resumo}</p>
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="outline" className="font-normal text-muted-foreground">
            {item.categoria}
          </Badge>
          <RelevanciaBadge relevancia={item.relevancia} />
          <StatusRadarBadge status={item.status} />
        </div>
      </CardContent>
    </Card>
  );
}
