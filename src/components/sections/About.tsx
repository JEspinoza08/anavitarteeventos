import about from "@/assets/about.jpg";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="nosotros" className="py-28 md:py-40 bg-cream">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <Reveal className="image-card shadow-luxe">
          <img
            src={about}
            alt="Ana Vitarte — directora y wedding planner"
            loading="lazy"
            className="w-full h-[640px] object-cover"
            width={1200}
            height={1500}
          />
        </Reveal>

        <div className="space-y-8">
          <Reveal>
            <p className="gold-divider text-[11px] tracking-luxe uppercase text-forest">
              <span>Nuestra esencia</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display text-4xl md:text-6xl leading-tight text-forest-deep">
              El arte de crear
              <span className="block italic text-gold">momentos irrepetibles.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="text-muted-foreground text-lg leading-relaxed font-light">
              Ana Vitarte Eventos nace de la pasión por convertir el amor en una experiencia
              cinematográfica. Con más de una década diseñando bodas boutique y eventos privados
              en Lima, cuidamos cada detalle —desde la flor hasta el último brindis— para que tu
              día sea fiel a quienes son.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="text-muted-foreground text-lg leading-relaxed font-light">
              Trabajamos con un círculo selecto de proveedores, dirigimos con sensibilidad y
              ejecutamos con precisión. El resultado: eventos elegantes, íntimos y
              profundamente emocionales.
            </p>
          </Reveal>

          <Reveal delay={320} className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
            {[
              { n: "12+", l: "Años de experiencia" },
              { n: "250+", l: "Eventos producidos" },
              { n: "100%", l: "Clientes recomendados" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl text-gold">{s.n}</div>
                <div className="text-[11px] tracking-luxe uppercase text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
