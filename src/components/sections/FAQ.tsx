import { useState } from "react";
import { Reveal } from "@/components/Reveal";

const faqs = [
  {
    q: "¿Con cuánta anticipación debo reservar?",
    a: "Recomendamos reservar entre 8 y 12 meses antes de la fecha del evento, especialmente para bodas en temporada alta (octubre a marzo). Eventos íntimos y corporativos pueden coordinarse en menor tiempo.",
  },
  {
    q: "¿Trabajan eventos fuera de Lima?",
    a: "Sí, producimos bodas destino en Cusco, Paracas, Asia, Tarapoto y otros destinos del Perú. Coordinamos la logística completa para ti y tus invitados.",
  },
  {
    q: "¿Ofrecen una reunión inicial sin compromiso?",
    a: "Por supuesto. Agendamos una cita privada (presencial o virtual) para escuchar tu visión y construir una propuesta personalizada sin costo.",
  },
  {
    q: "¿Qué incluye la producción integral?",
    a: "Diseño conceptual, dirección artística, gestión de proveedores, cronograma, decoración, catering, mobiliario, iluminación, coordinación del día y un equipo dedicado durante todo el evento.",
  },
  {
    q: "¿Puedo personalizar los paquetes?",
    a: "Todo lo que hacemos es a medida. Adaptamos los servicios a tu estilo, presupuesto y número de invitados.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 md:py-40 bg-cream">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <Reveal>
            <p className="gold-divider text-[11px] tracking-luxe uppercase text-forest mx-auto">
              <span>Preguntas frecuentes</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-4xl md:text-6xl text-forest-deep leading-tight">
              Antes de
              <span className="italic text-gold"> empezar a soñar.</span>
            </h2>
          </Reveal>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 60}>
                <div className="border-b border-border">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                  >
                    <span className="font-display text-xl md:text-2xl text-forest-deep group-hover:text-gold transition">
                      {f.q}
                    </span>
                    <span className={`text-gold text-2xl transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      isOpen ? "max-h-60 pb-6" : "max-h-0"
                    }`}
                  >
                    <p className="text-muted-foreground font-light leading-relaxed pr-12">{f.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
