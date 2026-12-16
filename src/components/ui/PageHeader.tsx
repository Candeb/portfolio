import type { ReactNode } from "react";
import { Flower } from "@/components/ui/Flower";
import { SectionLabel } from "@/components/ui/SectionLabel";

type PageHeaderProps = {
  label: string;
  title: string;
  children: ReactNode;
  tone?: "mint" | "orange" | "violet" | "ink";
};

const tones = {
  mint: "band-light bg-mint",
  orange: "band-light bg-orange",
  violet: "band-dark bg-violet",
  ink: "band-dark bg-ink",
};

export function PageHeader({ label, title, children, tone = "mint" }: PageHeaderProps) {
  return (
    <header className={`relative min-h-[28rem] overflow-hidden md:min-h-[33rem] ${tones[tone]}`}>
      <Flower variant="coral" className="absolute top-24 right-3 w-24 sm:w-32 md:right-10 md:w-44" />
      <Flower variant="gold" className="absolute right-24 bottom-2 hidden w-28 md:inline-block lg:right-56 lg:w-36" />
      <div className="relative z-10 mx-auto w-full max-w-6xl py-32 pr-28 pl-5 md:py-40 md:pr-80 md:pl-8">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{children}</p>
      </div>
    </header>
  );
}
