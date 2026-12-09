import { SkillGrid } from "@/components/skills/SkillGrid";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function SkillsSection() {
  return (
    <Section id="habilidades">
      <SectionLabel index="04">Aporte</SectionLabel>
      <h2 className="mt-4 max-w-3xl font-display text-5xl uppercase leading-[0.88] tracking-tight text-balance md:text-7xl">
        Cómo puedo sumar a un producto
      </h2>
      <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-snug text-muted">
        No es una lista para decorar el CV. Es el recorte de herramientas con las que puedo llevar
        una idea hasta una versión usable.
      </p>
      <div className="mt-12">
        <SkillGrid />
      </div>
    </Section>
  );
}
