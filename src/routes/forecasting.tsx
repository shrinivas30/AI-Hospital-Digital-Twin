import { createFileRoute } from "@tanstack/react-router";
import { AppLayout, PageHeader } from "@/layouts/AppLayout";
import { ChartCard } from "@/components/common/ChartCard";
import { ArrivalTrendChart } from "@/components/charts/ArrivalTrendChart";
import { EmergencyAdmissionsChart } from "@/components/charts/EmergencyAdmissionsChart";
import { ComingSoon } from "@/components/common/ComingSoon";

export const Route = createFileRoute("/forecasting")({
  head: () => ({ meta: [{ title: "Forecasting · HospitalMind AI" }] }),
  component: () => (
    <AppLayout>
      <PageHeader title="Forecasting" subtitle="Demand, admissions & resource projections" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Arrival Forecast" subtitle="24h ahead"><ArrivalTrendChart /></ChartCard>
        <ChartCard title="Emergency Projections" subtitle="Monthly outlook"><EmergencyAdmissionsChart /></ChartCard>
      </div>
      <ComingSoon title="Probabilistic Forecast Models" description="Prophet, N-BEATS and Transformer models with confidence intervals — arriving in Phase 2." />
    </AppLayout>
  ),
});
