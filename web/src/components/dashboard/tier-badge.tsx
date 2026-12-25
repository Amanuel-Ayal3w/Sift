import type { LeadTier } from "@/lib/graphql/leads";
import { cn } from "@/lib/utils";

/* Tier colours live here only: strongest green = hottest, grey = cold. */
const TIER_BADGE: Record<LeadTier, string> = {
  HOT: "bg-primary text-primary-foreground",
  WARM: "bg-accent text-accent-foreground",
  COLD: "bg-muted text-muted-foreground",
};

/** The same scale for chart marks, applied through `currentColor`. */
export const TIER_CHART: Record<LeadTier, string> = {
  HOT: "text-primary",
  WARM: "text-primary/50",
  COLD: "text-muted-foreground/30",
};

export function TierBadge({
  tier,
  className,
}: {
  tier: LeadTier;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-5 w-fit shrink-0 items-center rounded-full px-2 text-[11px] font-medium",
        TIER_BADGE[tier],
        className
      )}
    >
      {tier}
    </span>
  );
}
