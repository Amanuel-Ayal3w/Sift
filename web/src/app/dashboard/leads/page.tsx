"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { LeadsTable } from "@/components/dashboard/leads-table";
import { Input } from "@/components/ui/input";

export default function LeadsPage() {
  const [search, setSearch] = useState("");

  return (
    <>
      <DashboardTopbar
        title="Leads"
        description="Leads from email, forms, and webhooks, scored and ready to reply"
      />
      <main className="flex-1 space-y-4 px-4 pb-10 pt-4 sm:px-8">
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search leads"
            placeholder="Search by name or company"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-card pl-9"
          />
        </div>
        <LeadsTable search={search} />
      </main>
    </>
  );
}
