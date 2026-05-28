import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { GalleryModal } from "@/components/GalleryModal";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";

const images = [
  { src: p3, title: "Ceremonia en Jardín · Asia" },
  { src: p1, title: "Banquete Íntimo · La Molina" },
  { src: p2, title: "Novia en Casa Hacienda" },
  { src: p5, title: "Recepción bajo las estrellas" },
  { src: p4, title: "Cena de autor · Cinco tiempos" },
  { src: p6, title: "Gala Corporativa · Miraflores" },
];

export function Portfolio() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="portafolio" className="py-28 md:py-40 bg-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <Reveal>
              <p className="gold-divider text-[11px] tracking-luxe uppercase text-forest">
                <span>Portafolio</span>
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-4xl md:text-6xl text-forest-deep leading-tight">
                Historias que firmamos
                <span className="italic text-gold"> con flores y luz.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="max-w-sm text-muted-foreground font-light">
              Una selección de bodas y eventos producidos en los rincones más bellos del Perú.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {images.map((img, i) => {
            // editorial asymmetric layout
            const spans = [
              "col-span-12 md:col-span-7 row-span-2 aspect-[4/3]",
              "col-span-6 md:col-span-5 aspect-square",
              "col-span-6 md:col-span-5 aspect-square",
              "col-span-12 md:col-span-5 aspect-[4/5]",
              "col-span-6 md:col-span-4 aspect-[3/4]",
              "col-span-6 md:col-span-3 aspect-[3/4]",
            ];
            return (
              <Reveal key={img.title} delay={i * 60} className={spans[i]}>
                <button
                  onClick={() => setOpenIdx(i)}
                  className="image-card group block w-full h-full relative shadow-luxe"
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 text-left">
                    <p className="text-gold text-[10px] tracking-luxe uppercase mb-1">Ver galería</p>
                    <h3 className="font-display text-cream text-xl md:text-2xl">{img.title}</h3>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <GalleryModal
        images={images}
        index={openIdx}
        onClose={() => setOpenIdx(null)}
        onPrev={() => setOpenIdx((i) => (i === null ? null : (i - 1 + images.length) % images.length))}
        onNext={() => setOpenIdx((i) => (i === null ? null : (i + 1) % images.length))}
      />
    </section>
  );
}
