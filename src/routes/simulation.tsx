import { createFileRoute } from "@tanstack/react-router";
import { AppLayout, PageHeader } from "@/layouts/AppLayout";
import { SimulationControls } from "@/components/simulation/SimulationControls";
import { ChartCard } from "@/components/common/ChartCard";
import { BedOccupancyChart } from "@/components/charts/BedOccupancyChart";
import { DepartmentUtilizationChart } from "@/components/charts/DepartmentUtilizationChart";

export const Route = createFileRoute("/simulation")({
  head: () => ({ meta: [{ title: "Simulation · HospitalMind AI" }] }),
  component: () => (
    <AppLayout>
      <PageHeader title="Simulation" subtitle="Run what-if scenarios across your hospital" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SimulationControls />
        <ChartCard title="Projected Occupancy" subtitle="Post-scenario"><BedOccupancyChart /></ChartCard>
      </div>
      <ChartCard title="Department Impact" subtitle="Utilization after scenario applied">
        <DepartmentUtilizationChart />
      </ChartCard>
    </AppLayout>
  ),
});
