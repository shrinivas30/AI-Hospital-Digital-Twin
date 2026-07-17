import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function GlassCard({ children, className, ...rest }: GlassCardProps) {
  return (
    <div className={cn("glass-card p-5", className)} {...rest}>
      {children}
    </div>
  );
}
