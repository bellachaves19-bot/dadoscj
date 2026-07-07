import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", collapsed && "justify-center")}>
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <Sparkles className="size-4" />
      </div>
      {!collapsed && (
        <div className="leading-tight">
          <p className="text-sm font-semibold tracking-tight">CJ INOVA</p>
          <p className="text-[11px] text-muted-foreground">
            Controladoria Jurídica
          </p>
        </div>
      )}
    </div>
  );
}
