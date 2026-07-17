import { createFileRoute } from "@tanstack/react-router";
import { AppLayout, PageHeader } from "@/layouts/AppLayout";
import { AiRecommendations } from "@/components/dashboard/AiRecommendations";
import { ComingSoon } from "@/components/common/ComingSoon";

export const Route = createFileRoute("/multi-agent")({
  head: () => ({ meta: [{ title: "Multi-Agent · HospitalMind AI" }] }),
  component: () => (
    <AppLayout>
      <PageHeader title="Multi-Agent System" subtitle="Coordinated AI agents managing wards, staff & logistics" />
      <AiRecommendations />
      <ComingSoon title="Agent Orchestration" description="Autonomous agents for triage, dispatch, staffing and supply chain — communicating via a shared world model." />
    </AppLayout>
  ),
});
