import type { ReactNode } from "react";
import { Link } from "react-router";

type TextLinkProps = {
  to: string;
  children: ReactNode;
};

export function TextLink({ to, children }: TextLinkProps) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
    >
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
