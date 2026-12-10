import type { ReactNode } from "react";
import { NavLink } from "react-router";

type SlideLinkProps = {
  to: string;
  end?: boolean;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function SlideLink({ to, end = false, children, className = "", onClick }: SlideLinkProps) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `group inline-flex h-5 overflow-hidden text-sm ${isActive ? "text-ink" : "text-muted hover:text-ink"} ${className}`
      }
    >
      <span className="flex h-10 shrink-0 flex-col self-start transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1/2">
        <span className="flex h-5 shrink-0 items-center leading-none">{children}</span>
        <span className="flex h-5 shrink-0 items-center leading-none" aria-hidden="true">
          {children}
        </span>
      </span>
    </NavLink>
  );
}
