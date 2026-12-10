import { ContactForm } from "@/components/contact/ContactForm";
import { FlowerRow } from "@/components/ui/Flower";
import { PageHeader } from "@/components/ui/PageHeader";
import { profile, socialLinks } from "@/content/site";
import { usePageTitle } from "@/hooks/usePageTitle";

export function ContactPage() {
  usePageTitle("Contacto");

  return (
    <>
      <PageHeader label="Contacto" title="Hablemos" tone="orange">
        Contame qué hay que construir, para quién y en qué punto está. Si todavía es una idea, también sirve.
      </PageHeader>

      <div className="mx-auto w-full max-w-6xl px-5 pt-14 pb-14 md:px-8 md:pb-20">
        <FlowerRow start={7} />
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:pb-6">
        <aside>
          <p className="text-sm leading-relaxed text-muted">
            También podés escribir directo. Estos datos salen de <span className="text-ink">src/content/site.ts</span>.
          </p>
          <a href={`mailto:${profile.email}`} className="mt-6 inline-block text-lg font-medium hover:text-accent">
            {profile.email}
          </a>
          <ul className="mt-6 grid gap-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-muted hover:text-ink"
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
        <ContactForm />
        </div>
      </div>
    </>
  );
}
