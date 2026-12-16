import { aboutParagraphs, education, experience } from "@/content/site";
import { Portrait } from "@/components/about/Portrait";
import { SkillGrid } from "@/components/skills/SkillGrid";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { usePageTitle } from "@/hooks/usePageTitle";

export function AboutPage() {
  usePageTitle("Sobre mí");

  return (
    <>
      <header className="band-light relative min-h-[28rem] overflow-hidden bg-mint md:min-h-[33rem]">
        <div className="mx-auto grid h-full min-h-[28rem] w-full max-w-6xl items-stretch gap-2 px-5 md:min-h-[33rem] md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center pt-28 pb-0 lg:py-32">
            <SectionLabel>El contexto detrás del código</SectionLabel>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl">
              Hola, soy Candela
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Programando encontré un espacio donde puedo combinar la lógica y la creatividad: imaginar, investigar, probar y transformar ideas en algo real. 
            </p>
          </div>
          <Portrait />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-16 px-5 py-14 md:px-8 md:py-20">
        <div>
          <div className="grid max-w-3xl gap-5 text-lg leading-relaxed text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <section>
          <h2 className="text-sm font-medium text-accent">Experiencia</h2>
          <ol className="mt-6 divide-y divide-line border-y border-line">
            {experience.map((item) => (
              <li key={`${item.period}-${item.place}`} className="grid gap-2 py-6 md:grid-cols-[180px_1fr]">
                <p className="text-sm text-faint">{item.period}</p>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{item.role}</h3>
                  <p className="mt-1 text-sm text-muted">{item.place}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-sm font-medium text-accent">Formación</h2>
          <ul className="mt-6 grid gap-4">
            {education.map((item) => (
              <li key={item.title} className="flex flex-col gap-1 border-l border-line pl-4 lg:flex-row lg:items-baseline lg:justify-between">
                <p className="font-medium">
                  {item.title}
                  <span className="text-muted"> · {item.place}</span>
                </p>
                <p className="text-sm text-faint">{item.period}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-sm font-medium text-accent">Herramientas</h2>
          <div className="mt-6">
            <SkillGrid />
          </div>
        </section>
      </div>
    </>
  );
}
