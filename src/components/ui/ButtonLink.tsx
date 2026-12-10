import type { ReactNode } from "react";
import { Link } from "react-router";

type Variant = "solid" | "outline";

const styles: Record<Variant, string> = {
  solid: "bg-accent text-ink hover:-translate-y-0.5 hover:bg-[#009e84]",
  outline: "border-2 border-ink bg-white text-ink hover:-translate-y-0.5 hover:border-violet hover:bg-violet hover:text-white",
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
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition duration-300 ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
