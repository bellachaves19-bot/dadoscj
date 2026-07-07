"use client";

import { Bell } from "lucide-react";

import { avisos } from "@/data/avisos";
import { formatRelativeDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const tipoStyles: Record<string, string> = {
  info: "bg-blue-500",
  urgente: "bg-destructive",
  conquista: "bg-success",
};

export function NotificationsMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="size-4" />
          {avisos.length > 0 && (
            <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-primary" />
          )}
          <span className="sr-only">Avisos</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>Avisos recentes</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="flex flex-col gap-1">
          {avisos.map((aviso) => (
            <div
              key={aviso.id}
              className="flex gap-2.5 rounded-md px-2 py-2 text-sm hover:bg-accent"
            >
              <span
                className={cn(
                  "mt-1.5 size-1.5 shrink-0 rounded-full",
                  tipoStyles[aviso.tipo]
                )}
              />
              <div className="min-w-0">
                <p className="font-medium leading-snug">{aviso.titulo}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                  {aviso.mensagem}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {formatRelativeDate(aviso.data)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
