import type { ReactNode } from "react";

type SectionLabelProps = {
  index?: string;
  children: ReactNode;
};

export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <p className="inline-flex items-center gap-2 text-sm font-medium text-accent">
      {index ? <span className="text-faint">{index}</span> : null}
      {children}
    </p>
  );
}
