import { createFileRoute } from "@tanstack/react-router";
import { AppLayout, PageHeader } from "@/layouts/AppLayout";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { ChartCard } from "@/components/common/ChartCard";
import { ArrivalTrendChart } from "@/components/charts/ArrivalTrendChart";
import { BedOccupancyChart } from "@/components/charts/BedOccupancyChart";
import { EmergencyAdmissionsChart } from "@/components/charts/EmergencyAdmissionsChart";
import { DepartmentUtilizationChart } from "@/components/charts/DepartmentUtilizationChart";
import { DigitalTwinPanel } from "@/components/dashboard/DigitalTwinPanel";
import { AiRecommendations } from "@/components/dashboard/AiRecommendations";
import { kpis } from "@/lib/mockData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Command Center · HospitalMind AI" },
      { name: "description", content: "Autonomous AI hospital digital twin — real-time operations, forecasting, and simulation." },
      { property: "og:title", content: "Command Center · HospitalMind AI" },
      { property: "og:description", content: "Autonomous AI hospital digital twin — real-time operations, forecasting, and simulation." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <AppLayout>
      <PageHeader
        title="Hospital Command Center"
        subtitle="Live operational intelligence · autonomously optimized"
      />

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <KpiCard key={k.label} {...k} index={i} />
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Patient Arrival Trend" subtitle="Actual vs predicted · last 24h">
          <ArrivalTrendChart />
        </ChartCard>
        <ChartCard title="Bed Occupancy Trend" subtitle="Rolling 14-day window">
          <BedOccupancyChart />
        </ChartCard>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <DigitalTwinPanel />
        </div>
        <AiRecommendations />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Emergency Admissions" subtitle="Monthly volume">
          <EmergencyAdmissionsChart />
        </ChartCard>
        <ChartCard title="Department Utilization" subtitle="Live capacity share">
          <DepartmentUtilizationChart />
        </ChartCard>
      </section>
    </AppLayout>
  );
}
