import type { ReactNode } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";

type PageHeaderProps = {
  label: string;
  title: string;
  children: ReactNode;
};

export function PageHeader({ label, title, children }: PageHeaderProps) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto w-full max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-24">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-4 max-w-4xl font-display text-5xl uppercase leading-[0.9] tracking-tight text-balance md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-snug text-muted">{children}</p>
      </div>
    </header>
  );
}
