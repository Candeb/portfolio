import { profile } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function ContactCtaSection() {
  return (
    <Section id="contacto" tone="blush">
      <SectionLabel index="05">Contacto</SectionLabel>
      <h2 className="mt-4 max-w-3xl font-display text-6xl uppercase leading-[0.88] tracking-tight text-balance md:text-8xl">
        Hablemos
      </h2>
      <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-snug text-muted">
        Si tenés un producto, un equipo o una idea para ordenar, escribime. Cuanto más concreto sea
        el problema, mejor puedo responder.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-8 inline-block font-display text-3xl uppercase leading-none tracking-wide underline-offset-4 hover:text-accent md:text-5xl"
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
