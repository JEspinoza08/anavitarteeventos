import { useEffect, useState } from "react";
import logo from "@/assets/logo.jpg";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#portafolio", label: "Portafolio" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2 shadow-luxe" : "py-4"
      }`}
      style={{
        backgroundColor: "var(--forest-deep)",
        borderBottom: "1px solid color-mix(in oklab, var(--gold) 25%, transparent)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Ana Vitarte Eventos"
            className="h-12 w-12 rounded-full object-cover ring-1 ring-[color:var(--gold)]/60"
          />
          <div className="leading-tight">
            <div className="font-display text-cream text-xl tracking-wide-2">Ana Vitarte</div>
            <div className="text-[10px] text-gold tracking-luxe uppercase">Eventos · Lima</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-[12px] uppercase tracking-wide-2 text-cream/85 hover:text-gold transition-colors py-2"
            >
              <span>{l.label}</span>
              <span className="absolute left-0 right-0 -bottom-0.5 mx-auto h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/51994069842?text=Hola%20Ana,%20quiero%20información%20sobre%20mis%20eventos"
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 border border-gold/60 text-gold text-[11px] tracking-luxe uppercase hover:bg-gold hover:text-forest-deep transition-all duration-500"
          style={{ color: "var(--gold)" }}
        >
          Reservar Cita
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-cream p-2"
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-px w-6 bg-current transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-px w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-6 bg-current transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-[600px]" : "max-h-0"
        }`}
        style={{ backgroundColor: "var(--forest-deep)" }}
      >
        <nav className="px-6 py-6 flex flex-col gap-5 border-t border-gold/20">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-cream/90 text-sm tracking-wide-2 uppercase hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/51994069842"
            className="mt-2 inline-flex justify-center px-5 py-3 border border-gold/60 text-gold text-[11px] tracking-luxe uppercase"
          >
            Reservar Cita
          </a>
        </nav>
      </div>
    </header>
  );
}
