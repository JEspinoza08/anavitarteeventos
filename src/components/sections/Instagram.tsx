import { Reveal } from "@/components/Reveal";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";

const posts = [p2, p3, p5, p1, p6, p4];

export function Instagram() {
  return (
    <section className="py-24 md:py-32 bg-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <Reveal>
            <p className="gold-divider text-[11px] tracking-luxe uppercase text-forest mx-auto">
              <span>Instagram</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-3xl md:text-5xl text-forest-deep">
              @anavitarte<span className="italic text-gold">.eventos</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <a
              href="https://instagram.com/anavitarteeventos"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-4 text-[11px] tracking-luxe uppercase text-forest border-b border-gold/40 hover:text-gold transition"
            >
              Síguenos en Instagram →
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {posts.map((src, i) => (
            <Reveal key={i} delay={i * 50}>
              <a
                href="https://instagram.com/anavitarteeventos"
                target="_blank"
                rel="noreferrer"
                className="image-card block aspect-square shadow-luxe"
              >
                <img src={src} alt="Publicación de Instagram" loading="lazy" className="w-full h-full object-cover" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
