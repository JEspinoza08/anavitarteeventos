import { Reveal } from "@/components/Reveal";

const services = [
  {
    n: "01",
    title: "Wedding Planning",
    desc: "Producción integral de bodas: concepto, diseño, logística y dirección artística para una experiencia impecable de inicio a fin.",
  },
  {
    n: "02",
    title: "Catering & Banquetes",
    desc: "Menús de autor, maridajes y servicio de alta cocina con chefs aliados. Una experiencia gastronómica memorable para cada invitado.",
  },
  {
    n: "03",
    title: "Decoración de Eventos",
    desc: "Ambientaciones florales, mobiliario boutique e iluminación cinematográfica diseñados a medida de tu historia.",
  },
  {
    n: "04",
    title: "Eventos Corporativos",
    desc: "Galas, lanzamientos y experiencias de marca producidos con la misma sensibilidad estética y precisión operativa.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="py-28 md:py-40 relative" style={{ backgroundColor: "var(--forest-deep)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <Reveal>
            <p className="gold-divider text-[11px] tracking-luxe uppercase text-gold mx-auto">
              <span>Servicios</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-4xl md:text-6xl text-cream leading-tight">
              Producción a la medida de
              <span className="italic text-gold-gradient"> tu historia.</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-gold/20">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 80}
              className="group p-10 md:p-14 transition-all duration-700 hover:bg-forest"
              // background applied via inline style for token usage
            >
              <div style={{ backgroundColor: "var(--forest-deep)" }} className="-m-10 md:-m-14 p-10 md:p-14 h-full transition-colors duration-700 group-hover:bg-[color:var(--forest)]">
                <div className="flex items-baseline gap-4 text-gold">
                  <span className="font-display text-2xl">{s.n}</span>
                  <span className="h-px flex-1 bg-gold/30" />
                </div>
                <h3 className="mt-8 font-display text-3xl md:text-4xl text-cream">{s.title}</h3>
                <p className="mt-5 text-cream/70 leading-relaxed font-light">{s.desc}</p>
                <a
                  href="#contacto"
                  className="inline-block mt-8 text-gold text-[11px] tracking-luxe uppercase border-b border-gold/40 pb-1 hover:border-gold transition"
                >
                  Solicitar propuesta
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
