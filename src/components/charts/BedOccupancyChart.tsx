import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";
import { bedOccupancyTrend } from "@/lib/mockData";

export function BedOccupancyChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={bedOccupancyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
        <XAxis dataKey="day" stroke="oklch(0.72 0.02 255)" fontSize={11} />
        <YAxis stroke="oklch(0.72 0.02 255)" fontSize={11} />
        <Tooltip contentStyle={{ background: "oklch(0.22 0.035 255)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Line type="monotone" dataKey="general" stroke="oklch(0.78 0.16 195)" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="icu" stroke="oklch(0.68 0.22 25)" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="emergency" stroke="oklch(0.82 0.16 82)" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
