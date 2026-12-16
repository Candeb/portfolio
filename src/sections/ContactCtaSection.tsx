import { profile } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FlowerRow } from "@/components/ui/Flower";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ContactCtaSection() {
  return (
    <Section id="contacto" tone="orange">
      <FlowerRow start={8} />
      <div className="flex items-center gap-3">
        <SectionLabel index="05">Contacto</SectionLabel>
      </div>
      <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl">
        Hablemos
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Si tenés un producto, un equipo o una idea para ordenar, escribime. Cuanto más concreto sea
        el problema, mejor puedo responder.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-8 block max-w-full font-display text-xl font-semibold tracking-tight break-words underline-offset-4 hover:text-accent sm:text-2xl md:text-3xl"
      >
        {profile.email}
      </a>
      <div className="mt-8">
        <ButtonLink to="/contacto" variant="outline">
          Ir al formulario
        </ButtonLink>
      </div>
    </Section>
  );
}
