import { createFileRoute } from "@tanstack/react-router";
import { AppLayout, PageHeader } from "@/layouts/AppLayout";
import { GlassCard } from "@/components/common/GlassCard";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · HospitalMind AI" }] }),
  component: () => (
    <AppLayout>
      <PageHeader title="Settings" subtitle="Preferences, integrations and access control" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: "Hospital Profile", desc: "Facility metadata, licenses and departments." },
          { title: "Data Sources", desc: "EHR, HL7, FHIR and IoT device connectors." },
          { title: "AI Models", desc: "Manage deployed forecasting and RL models." },
          { title: "Access Control", desc: "Roles, permissions and audit trails." },
        ].map((s) => (
          <GlassCard key={s.title}>
            <h3 className="font-semibold font-display">{s.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
          </GlassCard>
        ))}
      </div>
    </AppLayout>
  ),
});
