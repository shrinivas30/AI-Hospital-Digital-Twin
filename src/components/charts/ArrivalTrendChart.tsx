import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { arrivalTrend } from "@/lib/mockData";

export function ArrivalTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={arrivalTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="arrivals" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.78 0.16 195)" stopOpacity={0.6} />
            <stop offset="100%" stopColor="oklch(0.78 0.16 195)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="predicted" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.68 0.19 285)" stopOpacity={0.5} />
            <stop offset="100%" stopColor="oklch(0.68 0.19 285)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
        <XAxis dataKey="hour" stroke="oklch(0.72 0.02 255)" fontSize={11} interval={3} />
        <YAxis stroke="oklch(0.72 0.02 255)" fontSize={11} />
        <Tooltip contentStyle={{ background: "oklch(0.22 0.035 255)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12, color: "white" }} />
        <Area type="monotone" dataKey="arrivals" stroke="oklch(0.78 0.16 195)" fill="url(#arrivals)" strokeWidth={2} />
        <Area type="monotone" dataKey="predicted" stroke="oklch(0.68 0.19 285)" fill="url(#predicted)" strokeWidth={2} strokeDasharray="4 4" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
