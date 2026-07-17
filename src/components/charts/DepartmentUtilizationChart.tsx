import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { departmentUtilization } from "@/lib/mockData";

export function DepartmentUtilizationChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <RadarChart data={departmentUtilization}>
        <PolarGrid stroke="oklch(1 0 0 / 0.1)" />
        <PolarAngleAxis dataKey="name" stroke="oklch(0.72 0.02 255)" fontSize={11} />
        <Radar name="Utilization" dataKey="value" stroke="oklch(0.78 0.16 195)" fill="oklch(0.78 0.16 195)" fillOpacity={0.35} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
