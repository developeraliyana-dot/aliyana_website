import type { ComponentType, ReactNode } from "react";
import { Inbox, type LucideProps } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type EmptyStateAction = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
};

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  size = "md",
  className,
  children,
}: {
  icon?: ComponentType<LucideProps>;
  title: string;
  description?: string;
  action?: EmptyStateAction;
  size?: "sm" | "md" | "lg";
  className?: string;
  children?: ReactNode;
}) {
  const sizes = {
    sm: {
      wrapper: "py-10 px-4",
      iconBox: "h-12 w-12",
      iconSize: "h-5 w-5",
      title: "text-base",
      description: "text-sm",
    },
    md: {
      wrapper: "py-16 px-6",
      iconBox: "h-16 w-16",
      iconSize: "h-7 w-7",
      title: "text-lg md:text-xl",
      description: "text-sm md:text-base",
    },
    lg: {
      wrapper: "py-24 px-6",
      iconBox: "h-20 w-20",
      iconSize: "h-9 w-9",
      title: "text-xl md:text-2xl",
      description: "text-base",
    },
  }[size];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-charcoal-300/30 bg-ivory-50/60 text-center",
        sizes.wrapper,
        className
      )}
      role="status"
      aria-live="polite"
    >
      <div
        className={cn(
          "mb-5 flex items-center justify-center rounded-full bg-cinnamon-50 text-cinnamon-500",
          sizes.iconBox
        )}
      >
        <Icon className={sizes.iconSize} aria-hidden />
      </div>
      <h3
        className={cn(
          "font-display font-medium leading-tight text-charcoal-900",
          sizes.title
        )}
      >
        {title}
      </h3>
      {description && (
        <p
          className={cn(
            "mt-2 max-w-md leading-relaxed text-charcoal-700",
            sizes.description
          )}
        >
          {description}
        </p>
      )}
      {children && <div className="mt-5">{children}</div>}
      {action && (
        <div className="mt-6">
          <EmptyStateAction {...action} />
        </div>
      )}
    </div>
  );
}

function EmptyStateAction({
  label,
  href,
  onClick,
  variant = "primary",
}: EmptyStateAction) {
  const styles = {
    primary:
      "bg-brass-500 text-charcoal-900 hover:bg-brass-600 hover:text-ivory-50",
    secondary:
      "border border-cinnamon-500 text-cinnamon-500 hover:bg-cinnamon-500 hover:text-ivory-50",
    ghost: "text-cinnamon-500 hover:text-cinnamon-700",
  }[variant];

  const className = cn(
    "inline-flex h-11 items-center justify-center rounded-md px-6 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100",
    styles
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {label}
    </button>
  );
}
