import type { ReactNode } from "react";
import { Link } from "react-router";

type Variant = "solid" | "outline";

const styles: Record<Variant, string> = {
  solid: "bg-ink text-canvas hover:bg-accent hover:text-cream",
  outline: "border border-current hover:border-accent hover:text-accent",
};

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: Variant;
};

export function ButtonLink({ to, children, variant = "solid" }: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
