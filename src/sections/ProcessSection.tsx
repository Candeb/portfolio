import { processSteps } from "@/content/site";
import { FlowerRow } from "@/components/ui/Flower";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ProcessSection() {
  return (
    <Section id="proceso" tone="orange">
      <FlowerRow start={3} />
      <div className="flex items-end justify-between gap-6">
        <SectionLabel index="02">Proceso</SectionLabel>
      </div>
      <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
        Cómo se construye
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        El mismo recorrido, cada vez: de la idea a algo que una persona puede usar.
      </p>

      <ol className="steps mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step) => (
          <li key={step.number} className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="step-no font-display text-3xl font-semibold leading-none">{step.number}</p>
            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
