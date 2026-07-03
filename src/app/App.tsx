import { useState, useEffect } from "react";
import { Menu, X, MapPin, Phone, Clock, Instagram, Sparkles, Star, ChevronRight, ArrowRight } from "lucide-react";
import logoImage from "@/imports/image.png";

type Page = "home" | "servicios";

const BOOKING_URL = "https://www.treatwell.es/establecimiento/glow-up-beauty-zone/";
const INSTAGRAM_URL = "https://www.instagram.com/glow_up_beautyzone/profilecard/?igsh=bmxyY243bmZ1Z2Ni";

const IMGS = {
  heroEye: "https://images.unsplash.com/photo-1715195060250-b321e5cd5171?w=1400&h=900&fit=crop&auto=format",
  nailsSalon: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&h=600&fit=crop&auto=format",
  nailsPink: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800&h=600&fit=crop&auto=format",
  nailsHands: "https://images.unsplash.com/photo-1659391542239-9648f307c0b1?w=800&h=600&fit=crop&auto=format",
  spaTreatment: "https://images.unsplash.com/photo-1683408640631-2c99fff964d7?w=800&h=600&fit=crop&auto=format",
  salonInterior: "https://images.unsplash.com/photo-1595871151608-bc7abd1caca3?w=800&h=600&fit=crop&auto=format",
  womanMakeup: "https://images.unsplash.com/photo-1541088254193-0d6d787da995?w=800&h=1000&fit=crop&auto=format",
  salonTeam: "https://images.unsplash.com/photo-1559185590-879c66a55254?w=800&h=600&fit=crop&auto=format",
};

// ── Header ────────────────────────────────────────────────────────────────────

function Header({ currentPage, onNavigate }: { currentPage: Page; onNavigate: (p: Page) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks: { label: string; page: Page }[] = [
    { label: "Inicio", page: "home" },
    { label: "Servicios", page: "servicios" },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm shadow-pink-100" : "bg-white/90 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 sm:h-20">
          {/* Left: salon name */}
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-3 group"
          >
            <img
              src={logoImage}
              alt="Glow Up Beauty Zone"
              className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl object-cover"
            />
            <div className="hidden sm:block">
              <span
                className="text-lg font-bold tracking-wide"
                style={{ fontFamily: "'Playfair Display', serif", color: "#e8187a" }}
              >
                GLOW UP
              </span>
              <span
                className="block text-[10px] uppercase tracking-[0.25em] text-foreground/60"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Beauty Zone
              </span>
            </div>
          </button>

          {/* Desktop nav (hidden on mobile per brief — hamburger always shown) */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`text-sm tracking-wide transition-colors duration-200 ${
                  currentPage === link.page
                    ? "text-primary font-semibold"
                    : "text-foreground/70 hover:text-primary"
                }`}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-md hover:shadow-pink-200"
              style={{ background: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
            >
              Reservar cita
            </a>
          </nav>

          {/* Right: hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-xl text-foreground/80 hover:text-primary hover:bg-pink-50 transition-colors"
            aria-label="Menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile / slide-in menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 ${menuOpen ? "visible" : "invisible"}`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        {/* Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6 pt-20">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => handleNav(link.page)}
                  className={`text-left px-4 py-3 rounded-xl text-base transition-colors duration-200 ${
                    currentPage === link.page
                      ? "bg-pink-50 text-primary font-semibold"
                      : "text-foreground/70 hover:bg-pink-50 hover:text-primary"
                  }`}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="mt-6 pt-6 border-t border-border">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-5 py-3 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
                style={{ background: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
              >
                Reservar cita
              </a>
            </div>

            <div className="mt-8 space-y-3 text-sm text-foreground/60" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-primary" />
                <span>Calle Parque Vosa, 10<br />28933 Móstoles, Madrid</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="shrink-0 text-primary" />
                <a href="tel:624508950">624 50 89 50</a>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="shrink-0 text-primary" />
                <span>Lun – Sáb · 10:00–20:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <footer style={{ background: "#2c1f28" }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logoImage} alt="Glow Up" className="h-12 w-12 rounded-xl object-cover" />
            <div>
              <p className="text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#e8187a" }}>
                GLOW UP
              </p>
              <p className="text-xs tracking-[0.2em] text-white/50 uppercase">Beauty Zone</p>
            </div>
          </div>
          <p className="text-sm text-white/60 leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Tu espacio de belleza en Móstoles. Especialistas en lifting de pestañas, uñas y depilación.
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-sm font-medium transition-colors hover:text-pink-400"
            style={{ color: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
          >
            <Instagram size={18} />
            @glow_up_beautyzone
          </a>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Páginas
          </p>
          <nav className="flex flex-col gap-2">
            {(["home", "servicios"] as Page[]).map((page) => (
              <button
                key={page}
                onClick={() => { onNavigate(page); window.scrollTo({ top: 0 }); }}
                className="text-left text-sm text-white/60 hover:text-white transition-colors capitalize"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {page === "home" ? "Inicio" : page.charAt(0).toUpperCase() + page.slice(1)}
              </button>
            ))}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium transition-colors hover:text-pink-400"
              style={{ color: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
            >
              Reservar cita →
            </a>
          </nav>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Contacto
          </p>
          <div className="space-y-3 text-sm text-white/60" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            <div className="flex items-start gap-3">
              <MapPin size={15} className="mt-0.5 shrink-0 text-pink-400" />
              <span>Calle Parque Vosa, 10<br />28933 Móstoles, Madrid</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={15} className="shrink-0 text-pink-400" />
              <a href="tel:624508950" className="hover:text-white transition-colors">624 50 89 50</a>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={15} className="mt-0.5 shrink-0 text-pink-400" />
              <div>
                <p>Lunes – Sábado</p>
                <p>10:00 – 20:00</p>
                <p className="text-white/40 mt-0.5">Domingos cerrado</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="text-center text-xs text-white/30" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          © 2025 Glow Up Beauty Zone · Móstoles, Madrid
        </p>
      </div>
    </footer>
  );
}

// ── Shared components ─────────────────────────────────────────────────────────

function BookButton({ label = "Reservar", variant = "primary" }: { label?: string; variant?: "primary" | "outline" }) {
  if (variant === "outline") {
    return (
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-all duration-200 hover:text-white hover:shadow-md hover:shadow-pink-200"
        style={{
          borderColor: "#e8187a",
          color: "#e8187a",
          fontFamily: "'DM Sans', sans-serif",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#e8187a"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
      >
        {label}
      </a>
    );
  }
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:shadow-pink-300/40 active:scale-95"
      style={{ background: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
    >
      {label}
      <ArrowRight size={15} />
    </a>
  );
}

// ── Home Page ─────────────────────────────────────────────────────────────────

function HomePage({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMGS.heroEye}
            alt="Mirada realzada con lifting de pestañas"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(44,31,40,0.82) 40%, rgba(232,24,122,0.18) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16">
          <div className="max-w-xl">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6 tracking-widest uppercase"
              style={{
                background: "rgba(232,24,122,0.2)",
                color: "#ffb3d9",
                fontFamily: "'DM Sans', sans-serif",
                border: "1px solid rgba(232,24,122,0.35)",
              }}
            >
              <Sparkles size={12} />
              Salón de belleza · Móstoles
            </span>

            <h1
              className="text-white leading-tight mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                fontWeight: 700,
                lineHeight: 1.1,
              }}
            >
              Descubre una{" "}
              <em
                style={{ color: "#ff6bbb", fontStyle: "italic" }}
              >
                mirada más realzada
              </em>
            </h1>

            <p
              className="text-white/75 mb-8 leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem" }}
            >
              Lifting de pestañas, uñas de ensueño y depilación impecable. Tu belleza natural, elevada.
            </p>

            <div className="flex flex-wrap gap-3">
              <BookButton label="Reserva tu cita" />
              <button
                onClick={() => { onNavigate("servicios"); window.scrollTo({ top: 0 }); }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white/90 transition-all duration-200 hover:text-white hover:bg-white/10"
                style={{
                  border: "1px solid rgba(255,255,255,0.25)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Ver servicios
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
          <div className="w-px h-8 bg-white/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span
            className="text-xs uppercase tracking-[0.3em] font-medium mb-3 block"
            style={{ color: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
          >
            Nuestros servicios
          </span>
          <h2
            className="text-foreground"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 600,
              lineHeight: 1.2,
            }}
          >
            Todo lo que tu belleza merece
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              img: IMGS.heroEye,
              title: "Lifting de Pestañas",
              desc: "Realza tu mirada de forma natural y duradera. Sin extensiones, sin mantenimiento diario.",
              tag: "Tendencia",
            },
            {
              img: IMGS.nailsPink,
              title: "Uñas",
              desc: "Manicura, pedicura, gel, acrílico y nail art. Las manos más bonitas para cada ocasión.",
              tag: "Top ventas",
            },
            {
              img: IMGS.spaTreatment,
              title: "Depilación",
              desc: "Métodos profesionales para una piel suave y libre de vello. Resultados duraderos.",
              tag: "Profesional",
            },
          ].map((svc, i) => (
            <div
              key={i}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ background: "#fff", boxShadow: "0 2px 20px rgba(232,24,122,0.08)" }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={svc.img}
                  alt={svc.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ background: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
                >
                  {svc.tag}
                </span>
              </div>
              <div className="p-5">
                <h3
                  className="text-lg font-semibold mb-2 text-foreground"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {svc.title}
                </h3>
                <p
                  className="text-sm text-foreground/60 leading-relaxed mb-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {svc.desc}
                </p>
                <BookButton label="Reservar" variant="outline" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner – Lashes */}
      <section
        className="py-20 px-6 overflow-hidden relative"
        style={{ background: "#2c1f28" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 70% 50%, #e8187a 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <span
              className="text-xs uppercase tracking-[0.3em] font-medium mb-4 block"
              style={{ color: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
            >
              Lifting de Pestañas
            </span>
            <h2
              className="text-white mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.15,
              }}
            >
              Tu mirada,{" "}
              <em style={{ color: "#ff6bbb", fontStyle: "italic" }}>reinventada</em>
            </h2>
            <p
              className="text-white/65 mb-8 max-w-md leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              El lifting de pestañas levanta y riza tus pestañas naturales, consiguiendo una mirada más grande y expresiva que dura hasta 8 semanas. Sin máscara de pestañas, sin esfuerzo.
            </p>
            <div className="flex flex-wrap gap-4">
              <BookButton label="Quiero este look" />
              <button
                onClick={() => { onNavigate("servicios"); window.scrollTo({ top: 0 }); }}
                className="text-sm font-medium transition-colors hover:text-white/90"
                style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans', sans-serif" }}
              >
                Ver todos los servicios →
              </button>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div
                className="absolute -inset-3 rounded-3xl opacity-30 blur-2xl"
                style={{ background: "#e8187a" }}
              />
              <img
                src={IMGS.heroEye}
                alt="Lifting de pestañas resultado"
                className="relative w-full rounded-3xl object-cover"
                style={{ aspectRatio: "4/3" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner – Nails */}
      <section className="py-20 px-6" style={{ background: "#fdf0f6" }}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-12">
          <div className="flex-1">
            <span
              className="text-xs uppercase tracking-[0.3em] font-medium mb-4 block"
              style={{ color: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
            >
              Nail Art · Manicura · Gel
            </span>
            <h2
              className="text-foreground mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.15,
              }}
            >
              Unas uñas perfectas,{" "}
              <em style={{ color: "#e8187a", fontStyle: "italic" }}>siempre</em>
            </h2>
            <p
              className="text-foreground/60 mb-8 max-w-md leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Desde la manicura más clásica hasta el nail art más elaborado. Utilizamos productos de primera calidad para que tu manicura dure más y luzca impecable.
            </p>
            <BookButton label="Reserva tu manicura" />
          </div>
          <div className="flex-1 grid grid-cols-2 gap-3">
            <img
              src={IMGS.nailsPink}
              alt="Uñas rosas"
              className="rounded-2xl object-cover w-full h-52"
            />
            <img
              src={IMGS.nailsHands}
              alt="Uñas pintadas"
              className="rounded-2xl object-cover w-full h-52 mt-6"
            />
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] font-medium mb-3"
            style={{ color: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
          >
            <Instagram size={14} />
            @glow_up_beautyzone
          </a>
          <h2
            className="text-foreground"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.4rem)",
              fontWeight: 600,
            }}
          >
            Síguenos en Instagram
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { img: IMGS.nailsSalon, alt: "Sesión de manicura en salón" },
            { img: IMGS.heroEye, alt: "Lifting de pestañas resultado" },
            { img: IMGS.nailsPink, alt: "Uñas rosas brillantes" },
            { img: IMGS.spaTreatment, alt: "Tratamiento spa" },
            { img: IMGS.nailsHands, alt: "Manos con manicura" },
            { img: IMGS.salonInterior, alt: "Interior del salón" },
          ].map((item, i) => (
            <a
              key={i}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block rounded-xl overflow-hidden aspect-square bg-pink-50"
            >
              <img
                src={item.img}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
                <Instagram
                  size={24}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border-2 transition-all duration-200 hover:text-white hover:bg-primary hover:border-primary"
            style={{
              borderColor: "#e8187a",
              color: "#e8187a",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <Instagram size={15} />
            Ver más en Instagram
          </a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6" style={{ background: "#fff" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2
              className="text-foreground"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                fontWeight: 600,
              }}
            >
              Lo que dicen nuestras clientas
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                name: "María G.",
                text: "El lifting de pestañas me cambió la vida. Llevo 3 meses yendo y nunca volvería a las extensiones. Quedé encantada.",
                stars: 5,
              },
              {
                name: "Laura M.",
                text: "Las uñas me duraron más de 3 semanas perfectas. El nail art es una pasada y el trato es increíble.",
                stars: 5,
              },
              {
                name: "Ana R.",
                text: "Salón muy limpio, profesionales de verdad. La depilación con hilo es rapidísima y el resultado perfecto.",
                stars: 5,
              },
            ].map((t, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl"
                style={{ background: "#fdf0f6", border: "1px solid rgba(232,24,122,0.1)" }}
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={14} fill="#e8187a" className="text-primary" />
                  ))}
                </div>
                <p
                  className="text-sm leading-relaxed text-foreground/70 mb-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  "{t.text}"
                </p>
                <p
                  className="text-sm font-semibold text-foreground"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-20 px-6 text-center"
        style={{
          background: "linear-gradient(135deg, #e8187a 0%, #c4116a 100%)",
        }}
      >
        <Sparkles size={28} className="mx-auto mb-4 text-white/60" />
        <h2
          className="text-white mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            fontWeight: 700,
          }}
        >
          ¿Lista para brillar?
        </h2>
        <p
          className="text-white/80 mb-8 max-w-md mx-auto"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Reserva tu cita en Glow Up Beauty Zone y deja que cuidemos de ti.
        </p>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-primary bg-white transition-all duration-200 hover:shadow-xl hover:shadow-pink-900/30 active:scale-95"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Reservar ahora
          <ArrowRight size={16} />
        </a>
      </section>
    </main>
  );
}

// ── Servicios Page ─────────────────────────────────────────────────────────────

type ServiceItem = { name: string; price: string; desc: string };
type ServiceGroup = { group: string; img: string; imgAlt: string; items: ServiceItem[] };

const SERVICES: ServiceGroup[] = [
  {
    group: "Lifting de Pestañas",
    img: IMGS.heroEye,
    imgAlt: "Lifting de pestañas resultado",
    items: [
      { name: "Lifting clásico", price: "35€", desc: "Rizado y levantamiento de pestañas naturales. Duración hasta 8 semanas." },
      { name: "Lifting con tinte", price: "45€", desc: "Lifting + tinte de pestañas para una mirada más intensa y definida." },
      { name: "Brow Lamination", price: "40€", desc: "Laminado de cejas para conseguir unas cejas definidas y ordenadas durante semanas." },
      { name: "Lifting + Brow Lamination", price: "70€", desc: "El pack completo para realzar toda tu mirada de una sola vez." },
    ],
  },
  {
    group: "Uñas",
    img: IMGS.nailsPink,
    imgAlt: "Manicura y nail art",
    items: [
      { name: "Manicura clásica", price: "20€", desc: "Limado, cutículas, hidratación y esmalte tradicional." },
      { name: "Manicura en gel", price: "30€", desc: "Acabado perfecto y brillante que dura hasta 3 semanas sin astillarse." },
      { name: "Pedicura clásica", price: "25€", desc: "Cuidado completo de los pies con esmalte a elegir." },
      { name: "Pedicura en gel", price: "35€", desc: "Pedicura con esmalte semipermanente de larga duración." },
      { name: "Nail Art", price: "Desde 5€", desc: "Diseños personalizados sobre gel o esmalte. Precio por dedo o set." },
      { name: "Reconstrucción acrílica", price: "Desde 45€", desc: "Uñas esculpidas en acrílico para mayor longitud y resistencia." },
    ],
  },
  {
    group: "Depilación",
    img: IMGS.spaTreatment,
    imgAlt: "Depilación profesional",
    items: [
      { name: "Depilación con hilo – Cejas", price: "8€", desc: "Precisión total para dar forma perfecta a tus cejas." },
      { name: "Depilación con hilo – Labio", price: "5€", desc: "Técnica ancestral de precisión, rápida e higiénica." },
      { name: "Depilación con hilo – Rostro completo", price: "18€", desc: "Cara completa: mejillas, patillas, labio y cejas." },
      { name: "Cera – Piernas completas", price: "25€", desc: "Depilación con cera caliente para una piel suave y duradera." },
      { name: "Cera – Axilas", price: "12€", desc: "Depilación de axilas con cera caliente de alta adherencia." },
      { name: "Cera – Ingles completas", price: "20€", desc: "Zona de ingles con máxima comodidad y resultados duraderos." },
      { name: "Pack zona completa", price: "Consultar", desc: "Pregúntanos por packs personalizados para zonas combinadas." },
    ],
  },
];

function ServiciosPage() {
  return (
    <main>
      {/* Page hero */}
      <section
        className="relative pt-36 pb-20 px-6 text-center overflow-hidden"
        style={{ background: "#2c1f28" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 30% 60%, #e8187a, transparent 55%)" }}
        />
        <div className="relative max-w-2xl mx-auto">
          <span
            className="text-xs uppercase tracking-[0.3em] font-medium mb-4 block"
            style={{ color: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
          >
            Glow Up Beauty Zone
          </span>
          <h1
            className="text-white mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Nuestros Servicios
          </h1>
          <p
            className="text-white/65 leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem" }}
          >
            Tratamientos profesionales para realzar tu belleza natural. Cada servicio, un cuidado exclusivo para ti.
          </p>
        </div>
      </section>

      {/* Service Groups */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">
        {SERVICES.map((group, gi) => (
          <section key={gi}>
            <div className={`flex flex-col ${gi % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-start`}>
              {/* Image */}
              <div className="lg:w-80 shrink-0">
                <div className="sticky top-24">
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src={group.img}
                      alt={group.imgAlt}
                      className="w-full h-64 lg:h-80 object-cover"
                    />
                    <div
                      className="absolute bottom-0 left-0 right-0 p-4"
                      style={{ background: "linear-gradient(to top, rgba(44,31,40,0.9), transparent)" }}
                    >
                      <h2
                        className="text-white text-xl font-bold"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {group.group}
                      </h2>
                    </div>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="flex-1 space-y-3">
                {group.items.map((item, ii) => (
                  <div
                    key={ii}
                    className="flex items-start justify-between gap-4 p-5 rounded-2xl bg-white transition-shadow hover:shadow-md hover:shadow-pink-100"
                    style={{ border: "1px solid rgba(232,24,122,0.1)" }}
                  >
                    <div className="flex-1">
                      <h3
                        className="font-semibold text-foreground mb-1"
                        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem" }}
                      >
                        {item.name}
                      </h3>
                      <p
                        className="text-sm text-foreground/55 leading-relaxed"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span
                        className="font-bold text-primary whitespace-nowrap"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {item.price}
                      </span>
                      <BookButton label="Reservar" variant="outline" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <section
        className="py-16 px-6 text-center"
        style={{ background: "#fdf0f6" }}
      >
        <h2
          className="text-foreground mb-3"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 600 }}
        >
          ¿Tienes dudas sobre qué servicio elegir?
        </h2>
        <p
          className="text-foreground/60 mb-6 max-w-sm mx-auto text-sm"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Llámanos y te asesoramos sin compromiso.
        </p>
        <a
          href="tel:624508950"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
          style={{ background: "#e8187a", fontFamily: "'DM Sans', sans-serif" }}
        >
          <Phone size={15} />
          624 50 89 50
        </a>
      </section>
    </main>
  );
}

// ── App (Router) ──────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ fontFamily: "'DM Sans', sans-serif", background: "#fdf0f6" }}
    >
      <Header currentPage={page} onNavigate={setPage} />

      <div className="flex-1">
        {page === "home" && <HomePage onNavigate={setPage} />}
        {page === "servicios" && <ServiciosPage />}
      </div>

      <Footer onNavigate={setPage} />
    </div>
  );
}
