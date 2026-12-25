"use client";

import { useQuery } from "@apollo/client/react";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { LeadsTable } from "@/components/dashboard/leads-table";
import { OverviewMetrics } from "@/components/dashboard/overview-metrics";
import { LEADS_QUERY, type LeadsResult, type LeadsVars } from "@/lib/graphql/leads";

export default function DashboardPage() {
  const { data, error } = useQuery<LeadsResult, LeadsVars>(LEADS_QUERY);

  return (
    <>
      <DashboardTopbar
        title="Overview"
        description="A snapshot of your pipeline, right now."
      />
      <main className="flex-1 space-y-4 px-4 pb-10 pt-4 sm:px-8">
        <OverviewMetrics leads={data?.leads} failed={!!error} />
        <section className="space-y-3 pt-2">
          <h2 className="label-mono">New leads</h2>
          <LeadsTable statusFilter="NEW" />
        </section>
      </main>
    </>
  );
}
