import { createFileRoute } from "@tanstack/react-router";
import { AppLayout, PageHeader } from "@/layouts/AppLayout";
import { DigitalTwinPanel } from "@/components/dashboard/DigitalTwinPanel";
import { ComingSoon } from "@/components/common/ComingSoon";

export const Route = createFileRoute("/digital-twin")({
  head: () => ({ meta: [{ title: "Digital Twin · HospitalMind AI" }] }),
  component: () => (
    <AppLayout>
      <PageHeader title="Digital Twin" subtitle="Virtual replica of your hospital's live state" />
      <DigitalTwinPanel />
      <ComingSoon title="3D Facility Twin" description="Interactive 3D map with patient flow, staff routing and equipment telemetry — coming in Phase 2." />
    </AppLayout>
  ),
});
