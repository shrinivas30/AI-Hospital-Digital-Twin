import { motion } from "framer-motion";
import { Sparkles, ChevronRight } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { aiRecommendations } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const priorityStyle: Record<string, string> = {
  high: "bg-[oklch(0.68_0.22_25)]/15 text-[oklch(0.82_0.2_25)] border-[oklch(0.68_0.22_25)]/30",
  medium: "bg-[oklch(0.82_0.16_82)]/15 text-[oklch(0.85_0.16_82)] border-[oklch(0.82_0.16_82)]/30",
  low: "bg-[oklch(0.75_0.17_155)]/15 text-[oklch(0.8_0.17_155)] border-[oklch(0.75_0.17_155)]/30",
};

export function AiRecommendations() {
  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[oklch(0.78_0.16_195)] to-[oklch(0.68_0.19_285)] flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold font-display">AI Recommendations</h3>
            <p className="text-xs text-muted-foreground">Autonomous decisions ranked by impact</p>
          </div>
        </div>
      </div>
      <div className="space-y-2.5">
        {aiRecommendations.map((r, i) => (
          <motion.button
            key={r.title}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="w-full text-left rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-colors p-3.5 group"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium">{r.title}</span>
                  <span className={cn("text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border", priorityStyle[r.priority])}>
                    {r.priority}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{r.rationale}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-semibold gradient-text">{r.impact}</p>
                <p className="text-[10px] text-muted-foreground">{r.confidence}% conf.</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>
        ))}
      </div>
    </GlassCard>
  );
}
