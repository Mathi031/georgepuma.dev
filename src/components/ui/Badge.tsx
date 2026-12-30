import type { ReactNode } from "react";

type BadgeVariant = "outline" | "accent" | "success" | "warning" | "error";

// Las variantes semánticas ponen el color en texto y borde, nunca en un relleno
// saturado: el color no puede ser el único portador del significado.
const variants: Record<BadgeVariant, string> = {
  outline: "border border-rule text-ink",
  accent: "bg-accent-muted text-primary",
  success: "border border-success text-success",
  warning: "border border-warning text-warning",
  error: "border border-error text-error",
};

export function Badge({
  variant = "outline",
  children,
  className = "",
}: {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-label font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
