"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  BrainCircuit,
  LayoutDashboard,
  ListChecks,
  Menu,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/predictions", label: "Predictions", icon: ListChecks },
  { href: "/intelligence", label: "Intelligence Center", icon: BrainCircuit },
];

function BrandMark() {
  return (
    <div className="flex items-center gap-2 px-2">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400 ring-1 ring-cyan-500/30">
        <Activity className="size-5" />
      </span>
      <div className="leading-tight">
        <p className="text-base font-semibold text-white">GamePulse AI</p>
        <p className="text-[11px] text-slate-400">Retention Intelligence</p>
      </div>
    </div>
  );
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex flex-1 flex-col gap-1 px-2">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/20"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-100"
            )}
          >
            <Icon
              className={cn(
                "size-4.5 shrink-0",
                isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-slate-300"
              )}
            />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile: collapsed behind a hamburger trigger so nothing forces horizontal scroll. */}
      <div className="fixed top-4 left-4 z-40 lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              aria-label="Open navigation menu"
              className="bg-slate-900/90 text-slate-200 ring-1 ring-white/10 backdrop-blur-md hover:bg-slate-800"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 border-slate-800 bg-slate-950 p-0">
            <SheetHeader className="border-b border-slate-800 p-4">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <BrandMark />
            </SheetHeader>
            <div className="flex flex-1 flex-col py-4">
              <NavLinks pathname={pathname} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop: persistent sidebar. */}
      <aside className="hidden min-h-screen w-64 shrink-0 flex-col gap-6 border-r border-slate-800 bg-slate-950 p-4 lg:flex">
        <div className="pt-2">
          <BrandMark />
        </div>
        <NavLinks pathname={pathname} />
        <div className="px-2 pb-2 text-[11px] text-slate-500">GamePulse AI · v1.0</div>
      </aside>
    </>
  );
}
