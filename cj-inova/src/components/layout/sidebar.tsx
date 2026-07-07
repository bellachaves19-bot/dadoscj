"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { cn } from "@/lib/utils";
import { usuarios } from "@/data/usuarios";
import { useAppShell } from "@/components/layout/app-shell-context";
import { Logo } from "@/components/layout/logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Sidebar() {
  const { collapsed, toggleCollapsed } = useAppShell();
  const currentUser = usuarios[0];

  return (
    <aside
      className={cn(
        "hidden shrink-0 border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-in-out md:flex md:flex-col",
        collapsed ? "md:w-[76px]" : "md:w-64"
      )}
    >
      <div
        className={cn(
          "flex h-14 items-center gap-2 px-4",
          collapsed && "justify-center px-0"
        )}
      >
        <Logo collapsed={collapsed} />
      </div>

      <Separator className="bg-sidebar-border" />

      <div className="flex-1 overflow-y-auto py-4">
        <SidebarNav collapsed={collapsed} />
      </div>

      <Separator className="bg-sidebar-border" />

      <div className={cn("flex items-center gap-2 p-3", collapsed && "justify-center")}>
        <Avatar className="size-8">
          <AvatarFallback className={cn("text-white", currentUser.corAvatar)}>
            {currentUser.iniciais}
          </AvatarFallback>
        </Avatar>
        {!collapsed && (
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-medium">{currentUser.nome}</p>
            <p className="truncate text-xs text-muted-foreground">
              {currentUser.cargo}
            </p>
          </div>
        )}
      </div>

      <div className={cn("px-3 pb-3", collapsed && "flex justify-center px-0")}>
        <Button
          variant="ghost"
          size="icon"
          className="text-sidebar-foreground/60 hover:text-sidebar-foreground"
          onClick={toggleCollapsed}
          aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
        >
          {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
        </Button>
      </div>
    </aside>
  );
}
