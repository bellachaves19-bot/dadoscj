"use client";

import { Menu } from "lucide-react";

import { useAppShell } from "@/components/layout/app-shell-context";
import { PageHeading } from "@/components/layout/page-heading";
import { NotificationsMenu } from "@/components/layout/notifications-menu";
import { RegistrarDorDialog } from "@/components/dores/registrar-dor-dialog";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function Topbar() {
  const { setMobileNavOpen } = useAppShell();

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-sm supports-backdrop-filter:bg-background/60 sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setMobileNavOpen(true)}
        aria-label="Abrir menu"
      >
        <Menu className="size-4" />
      </Button>

      <PageHeading />

      <div className="ml-auto flex items-center gap-1.5">
        <RegistrarDorDialog />
        <NotificationsMenu />
        <ThemeToggle />
      </div>
    </header>
  );
}
