import type { ReactNode } from "react";

type SectionLabelProps = {
  index?: string;
  children: ReactNode;
};

export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <p className="text-[11px] uppercase tracking-[0.2em] text-faint">
      {index ? <span className="text-accent">{index}</span> : null}
      {index ? "  ·  " : null}
      {children}
    </p>
  );
}
