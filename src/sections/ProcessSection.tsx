import { processSteps } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ProcessSection() {
  return (
    <Section id="proceso">
      <SectionLabel index="02">Proceso</SectionLabel>
      <h2 className="mt-4 max-w-3xl font-display text-5xl uppercase leading-[0.88] tracking-tight text-balance md:text-7xl">
        Cómo se construye
      </h2>
      <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-snug text-muted">
        El mismo recorrido, cada vez: de la idea a algo que una persona puede usar.
      </p>

      <ol className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step) => (
          <li key={step.number}>
            <p className="font-display text-5xl leading-none text-accent">{step.number}</p>
            <h3 className="mt-5 font-display text-3xl uppercase leading-none">{step.title}</h3>
            <p className="mt-3 font-serif text-lg italic leading-snug text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
