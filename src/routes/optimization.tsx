import { createFileRoute } from "@tanstack/react-router";
import { AppLayout, PageHeader } from "@/layouts/AppLayout";
import { AiRecommendations } from "@/components/dashboard/AiRecommendations";
import { ComingSoon } from "@/components/common/ComingSoon";

export const Route = createFileRoute("/optimization")({
  head: () => ({ meta: [{ title: "Optimization · HospitalMind AI" }] }),
  component: () => (
    <AppLayout>
      <PageHeader title="Optimization" subtitle="Autonomous resource & schedule optimization" />
      <AiRecommendations />
      <ComingSoon title="Mixed-Integer & RL Optimizers" description="OR-Tools and reinforcement learning solvers for staffing, bed assignment and OR scheduling." />
    </AppLayout>
  ),
});
