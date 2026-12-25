"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "@apollo/client/react";
import {
  LayoutDashboard,
  ListFilter,
  SlidersHorizontal,
  Plug,
  Settings,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { LEADS_QUERY, type LeadsResult, type LeadsVars } from "@/lib/graphql/leads";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Leads", href: "/dashboard/leads", icon: ListFilter },
  { label: "Criteria", href: "/dashboard/criteria", icon: SlidersHorizontal },
  { label: "Integrations", href: "/dashboard/integrations", icon: Plug },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

/** Nav items with the active route and the new-lead count, which Overview carries. */
function useNavItems() {
  const pathname = usePathname();
  const { data } = useQuery<LeadsResult, LeadsVars>(LEADS_QUERY, {
    variables: { status: "NEW", limit: 200 },
  });
  const newLeadsCount = data?.leads.length ?? 0;

  return navItems.map((item) => {
    const isOverview = item.href === "/dashboard";
    return {
      ...item,
      count: isOverview ? newLeadsCount : 0,
      active: isOverview
        ? pathname === item.href
        : pathname.startsWith(item.href),
    };
  });
}

function NewLeadsPill({
  count,
  active,
  className,
}: {
  count: number;
  active: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-full px-1.5 text-[10px] leading-4 font-semibold",
        active
          ? "bg-primary-foreground text-primary"
          : "bg-primary text-primary-foreground",
        className
      )}
    >
      {count}
      <span className="sr-only"> new leads</span>
    </span>
  );
}

/** Replaces the sidebar below `sm`. */
export function DashboardMobileNav() {
  const items = useNavItems();

  return (
    <nav
      aria-label="Dashboard"
      className="grid grid-cols-5 gap-1 border-b border-border p-2 sm:hidden"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className={cn(
            "relative flex min-w-0 flex-col items-center gap-1 rounded-lg py-2 text-[11px] transition-colors",
            item.active
              ? "bg-primary font-medium text-primary-foreground"
              : "text-muted-foreground"
          )}
        >
          <item.icon className="size-4" />
          {item.label}
          {item.count > 0 && (
            <NewLeadsPill
              count={item.count}
              active={item.active}
              className="absolute top-1 left-1/2 ml-2"
            />
          )}
        </Link>
      ))}
    </nav>
  );
}

export function DashboardSidebar({ workspaceName }: { workspaceName: string }) {
  const items = useNavItems();

  return (
    <aside className="hidden w-[232px] shrink-0 flex-col border-r border-border bg-background sm:flex">
      <Link
        href="/"
        className="px-5 pt-4 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        ← Back to site
      </Link>

      <div className="px-5 pt-5 pb-2">
        <Logo className="[&_span]:text-[15px]" />
      </div>

      <div className="px-5 pt-4 pb-3">
        <p className="label-mono">
          Workspace
        </p>
        <p className="mt-1 truncate text-sm font-medium text-foreground">
          {workspaceName}
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-2 py-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.active ? "page" : undefined}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
              item.active
                ? "bg-primary font-medium text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <span className="flex items-center gap-2.5">
              <item.icon className="size-4" />
              {item.label}
            </span>
            {item.count > 0 && (
              <NewLeadsPill count={item.count} active={item.active} />
            )}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
