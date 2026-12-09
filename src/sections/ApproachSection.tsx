import { principles } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";

export function ApproachSection() {
  return (
    <Section id="enfoque" tone="blush">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <SectionLabel index="01">Enfoque</SectionLabel>
          <h2 className="mt-4 max-w-xl font-display text-5xl uppercase leading-[0.88] tracking-tight text-balance md:text-7xl">
            Primero el problema, después el stack.
          </h2>
        </div>
        <p className="font-serif text-2xl italic leading-snug text-muted">
          Un producto full stack se entiende cuando la interfaz, la lógica y los datos responden a la
          misma necesidad. Esta página resume cómo trabajo esa pieza completa.
        </p>
      </div>

      <ul className="mt-14 grid gap-8 md:grid-cols-3">
        {principles.map((principle) => (
          <li key={principle.title}>
            <h3 className="font-display text-2xl uppercase leading-none">{principle.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{principle.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <TextLink to="/sobre-mi">Más sobre mí</TextLink>
      </div>
    </Section>
  );
}
