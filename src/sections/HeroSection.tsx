import { heroNotes, profile } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function HeroSection() {
  return (
    <section className="relative">
      <div className="mx-auto grid min-h-svh w-full max-w-6xl items-end gap-16 px-5 pt-32 pb-16 md:px-8 md:pb-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{profile.availability}</p>
          <h1 className="mt-6 max-w-3xl font-display text-5xl uppercase leading-[0.88] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-xl font-serif text-2xl italic leading-snug text-muted md:text-3xl">
            {profile.summary}
          </p>
          <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-faint">
            {profile.role} · {profile.location}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/proyectos">Ver proyectos</ButtonLink>
            <ButtonLink to="/contacto" variant="outline">
              Hablemos
            </ButtonLink>
          </div>
        </div>

        <dl className="tone-blush grid gap-8 p-6 md:p-8">
          {heroNotes.map((note) => (
            <div key={note.label}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-accent">{note.label}</dt>
              <dd className="mt-2 font-serif text-xl italic leading-snug">{note.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
