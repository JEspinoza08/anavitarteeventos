import { Reveal } from "@/components/Reveal";

const items = [
  {
    quote:
      "Ana entendió nuestra historia desde el primer encuentro. Cada detalle del día fue exactamente como soñamos —y aún más.",
    name: "Camila & Joaquín",
    place: "Boda en Pachacámac",
  },
  {
    quote:
      "Producción impecable, sensibilidad estética única. Nuestros invitados aún recuerdan la decoración y la atención.",
    name: "Lucía & Mateo",
    place: "Boda Civil · Barranco",
  },
  {
    quote:
      "Lideró una gala corporativa para 400 invitados con una calma y precisión admirables. Volveremos a trabajar juntos.",
    name: "Renata Salazar",
    place: "Directora de Marketing",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-28 md:py-40 bg-cream">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <Reveal>
          <p className="gold-divider text-[11px] tracking-luxe uppercase text-forest mx-auto">
            <span>Testimonios</span>
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-4xl md:text-6xl text-forest-deep leading-tight">
            Lo que nuestras parejas
            <span className="italic text-gold"> recuerdan.</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {items.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 100}
              className="bg-background p-10 border border-border text-left shadow-luxe hover:border-gold transition-all duration-500"
            >
              <div className="text-gold text-5xl font-display leading-none">“</div>
              <p className="mt-4 text-foreground/85 font-light italic leading-relaxed">{t.quote}</p>
              <div className="mt-8 pt-6 border-t border-border">
                <div className="font-display text-xl text-forest-deep">{t.name}</div>
                <div className="text-[11px] tracking-luxe uppercase text-muted-foreground mt-1">
                  {t.place}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
