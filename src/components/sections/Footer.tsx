import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="py-16 border-t border-gold/20" style={{ backgroundColor: "var(--forest-deep)" }}>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 items-center">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Ana Vitarte" className="h-14 w-14 rounded-full object-cover ring-1 ring-gold/40" />
          <div>
            <div className="font-display text-cream text-xl">Ana Vitarte</div>
            <div className="text-[10px] tracking-luxe uppercase text-gold">Eventos · Lima</div>
          </div>
        </div>
    
        <p className="text-center text-cream/60 text-xs tracking-wide-2 uppercase">
          © {new Date().getFullYear()} Ana Vitarte Eventos. Todos los derechos reservados.
        </p>

        <div className="flex md:justify-end gap-4 text-cream/70">
          <a href="https://instagram.com/anavitarteeventos" target="_blank" rel="noreferrer" className="hover:text-gold transition text-[11px] tracking-luxe uppercase">Instagram</a>
          <a href="https://wa.me/51994069842" target="_blank" rel="noreferrer" className="hover:text-gold transition text-[11px] tracking-luxe uppercase">WhatsApp</a>
          <a href="mailto:informes@anavitarte.com" className="hover:text-gold transition text-[11px] tracking-luxe uppercase">Email</a>
        </div>
      </div>
    </footer>
  );
}
