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
        `group inline-flex overflow-hidden uppercase tracking-[0.14em] ${isActive ? "opacity-100" : "opacity-60 hover:opacity-100"} ${className}`
      }
    >
      <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1/2">
        <span className="py-0.5 leading-none">{children}</span>
        <span className="py-0.5 leading-none" aria-hidden="true">
          {children}
        </span>
      </span>
    </NavLink>
  );
}
