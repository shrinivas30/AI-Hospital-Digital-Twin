import { Link, useRouterState } from "@tanstack/react-router";
import { Activity, LayoutDashboard, Brain, LineChart, FlaskConical, Network, Sparkles, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/digital-twin", label: "Digital Twin", icon: Brain },
  { to: "/forecasting", label: "Forecasting", icon: LineChart },
  { to: "/simulation", label: "Simulation", icon: FlaskConical },
  { to: "/multi-agent", label: "Multi-Agent", icon: Network },
  { to: "/optimization", label: "Optimization", icon: Sparkles },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 h-screen sticky top-0 border-r border-white/5 bg-black/20 backdrop-blur-xl">
      <div className="flex items-center gap-2.5 px-5 h-16 border-b border-white/5">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[oklch(0.78_0.16_195)] to-[oklch(0.68_0.19_285)] flex items-center justify-center shadow-[0_0_30px_-5px_oklch(0.68_0.19_285/0.6)]">
          <Activity className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold font-display leading-none">HospitalMind</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">AI Platform</p>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {nav.map((item) => {
          const active = pathname === item.to;
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all",
                active
                  ? "bg-gradient-to-r from-white/10 to-transparent text-foreground border border-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              )}
            >
              <Icon className={cn("h-4 w-4", active && "text-primary")} />
              <span>{item.label}</span>
              {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 m-3 rounded-xl border border-white/10 bg-gradient-to-br from-[oklch(0.68_0.19_285)]/10 to-transparent">
        <p className="text-xs font-medium">Autonomous Mode</p>
        <p className="text-[10px] text-muted-foreground mt-1">AI is actively optimizing operations</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.75_0.17_155)] pulse-ring" />
          <span className="text-[10px] uppercase tracking-widest text-[oklch(0.75_0.17_155)]">Active</span>
        </div>
      </div>
    </aside>
  );
}
