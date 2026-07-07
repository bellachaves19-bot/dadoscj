"use client";

import { useTheme } from "next-themes";
import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { dores } from "@/data/dores";
import { dorStatusColors } from "@/lib/status-colors";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const pipelineOrder = [
  "Nova",
  "Em análise",
  "Validada",
  "Em projeto",
  "Resolvida",
] as const;

const chartData = pipelineOrder.map((status) => ({
  status,
  quantidade: dores.filter((d) => d.status === status).length,
}));

export function DoresStatusChart() {
  const { resolvedTheme } = useTheme();
  const mode = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Dores por etapa</CardTitle>
        <CardDescription>
          Onde as dores registradas estão no funil de inovação
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 24, bottom: 0, left: 0 }}
              barCategoryGap={10}
            >
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="status"
                axisLine={false}
                tickLine={false}
                width={90}
                tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
              />
              <Tooltip
                cursor={{ fill: "var(--muted)" }}
                contentStyle={{
                  background: "var(--popover)",
                  color: "var(--popover-foreground)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  fontSize: 12,
                }}
                formatter={(value) => [`${value} dores`, ""]}
                labelFormatter={(label) => label}
              />
              <Bar dataKey="quantidade" radius={[0, 4, 4, 0]} maxBarSize={22}>
                <LabelList
                  dataKey="quantidade"
                  position="right"
                  style={{ fill: "var(--foreground)", fontSize: 12 }}
                />
                {chartData.map((entry) => (
                  <Cell
                    key={entry.status}
                    fill={dorStatusColors[entry.status][mode]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
