import { aboutParagraphs, education, experience } from "@/content/site";
import { SkillGrid } from "@/components/skills/SkillGrid";
import { FlowerRow } from "@/components/ui/Flower";
import { PageHeader } from "@/components/ui/PageHeader";
import { usePageTitle } from "@/hooks/usePageTitle";

export function AboutPage() {
  usePageTitle("Sobre mí");

  return (
    <>
      <PageHeader label="Sobre mí" title="El contexto detrás del código" tone="mint">
        Una página aparte para lo que no entra en la landing: trayectoria, formación y la forma de
        trabajo.
      </PageHeader>

      <div className="mx-auto grid w-full max-w-6xl gap-16 px-5 py-14 md:px-8 md:py-20">
        <div>
          <FlowerRow start={5} />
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
              <li key={item.title} className="flex flex-col gap-1 border-l border-line pl-4 md:flex-row md:items-baseline md:justify-between">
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
