import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { digitalTwinZones } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, { dot: string; label: string; bar: string }> = {
  critical: { dot: "bg-[oklch(0.68_0.22_25)]", label: "text-[oklch(0.68_0.22_25)]", bar: "bg-gradient-to-r from-[oklch(0.68_0.22_25)] to-[oklch(0.82_0.16_60)]" },
  warning: { dot: "bg-[oklch(0.82_0.16_82)]", label: "text-[oklch(0.82_0.16_82)]", bar: "bg-gradient-to-r from-[oklch(0.82_0.16_82)] to-[oklch(0.75_0.17_155)]" },
  healthy: { dot: "bg-[oklch(0.75_0.17_155)]", label: "text-[oklch(0.75_0.17_155)]", bar: "bg-gradient-to-r from-[oklch(0.75_0.17_155)] to-[oklch(0.78_0.16_195)]" },
};

export function DigitalTwinPanel() {
  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold font-display">Hospital Digital Twin</h3>
          <p className="text-xs text-muted-foreground">Live capacity across all zones</p>
        </div>
        <Activity className="h-4 w-4 text-primary" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {digitalTwinZones.map((zone, i) => {
          const s = statusStyles[zone.status];
          const pct = Math.round((zone.current / zone.capacity) * 100);
          return (
            <motion.div
              key={zone.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{zone.name}</span>
                <span className={cn("h-2 w-2 rounded-full pulse-ring", s.dot)} />
              </div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl font-semibold font-display">{zone.current}</span>
                <span className="text-xs text-muted-foreground">/ {zone.capacity}</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                <div className={cn("h-full rounded-full", s.bar)} style={{ width: `${pct}%` }} />
              </div>
              <p className={cn("mt-2 text-xs uppercase tracking-wider", s.label)}>{zone.status}</p>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
