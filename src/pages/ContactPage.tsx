import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { profile, socialLinks } from "@/content/site";
import { usePageTitle } from "@/hooks/usePageTitle";

export function ContactPage() {
  usePageTitle("Contacto");

  return (
    <>
      <PageHeader label="Contacto" title="Hablemos">
        Contame qué hay que construir, para quién y en qué punto está. Si todavía es una idea, también sirve.
      </PageHeader>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-20">
        <aside>
          <p className="text-sm leading-relaxed text-muted">
            También podés escribir directo. Estos datos salen de <span className="text-ink">src/content/site.ts</span>.
          </p>
          <a href={`mailto:${profile.email}`} className="mt-6 inline-block font-display text-2xl uppercase leading-none hover:text-accent">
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
    </>
  );
}
