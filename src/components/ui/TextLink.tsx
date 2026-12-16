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
      className="inline-flex shrink-0 items-center gap-2 text-sm font-medium whitespace-nowrap text-ink transition-colors hover:text-accent"
    >
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
