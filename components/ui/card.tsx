import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg bg-ivory-50 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-elevated)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Badge({
  className,
  children,
  variant = "default",
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "promo" | "outline" | "sindoro";
}) {
  const variants = {
    default: "bg-cinnamon-50 text-cinnamon-700",
    promo: "bg-terracotta-500 text-ivory-50",
    outline: "border border-charcoal-300/40 text-charcoal-700",
    sindoro: "bg-sindoro-50 text-sindoro-700",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-10 max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-brass-600">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-h2 leading-tight tracking-tight text-charcoal-900">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-charcoal-700">
          {description}
        </p>
      )}
    </div>
  );
}
