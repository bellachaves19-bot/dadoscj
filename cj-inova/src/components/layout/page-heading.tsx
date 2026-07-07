"use client";

import { usePathname } from "next/navigation";

import { navItems } from "@/lib/nav";

function currentNavItem(pathname: string) {
  const matches = navItems.filter((item) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
  );
  return matches.sort((a, b) => b.href.length - a.href.length)[0] ?? navItems[0];
}

export function PageHeading() {
  const pathname = usePathname();
  const item = currentNavItem(pathname);

  return (
    <div className="min-w-0">
      <h1 className="truncate text-sm font-semibold">{item.label}</h1>
      <p className="hidden truncate text-xs text-muted-foreground sm:block">
        {item.description}
      </p>
    </div>
  );
}
