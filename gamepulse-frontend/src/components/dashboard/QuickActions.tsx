import Link from "next/link";
import { ArrowRight, BarChart3, BrainCircuit, ListChecks } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

interface QuickAction {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const ACTIONS: QuickAction[] = [
  {
    href: "/intelligence",
    title: "Go to Intelligence Center",
    description: "Run a live churn prediction on a single player's telemetry.",
    icon: BrainCircuit,
  },
  {
    href: "/predictions",
    title: "Go to Predictions",
    description: "Browse the full history of past prediction runs.",
    icon: ListChecks,
  },
  {
    href: "/analytics",
    title: "Go to Analytics",
    description: "Dig deeper into segment, churn, and priority trends.",
    icon: BarChart3,
  },
];

export default function QuickActions() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {ACTIONS.map(({ href, title, description, icon: Icon }) => (
        <Link key={href} href={href} className="group block">
          <Card className="h-full bg-card/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-card/80 hover:shadow-lg hover:shadow-black/20 hover:ring-primary/30">
            <CardContent className="flex h-full flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Icon className="size-4.5" />
                </span>
                <ArrowRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
