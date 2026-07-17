import { useEffect, useState } from "react";
import { Bell, Search } from "lucide-react";

export function Topbar() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const date = now ? now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }) : "\u00A0";
  const time = now ? now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "\u00A0";

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-white/5 bg-black/20 backdrop-blur-xl">
      <div className="h-full px-4 lg:px-6 flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{date}</span>
          <span className="text-foreground/60">·</span>
          <span className="font-mono text-foreground">{time}</span>
        </div>

        <div className="flex-1 max-w-md ml-4 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search patients, wards, staff…"
              className="w-full h-9 pl-9 pr-3 rounded-xl bg-white/5 border border-white/10 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/40 focus:bg-white/[0.07] transition"
            />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-[oklch(0.75_0.17_155)]/30 bg-[oklch(0.75_0.17_155)]/10">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.75_0.17_155)] pulse-ring" />
            <span className="text-[10px] uppercase tracking-widest text-[oklch(0.8_0.17_155)] font-medium">Live</span>
          </div>
          <button className="relative h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center transition">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[oklch(0.68_0.22_25)]" />
          </button>
          <div className="flex items-center gap-2.5 pl-3 border-l border-white/10">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[oklch(0.68_0.19_285)] to-[oklch(0.78_0.16_195)] flex items-center justify-center text-sm font-semibold">
              DR
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-medium leading-none">Dr. Reyes</p>
              <p className="text-[10px] text-muted-foreground mt-1">Chief of Operations</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
