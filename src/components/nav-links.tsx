"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookIcon, ListIcon, PenIcon, RewindIcon } from "./icons";

const ITEMS = [
  { href: "/", label: "Hoy", icon: PenIcon, match: (p: string) => p === "/" },
  { href: "/diario", label: "Diario", icon: ListIcon, match: (p: string) => p.startsWith("/diario") },
  {
    href: "/biblioteca",
    label: "Biblioteca",
    icon: BookIcon,
    match: (p: string) => p.startsWith("/biblioteca") || p.startsWith("/libro"),
  },
  { href: "/repaso", label: "Repaso", icon: RewindIcon, match: (p: string) => p.startsWith("/repaso") },
];

export function RailNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Secciones" className="flex flex-col gap-1">
      {ITEMS.map(({ href, label, icon: IconCmp, match }) => {
        const active = match(pathname);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center gap-3 rounded-[6px] px-3 text-[0.95rem] font-semibold transition-colors duration-150 ${
              active ? "bg-white text-rail" : "text-rail-soft hover:bg-rail-line hover:text-white"
            }`}
          >
            <IconCmp />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Secciones"
      className="on-rail fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-rail-line bg-rail pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {ITEMS.map(({ href, label, icon: IconCmp, match }) => {
        const active = match(pathname);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold ${
              active ? "text-white" : "text-rail-soft"
            }`}
          >
            <span
              className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150 ${
                active ? "bg-action" : ""
              }`}
            >
              <IconCmp width={20} height={20} />
            </span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
