import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { cn } from "@/lib/utils";

const accentMap: Record<string, string> = {
  primary: "from-[oklch(0.78_0.16_195)] to-[oklch(0.55_0.15_210)]",
  accent: "from-[oklch(0.68_0.19_285)] to-[oklch(0.55_0.2_300)]",
  success: "from-[oklch(0.75_0.17_155)] to-[oklch(0.55_0.16_170)]",
  warning: "from-[oklch(0.82_0.16_82)] to-[oklch(0.65_0.17_60)]",
  destructive: "from-[oklch(0.68_0.22_25)] to-[oklch(0.5_0.2_15)]",
  info: "from-[oklch(0.72_0.14_240)] to-[oklch(0.5_0.15_250)]",
};

interface KpiCardProps {
  label: string;
  value: string | number;
  delta: string;
  trend: "up" | "down";
  accent: string;
  index: number;
}

export function KpiCard({ label, value, delta, trend, accent, index }: KpiCardProps) {
  const TrendIcon = trend === "up" ? ArrowUpRight : ArrowDownRight;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35, ease: "easeOut" }}
    >
      <GlassCard className="relative overflow-hidden group">
        <div className={cn("absolute -top-16 -right-16 h-32 w-32 rounded-full blur-3xl opacity-40 bg-gradient-to-br", accentMap[accent] ?? accentMap.primary)} />
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
        <div className="mt-3 flex items-end justify-between">
          <span className="text-3xl font-semibold text-foreground font-display">{value}</span>
          <span className={cn("flex items-center gap-1 text-xs font-medium",
            trend === "up" ? "text-[oklch(0.75_0.17_155)]" : "text-[oklch(0.72_0.14_240)]")}>
            <TrendIcon className="h-3.5 w-3.5" />
            {delta}
          </span>
        </div>
      </GlassCard>
    </motion.div>
  );
}
