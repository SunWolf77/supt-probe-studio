import { Badge } from "@/components/ui/badge";
import {
  claimDescription,
  claimLabel,
  claimLayer,
  claimVariant,
  type StudioClaim,
} from "@/lib/supt/claims";
import { cn } from "@/lib/utils";

export type ClaimBadgeProps = {
  claim: StudioClaim;
  /** short = table chips; long = legends */
  form?: "short" | "long";
  size?: "md" | "sm";
  showLayer?: boolean;
  className?: string;
};

export function ClaimBadge({
  claim,
  form = "short",
  size = "md",
  showLayer = false,
  className,
}: ClaimBadgeProps) {
  const metaLayer = claimLayer(claim);
  const layerPrefix = metaLayer === "meta" ? null : metaLayer;

  return (
    <Badge
      variant={claimVariant(claim)}
      title={claimDescription(claim)}
      aria-label={claimDescription(claim)}
      className={cn(
        size === "sm" && "px-2 py-0 text-[10px]",
        className,
      )}
    >
      {showLayer && layerPrefix && (
        <span className="mr-1 opacity-70">{layerPrefix}</span>
      )}
      {claimLabel(claim, form)}
    </Badge>
  );
}
