import { SkillGrid } from "@/components/skills/SkillGrid";
import { FlowerRow } from "@/components/ui/Flower";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function SkillsSection() {
  return (
    <Section id="habilidades" tone="ink">
      <FlowerRow start={2} />
      <div className="band-dark">
        <div className="flex items-center gap-3">
          <SectionLabel index="04">Aporte</SectionLabel>
        </div>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
          Cómo puedo sumar a un producto
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          No es una lista para decorar el CV. Es el recorte de herramientas con las que puedo llevar
          una idea hasta una versión usable.
        </p>
      </div>
      <div className="mt-12">
        <SkillGrid />
      </div>
    </Section>
  );
}
