import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "mint" | "orange" | "violet" | "ink";
};

const tones = {
  mint: "band-light bg-mint",
  orange: "band-light bg-orange",
  violet: "bg-violet",
  ink: "bg-ink",
};

export function Section({ id, children, className = "", tone }: SectionProps) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 ${tone ? tones[tone] : ""} ${className}`}
    >
      <div className="reveal mx-auto w-full max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  );
}
