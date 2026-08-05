import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tabular",
  {
    variants: {
      variant: {
        default: "border-border bg-surface-2 text-muted",
        primary:
          "border-transparent bg-[color-mix(in_oklab,var(--color-primary)_18%,transparent)] text-primary",
        warn: "border-transparent bg-[color-mix(in_oklab,var(--color-warn)_18%,transparent)] text-warn",
        coherence:
          "border-transparent bg-[color-mix(in_oklab,var(--color-coherence)_18%,transparent)] text-coherence",
        clutch:
          "border-transparent bg-[color-mix(in_oklab,var(--color-clutch)_18%,transparent)] text-clutch",
        subfloor:
          "border-transparent bg-[color-mix(in_oklab,var(--color-subfloor)_18%,transparent)] text-subfloor",
        vacuum:
          "border-transparent bg-[color-mix(in_oklab,var(--color-vacuum)_18%,transparent)] text-vacuum",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
