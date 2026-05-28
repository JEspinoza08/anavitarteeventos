import { Reveal } from "@/components/Reveal";
import { useState } from "react";

export function Contact() {
  const [form, setForm] = useState({ nombre: "", email: "", evento: "", mensaje: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola Ana, soy ${form.nombre}.%0AEmail: ${form.email}%0AEvento: ${form.evento}%0A%0A${form.mensaje}`;
    window.open(`https://wa.me/51994069842?text=${text}`, "_blank");
  };

  return (
    <section id="contacto" className="relative py-28 md:py-40" style={{ backgroundColor: "var(--forest-deep)" }}>
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24">
        <div>
          <Reveal>
            <p className="gold-divider text-[11px] tracking-luxe uppercase text-gold">
              <span>Contacto</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-4xl md:text-6xl text-cream leading-tight">
              Cuéntanos sobre
              <span className="italic text-gold-gradient"> tu evento.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-cream/70 font-light leading-relaxed max-w-md">
              Cada historia merece ser celebrada con belleza. Agenda una cita privada y comencemos a diseñar
              el día que recordarás para siempre.
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-12 space-y-5 text-cream/85">
            <div>
              <div className="text-[10px] tracking-luxe uppercase text-gold mb-1">Estudio</div>
              <div className="font-light">Av. La Encalada, Surco · Lima, Perú</div>
            </div>
            <div>
              <div className="text-[10px] tracking-luxe uppercase text-gold mb-1">Email</div>
              <a href="mailto:informes@anavitarte.com" className="font-light hover:text-gold transition">informes@anavitarte.com</a>
            </div>
            <div>
              <div className="text-[10px] tracking-luxe uppercase text-gold mb-1">WhatsApp</div>
              <a href="https://wa.me/51994069842" className="font-light hover:text-gold transition">+51 994 069 842</a>
            </div>
            <div>
              <div className="text-[10px] tracking-luxe uppercase text-gold mb-1">Horario</div>
              <div className="font-light">Lunes a Sábado · 9:00 — 19:00</div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <form
            onSubmit={submit}
            className="bg-cream/5 backdrop-blur-sm border border-gold/20 p-8 md:p-10 space-y-6"
          >
            {[
              { k: "nombre", label: "Nombre completo", type: "text" },
              { k: "email", label: "Correo electrónico", type: "email" },
              { k: "evento", label: "Tipo de evento / fecha aproximada", type: "text" },
            ].map((f) => (
              <div key={f.k}>
                <label className="block text-[10px] tracking-luxe uppercase text-gold mb-2">{f.label}</label>
                <input
                  required
                  type={f.type}
                  value={form[f.k as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                  className="w-full bg-transparent border-b border-cream/30 focus:border-gold outline-none py-3 text-cream font-light placeholder:text-cream/40 transition"
                />
              </div>
            ))}
            <div>
              <label className="block text-[10px] tracking-luxe uppercase text-gold mb-2">Mensaje</label>
              <textarea
                rows={4}
                value={form.mensaje}
                onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                className="w-full bg-transparent border-b border-cream/30 focus:border-gold outline-none py-3 text-cream font-light resize-none transition"
              />
            </div>
            <button
              type="submit"
              className="w-full mt-4 py-4 bg-gold-gradient text-forest-deep text-[11px] tracking-luxe uppercase font-medium hover:scale-[1.02] transition-transform duration-500"
              style={{ color: "var(--forest-deep)" }}
            >
              Enviar por WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
