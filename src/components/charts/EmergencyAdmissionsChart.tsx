import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { emergencyAdmissions } from "@/lib/mockData";

export function EmergencyAdmissionsChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={emergencyAdmissions} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.68 0.19 285)" />
            <stop offset="100%" stopColor="oklch(0.78 0.16 195)" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
        <XAxis dataKey="month" stroke="oklch(0.72 0.02 255)" fontSize={11} />
        <YAxis stroke="oklch(0.72 0.02 255)" fontSize={11} />
        <Tooltip contentStyle={{ background: "oklch(0.22 0.035 255)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
        <Bar dataKey="admissions" fill="url(#bar)" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
