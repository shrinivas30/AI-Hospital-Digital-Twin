import { GlassCard } from "./GlassCard";
import { Sparkles } from "lucide-react";

export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <GlassCard className="p-10 text-center">
      <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-to-br from-[oklch(0.78_0.16_195)] to-[oklch(0.68_0.19_285)] flex items-center justify-center mb-4">
        <Sparkles className="h-6 w-6 text-white" />
      </div>
      <h2 className="text-xl font-semibold font-display">{title}</h2>
      <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">{description}</p>
      <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5">
        <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.82_0.16_82)]" />
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Module scaffolded · Phase 2</span>
      </div>
    </GlassCard>
  );
}
