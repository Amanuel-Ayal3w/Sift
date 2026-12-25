import type { ReactNode } from "react";
import Link from "next/link";
import {
  Gauge,
  ListFilter,
  Mail,
  Plug,
  Settings,
  SlidersHorizontal,
  UserPlus,
} from "lucide-react";
import { RingMeter } from "@/components/dashboard/ring-meter";
import { Sparkline } from "@/components/dashboard/sparkline";
import { type Lead } from "@/lib/graphql/leads";
import { avatarTone, formatRelativeTime, initials } from "@/lib/utils";

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function daysAgo(n: number) {
  const date = startOfDay(new Date());
  date.setDate(date.getDate() - n);
  return date;
}

function countsByDay(leads: Lead[], days: number) {
  const buckets = Array.from({ length: days }, () => 0);
  const origin = daysAgo(days - 1).getTime();
  for (const lead of leads) {
    const offset = Math.floor(
      (new Date(lead.createdAt).getTime() - origin) / 86_400_000
    );
    if (offset >= 0 && offset < days) buckets[offset] += 1;
  }
  return buckets;
}

function activityLabel(lead: Lead) {
  if (lead.status === "CONTACTED") {
    return { title: "Reply emailed", tag: "emailed", tagClass: "text-primary" };
  }
  if (lead.status === "REVIEWED" || lead.tier) {
    return { title: "Lead qualified", tag: "qualified", tagClass: "text-primary" };
  }
  if (lead.draftReply) {
    return { title: "Draft reply ready", tag: "draft", tagClass: "text-primary" };
  }
  return { title: "New lead received", tag: "inbox", tagClass: "text-muted-foreground" };
}

const QUICK_LINKS = [
  { href: "/dashboard/leads", icon: ListFilter, title: "Leads", hint: "Search scored pipeline" },
  { href: "/dashboard/criteria", icon: SlidersHorizontal, title: "Criteria", hint: "Tune qualification" },
  { href: "/dashboard/integrations", icon: Plug, title: "Integrations", hint: "Connect lead channels" },
  { href: "/dashboard/settings", icon: Settings, title: "Settings", hint: "Workspace & account" },
];

export function OverviewMetrics({
  leads: loadedLeads,
  failed = false,
}: {
  /** Undefined until the query resolves. Never substitute sample data here. */
  leads?: Lead[];
  failed?: boolean;
}) {
  const leads = loadedLeads ?? [];
  const pending = loadedLeads ? null : failed ? "Unavailable" : "Loading…";
  const now = new Date();
  const todayStart = startOfDay(now).getTime();
  const weekStart = daysAgo(6).getTime();

  const thisWeek = leads.filter((lead) => new Date(lead.createdAt).getTime() >= weekStart);
  const today = leads.filter((lead) => new Date(lead.createdAt).getTime() >= todayStart);
  const qualified = leads.filter(
    (lead) => lead.score != null || lead.tier != null || lead.status !== "NEW"
  );
  const hot = leads.filter((lead) => lead.tier === "HOT");
  const contacted = leads.filter((lead) => lead.status === "CONTACTED");
  const newLeads = leads.filter((lead) => lead.status === "NEW");
  const scored = leads.filter((lead) => lead.score != null);
  const avgScore = scored.length
    ? Math.round(scored.reduce((sum, lead) => sum + (lead.score ?? 0), 0) / scored.length)
    : null;

  const qualifiedPct = leads.length
    ? Math.round((qualified.length / leads.length) * 100)
    : null;
  const hotPct = qualified.length
    ? Math.round((hot.length / qualified.length) * 100)
    : null;
  const spark = countsByDay(leads, 7);
  const activeSpark = countsByDay(
    leads.filter((lead) => lead.status === "NEW" || lead.status === "REVIEWED"),
    7
  );
  const emptyLabel = failed
    ? "Could not load leads."
    : pending ?? "No leads yet. Connect a channel to start receiving them.";

  const recentLeads = [...leads]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 5);

  const recentActivity = recentLeads.map((lead) => ({
    lead,
    ...activityLabel(lead),
  }));

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-border bg-card glass">
        <div className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          <MetricCell
            label="Total leads"
            value={pending ? "—" : leads.length}
            hint={pending ?? `+${thisWeek.length} this week`}
            graphic={<Sparkline values={spark} className="h-7 w-[72px] shrink-0 text-muted-foreground" />}
          />
          <MetricCell
            label="Active today"
            value={pending ? "—" : today.length}
            hint={pending ?? `${thisWeek.length} this week`}
            graphic={<Sparkline values={activeSpark} className="h-7 w-[72px] shrink-0 text-muted-foreground" />}
          />
          <MetricCell
            label="Qualified"
            value={qualifiedPct == null ? "—" : `${qualifiedPct}%`}
            hint={
              pending ??
              (leads.length ? `${qualified.length}/${leads.length}` : "no leads yet")
            }
            graphic={<RingMeter percent={qualifiedPct ?? 0} />}
          />
          <MetricCell
            label="Hot rate"
            value={hotPct == null ? "—" : `${hotPct}%`}
            hint={pending ?? (hotPct == null ? "no qualified leads yet" : "ready to close")}
            graphic={<RingMeter percent={hotPct ?? 0} />}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card glass">
        <div className="grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <MiniStat
            icon={<UserPlus className="size-4 text-muted-foreground" />}
            value={pending ? "—" : newLeads.length}
            hint="new"
          />
          <MiniStat
            icon={<Mail className="size-4 text-muted-foreground" />}
            value={pending ? "—" : contacted.length}
            hint="emailed"
          />
          <MiniStat
            icon={<Gauge className="size-4 text-muted-foreground" />}
            value={avgScore ?? "—"}
            hint="avg score"
          />
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <ListCard
          title="Recent leads"
          href="/dashboard/leads"
          emptyLabel={emptyLabel}
          isEmpty={recentLeads.length === 0}
        >
          {recentLeads.map((lead) => (
            <div
              key={lead.id}
              className="flex items-center gap-3 px-5 py-3"
            >
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium ${avatarTone(lead.email)}`}
              >
                {initials(lead.name) || "?"}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{lead.name}</p>
                <p className="truncate text-xs text-muted-foreground">{lead.email}</p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                {formatRelativeTime(lead.createdAt)}
              </span>
            </div>
          ))}
        </ListCard>

        <ListCard
          title="Recent activity"
          href="/dashboard/leads"
          emptyLabel={failed ? emptyLabel : pending ?? "Nothing has happened yet."}
          isEmpty={recentActivity.length === 0}
        >
          {recentActivity.map(({ lead, title, tag, tagClass }) => (
            <div key={lead.id} className="flex items-center gap-3 px-5 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{title}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className={`text-[10px] font-medium ${tagClass}`}>
                    {tag}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {lead.name}
                  </span>
                </div>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                {formatRelativeTime(lead.createdAt)}
              </span>
            </div>
          ))}
        </ListCard>
      </div>

      <div className="rounded-2xl border border-border bg-card glass">
        <div className="px-5 py-3">
          <p className="label-mono">
            Quick links
          </p>
        </div>
        <div className="grid sm:grid-cols-2">
          {QUICK_LINKS.map((link, index) => (
            <Link
              key={link.title}
              href={link.href}
              className={`flex items-center gap-3 px-5 py-4 transition-colors hover:bg-muted/50 ${
                index < 2 ? "border-b" : index === 2 ? "border-b sm:border-b-0" : ""
              } ${index % 2 === 0 ? "sm:border-r" : ""}`}
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <link.icon className="size-4" />
              </span>
              <span>
                <span className="block text-sm font-medium text-foreground">{link.title}</span>
                <span className="block text-xs text-muted-foreground">{link.hint}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MetricCell({
  label,
  value,
  hint,
  graphic,
}: {
  label: string;
  value: string | number;
  hint: string;
  graphic: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 py-5">
      <div>
        <p className="label-mono">
          {label}
        </p>
        <p className="mt-2 text-[28px] font-medium tracking-tight text-foreground">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      </div>
      <div className="shrink-0">{graphic}</div>
    </div>
  );
}

function MiniStat({
  icon,
  value,
  hint,
}: {
  icon: ReactNode;
  value: string | number;
  hint: string;
}) {
  return (
    <div className="flex items-center gap-3 px-5 py-4">
      {icon}
      <p className="text-sm">
        <span className="font-medium text-foreground">{value}</span>{" "}
        <span className="text-muted-foreground">{hint}</span>
      </p>
    </div>
  );
}

function ListCard({
  title,
  href,
  emptyLabel,
  isEmpty,
  children,
}: {
  title: string;
  href: string;
  emptyLabel: string;
  isEmpty: boolean;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card glass">
      <div className="flex items-center justify-between px-5 py-3">
        <p className="label-mono">
          {title}
        </p>
        <Link
          href={href}
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          View all →
        </Link>
      </div>
      {isEmpty ? (
        <p className="px-5 pt-3 pb-6 text-sm text-muted-foreground">{emptyLabel}</p>
      ) : (
        <div className="divide-y divide-border">{children}</div>
      )}
    </div>
  );
}
