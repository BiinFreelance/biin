import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type StyleProps = {
  variant?: "primary" | "outline" | "ghost";
  size?: "md" | "lg";
  arrow?: boolean;
  children: ReactNode;
};
const styles = {
  primary: "bg-accent text-accent-fg border-accent",
  outline: "border-line text-fg hover:bg-surface-2",
  ghost: "border-transparent text-fg hover:bg-surface-2",
};
function inner(children: ReactNode, arrow: boolean) {
  return (
    <>
      <span className="roll-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {arrow && (
        <ArrowUpRight aria-hidden="true" className="button-arrow size-5" />
      )}
    </>
  );
}
function buttonClass(
  variant: NonNullable<StyleProps["variant"]>,
  size: NonNullable<StyleProps["size"]>,
  className?: string,
) {
  return cn(
    "group inline-flex items-center justify-center gap-4 rounded-pill border font-semibold focus-visible:outline-2",
    size === "lg" ? "min-h-14 px-7 text-base" : "min-h-11 px-5 text-sm",
    styles[variant],
    className,
  );
}
export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  children,
  className,
  ...props
}: StyleProps & Omit<ComponentProps<"button">, keyof StyleProps>) {
  return (
    <button className={buttonClass(variant, size, className)} {...props}>
      {inner(children, arrow)}
    </button>
  );
}
export function ButtonLink({
  variant = "primary",
  size = "md",
  arrow = false,
  children,
  className,
  ...props
}: StyleProps & Omit<ComponentProps<typeof Link>, keyof StyleProps>) {
  return (
    <Link className={buttonClass(variant, size, className)} {...props}>
      {inner(children, arrow)}
    </Link>
  );
}
