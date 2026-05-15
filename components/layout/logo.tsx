import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "dark",
  size = "responsive",
  className,
}: {
  variant?: "dark" | "light";
  size?: "responsive" | "sm" | "md";
  className?: string;
}) {
  void variant;

  const sizeClass =
    size === "sm"
      ? "h-8"
      : size === "md"
        ? "h-12"
        : "h-9 md:h-11 lg:h-12";

  return (
    <Link
      href="/"
      className={cn("group flex items-center", className)}
      aria-label="Aliyana Hotel & Resort"
    >
      <Image
        src="/images/logo.png"
        alt="Aliyana Hotel & Resort"
        width={160}
        height={48}
        className={cn("object-contain", sizeClass)}
        style={{ width: "auto" }}
        priority
      />
    </Link>
  );
}
