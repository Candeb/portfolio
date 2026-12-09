import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { navItems, profile } from "@/content/site";
import { SlideLink } from "@/components/ui/SlideLink";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    function onChange() {
      if (desktop.matches) setOpen(false);
    }
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 ${open ? "text-wine" : "text-white mix-blend-difference"}`}
      >
        <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 md:px-8">
          <NavLink
            to="/"
            end
            onClick={() => setOpen(false)}
            className="font-display text-2xl uppercase leading-none tracking-wide"
          >
            {profile.name}
          </NavLink>

          <nav aria-label="Principal" className="hidden items-center gap-8 text-[11px] md:flex">
            {navItems.map((item) => (
              <SlideLink key={item.to} to={item.to} end={item.to === "/"}>
                {item.label}
              </SlideLink>
            ))}
          </nav>

          <button
            type="button"
            className="relative h-5 w-8 md:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((current) => !current)}
          >
            <span
              className={`absolute left-0 h-0.5 w-full bg-current transition-transform duration-300 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-1"}`}
            />
            <span
              className={`absolute left-0 h-0.5 w-full bg-current transition-transform duration-300 ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-1"}`}
            />
          </button>
        </div>
      </header>

      <div
        id="menu-movil"
        inert={open ? undefined : true}
        className={`fixed inset-0 z-40 bg-blush text-wine md:hidden ${open ? "visible" : "invisible"}`}
      >
        <nav aria-label="Móvil" className="flex h-full flex-col justify-center px-5 pt-16">
          <ul>
            {navItems.map((item, index) => (
              <li key={item.to} className="overflow-hidden border-t border-wine/15">
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setOpen(false)}
                  className={`block py-3 font-display text-5xl uppercase leading-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-accent ${open ? "translate-y-0" : "translate-y-full"}`}
                  style={{ transitionDelay: open ? `${120 + index * 70}ms` : "0ms" }}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
