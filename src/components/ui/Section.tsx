import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "blush";
};

export function Section({ id, children, className = "", tone }: SectionProps) {
  return (
    <section
      id={id}
      className={`border-t border-line py-20 md:py-28 ${tone === "blush" ? "tone-blush" : ""} ${className}`}
    >
      <div className="reveal mx-auto w-full max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  );
}
