import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="inicio" className="relative h-screen min-h-[680px] w-full overflow-hidden">
      <img
        src={hero}
        alt="Boda elegante al atardecer organizada por Ana Vitarte Eventos en Lima"
        className="absolute inset-0 h-full w-full object-cover animate-ken-burns"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="gold-divider text-[11px] tracking-luxe uppercase mb-8 animate-float-soft">
          <span>Wedding Planner · Lima, Perú</span>
        </p>
        <h1 className="font-display text-cream text-5xl md:text-7xl lg:text-8xl leading-[1.05] max-w-5xl text-balance">
          Diseñamos bodas que se sienten
          <span className="block italic text-gold-gradient">eternas.</span>
        </h1>
        <p className="mt-8 max-w-xl text-cream/85 text-base md:text-lg font-light leading-relaxed">
          Producción integral de bodas y eventos boutique en Lima.
          Una estética cuidada, una emoción que permanece.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contacto"
            className="px-8 py-4 bg-gold-gradient text-forest-deep text-[11px] tracking-luxe uppercase font-medium hover:scale-105 transition-transform duration-500 shadow-luxe"
            style={{ color: "var(--forest-deep)" }}
          >
            Agenda tu cita privada
          </a>
          <a
            href="#portafolio"
            className="px-8 py-4 border border-cream/40 text-cream text-[11px] tracking-luxe uppercase hover:border-gold hover:text-gold transition-all duration-500"
          >
            Ver portafolio
          </a>
        </div>

        <a
          href="#nosotros"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cream/70 text-[10px] tracking-luxe uppercase flex flex-col items-center gap-2"
        >
          Descubre
          <span className="h-12 w-px bg-gradient-to-b from-gold to-transparent animate-pulse" />
        </a>
      </div>
    </section>
  );
}
