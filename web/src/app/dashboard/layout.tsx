import { redirect } from "next/navigation";
import {
  DashboardMobileNav,
  DashboardSidebar,
} from "@/components/dashboard/dashboard-sidebar";
import { LeadLiveUpdates } from "@/components/dashboard/lead-live-updates";
import { getSession } from "@/lib/session";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-background">
      <LeadLiveUpdates />
      <DashboardSidebar workspaceName={session.workspaceName} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardMobileNav />
        {children}
      </div>
    </div>
  );
}
