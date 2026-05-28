import { useEffect } from "react";

interface Props {
  images: { src: string; title: string }[];
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryModal({ images, index, onClose, onPrev, onNext }: Props) {
  useEffect(() => {
    if (index === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [index, onClose, onPrev, onNext]);

  if (index === null) return null;
  const img = images[index];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-blur-md"
      style={{ background: "rgba(20, 25, 15, 0.85)" }}
      onClick={onClose}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-gold border border-gold/40 h-12 w-12 flex items-center justify-center hover:bg-gold hover:text-forest-deep transition"
        aria-label="Anterior"
      >‹</button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-gold border border-gold/40 h-12 w-12 flex items-center justify-center hover:bg-gold hover:text-forest-deep transition"
        aria-label="Siguiente"
      >›</button>
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-cream text-sm tracking-luxe uppercase hover:text-gold"
        aria-label="Cerrar"
      >Cerrar ✕</button>

      <figure
        className="max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={img.src} alt={img.title} className="w-full max-h-[80vh] object-contain shadow-luxe" />
        <figcaption className="text-center mt-4 font-display text-cream text-xl">{img.title}</figcaption>
        <p className="text-center text-gold/80 text-[11px] tracking-luxe uppercase mt-1">
          {index + 1} / {images.length}
        </p>
      </figure>
    </div>
  );
}
