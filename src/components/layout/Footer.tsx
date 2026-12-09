import { NavLink } from "react-router";
import { navItems, profile, socialLinks } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-display text-3xl uppercase leading-none tracking-wide">{profile.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{profile.role}</p>
        </div>

        <nav aria-label="Pie">
          <ul className="grid gap-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className="text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="grid gap-2">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-5 py-5 text-[11px] uppercase tracking-[0.16em] text-faint md:px-8">
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
