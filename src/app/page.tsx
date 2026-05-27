"use client";

import { useState, useEffect, useRef, useCallback, type FormEvent } from "react";
import Image from "next/image";

/* ======================================================================
   DATA & CONSTANTS
   ====================================================================== */

const WA_NUM = "34667470862";
const WA_BASE = `https://wa.me/${WA_NUM}?text=`;
const wa = (msg: string) => `${WA_BASE}${encodeURIComponent(msg)}`;

const TRUST_CARDS = [
  { icon: "search", title: "Vehiculos Seleccionados", desc: "Cada unidad es cuidadosamente seleccionada siguiendo criterios de calidad, estado y fiabilidad. No aceptamos cualquier coche." },
  { icon: "globe", title: "Importacion Profesional", desc: "Importamos directamente desde Alemania con todo el proceso documental, fiscal y administrativo cubierto." },
  { icon: "users", title: "Asesoramiento Personalizado", desc: "Atencion directa, sin intermediarios. Te ayudamos a encontrar el coche perfecto segun tus necesidades reales." },
  { icon: "banknote", title: "Ayuda con Financiacion", desc: "Te asesoramos para encontrar la mejor opcion de financiacion segun tu perfil y necesidades." },
  { icon: "wrench", title: "Vehiculos Revisados", desc: "Revision mecanica profesional completa antes de la entrega. Motor, transmision, frenos, suspension y mas." },
  { icon: "shield", title: "Garantia Incluida", desc: "Todos nuestros vehiculos se entregan con garantia para que conduzcas con total tranquilidad." },
];

const ICONS_MAP: Record<string, React.ReactNode> = {
  search: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  globe: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  users: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  banknote: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>,
  wrench: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  shield: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  check: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  clock: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  arrowRight: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  chevronDown: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>,
  star: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
};

const VEHICLES = [
  {
    id: "golf-gtd",
    name: "Volkswagen",
    model: "Golf GTD",
    price: "12.800\u20ac",
    km: "198.000 km",
    fuel: "Diesel",
    transmision: "Automatico",
    year: "2015",
    badge: "Disponible",
    badgeColor: "#4ade80",
    tags: ["Importado de Alemania", "Matriculado en Espana", "Revisado", "Garantia incluida"],
    features: [
      { icon: "globe", label: "Importado de Alemania" },
      { icon: "shield", label: "6 meses de garantia" },
      { icon: "check", label: "Revisado a fondo" },
      { icon: "star", label: "Estetica GTD deportiva" },
      { icon: "check", label: "Matriculado en Espana" },
      { icon: "star", label: "Interior cuidado" },
    ],
    mainImg: "/golf-gtd-hero.png",
    secImg: "/golf-gtd-secundaria.png",
    desc: "Una unidad seleccionada, revisada y lista para conducir. Potente, elegante y fiable, con la tranquilidad de una revision profesional completa.",
  },
  {
    id: "citroen-ds3",
    name: "Citroen",
    model: "DS3",
    price: "Proximamente",
    km: "",
    fuel: "",
    transmision: "",
    year: "",
    badge: "Proximamente",
    badgeColor: "#c9a84c",
    tags: ["Techo descapotable", "Asientos cuero azul", "Estilo deportivo premium"],
    features: [
      { icon: "star", label: "Techo descapotable" },
      { icon: "star", label: "Asientos cuero azul" },
      { icon: "star", label: "Estilo deportivo" },
    ],
    mainImg: "/golf-gtd-gallery-1.jpg",
    secImg: "/golf-gtd-gallery-2.jpg",
    desc: "Interior premium con techo descapotable, asientos en cuero azul y estilo deportivo. Una unidad exclusiva para quienes buscan algo diferente.",
  },
];

const GALLERY_IMAGES = [
  { src: "/golf-gtd-hero.png", alt: "Volkswagen Golf GTD - Frontal", label: "Frontal" },
  { src: "/golf-gtd-secundaria.png", alt: "Volkswagen Golf GTD - Lateral", label: "Lateral" },
  { src: "/golf-gtd-gallery-1.jpg", alt: "Volkswagen Golf GTD - Trasera", label: "Trasera" },
  { src: "/golf-gtd-gallery-2.jpg", alt: "Volkswagen Golf GTD - Interior", label: "Interior" },
  { src: "/golf-gtd-hero.png", alt: "Volkswagen Golf GTD - Volante", label: "Volante" },
  { src: "/golf-gtd-secundaria.png", alt: "Volkswagen Golf GTD - Asientos", label: "Asientos" },
];

const FORM_OPTIONS = {
  presupuesto: [
    { value: "hasta-5k", label: "Hasta 5.000\u20ac" },
    { value: "5k-10k", label: "5.000\u20ac - 10.000\u20ac" },
    { value: "10k-15k", label: "10.000\u20ac - 15.000\u20ac" },
    { value: "15k-20k", label: "15.000\u20ac - 20.000\u20ac" },
    { value: "20k-30k", label: "20.000\u20ac - 30.000\u20ac" },
    { value: "mas-30k", label: "Mas de 30.000\u20ac" },
  ],
  tipoCoche: [
    { value: "berlina", label: "Berlina" },
    { value: "suv", label: "SUV / Todo terreno" },
    { value: "compacto", label: "Compacto" },
    { value: "coupe", label: "Coupe / Deportivo" },
    { value: "familiar", label: "Familiar" },
    { value: "descapotable", label: "Descapotable" },
    { value: "no-se", label: "No estoy seguro" },
  ],
  combustible: [
    { value: "diesel", label: "Diesel" },
    { value: "gasolina", label: "Gasolina" },
    { value: "hibrido", label: "Hibrido" },
    { value: "electrico", label: "Electrico" },
    { value: "no-se", label: "No tengo preferencia" },
  ],
  transmision: [
    { value: "automatico", label: "Automatico" },
    { value: "manual", label: "Manual" },
    { value: "no-se", label: "No tengo preferencia" },
  ],
  financiacion: [
    { value: "si", label: "Si, necesito financiacion" },
    { value: "no", label: "No necesito" },
    { value: "no-se", label: "Lo estoy valorando" },
  ],
  urgencia: [
    { value: "quiero-comprar-ya", label: "Quiero comprar ya" },
    { value: "esta-semana", label: "Esta semana" },
    { value: "este-mes", label: "Este mes" },
    { value: "no-tengo-prisa", label: "No tengo prisa" },
  ],
};

const PROCESS_STEPS = [
  { step: "01", title: "Contactas con nosotros", desc: "Escríbenos por WhatsApp o rellena nuestro formulario y cuéntanos qué tipo de coche buscas." },
  { step: "02", title: "Te informamos", desc: "Te enviamos opciones adaptadas a tu presupuesto con fotos, detalles y toda la informacion." },
  { step: "03", title: "Visita o prueba", desc: "Coordinamos una cita para que veas el coche en persona y realices una prueba de conduccion." },
  { step: "04", title: "Entrega con garantia", desc: "Vehiculo revisado, preparado, con documentacion y garantia en regla. Listo para conducir." },
];

/* ======================================================================
   HOOKS
   ====================================================================== */

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIsVisible(true); obs.unobserve(el); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, isVisible };
}

/* ======================================================================
   COMPONENTS
   ====================================================================== */

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useInView(0.08);
  return <div ref={ref} className={className} style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "translateY(0)" : "translateY(30px)", transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms` }}>{children}</div>;
}

function SectionTitle({ gold, white }: { gold: string; white?: string }) {
  return <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>{gold && <span className="gold-gradient-text">{gold}</span>}{white && <> <span className="silver-gradient-text">{white}</span></>}</h2>;
}

function GoldDivider() { return <div className="gold-divider max-w-4xl mx-auto" />; }

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value)} className="premium-select w-full px-4 py-3.5 rounded-xl text-sm cursor-pointer pr-10">
        <option value="" disabled>{label}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/30">{ICONS_MAP.chevronDown}</div>
    </div>
  );
}

/* ======================================================================
   LIGHTBOX
   ====================================================================== */

function Lightbox({ images, startIndex, onClose }: { images: typeof GALLERY_IMAGES; startIndex: number; onClose: () => void }) {
  const [cur, setCur] = useState(startIndex);
  const next = useCallback(() => setCur((p) => (p + 1) % images.length), [images.length]);
  const prev = useCallback(() => setCur((p) => (p - 1 + images.length) % images.length), [images.length]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };
    document.addEventListener("keydown", h); document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [onClose, next, prev]);
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center lightbox-overlay" onClick={onClose}>
      <div className="absolute inset-0 bg-black/95" />
      <button onClick={onClose} className="absolute top-4 right-4 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white text-2xl cursor-pointer">✕</button>
      <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-2 sm:left-6 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white text-2xl cursor-pointer">‹</button>
      <div className="relative z-10 max-w-5xl max-h-[85vh] mx-4 lightbox-image" onClick={(e) => e.stopPropagation()}>
        <Image src={images[cur].src} alt={images[cur].alt} width={1200} height={800} className="object-contain max-h-[75vh] rounded-lg" priority />
        <p className="text-center text-white/70 text-sm mt-3">{images[cur].label}</p>
      </div>
      <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-2 sm:right-6 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white text-2xl cursor-pointer">›</button>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/50 text-sm">{cur + 1} / {images.length}</div>
    </div>
  );
}

/* ======================================================================
   WHATSAPP CHAT UI
   ====================================================================== */

function WhatsAppChat({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const chatRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (chatRef.current && !chatRef.current.contains(e.target as Node)) onClose(); };
    if (isOpen) document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  const quickActions = [
    { label: "Ver coches disponibles", msg: "Quiero ver los coches disponibles" },
    { label: "Volkswagen Golf GTD", msg: "Me interesa el Volkswagen Golf GTD a 12.800\u20ac" },
    { label: "Buscar mi coche ideal", msg: "Quiero que me busqueis un coche segun mis necesidades" },
    { label: "Info financiacion", msg: "Quiero info sobre financiacion para un vehiculo" },
  ];
  return (
    <div ref={chatRef} className="fixed bottom-24 right-4 sm:right-6 z-[90] w-[340px] sm:w-[380px] rounded-2xl overflow-hidden shadow-2xl chat-slide-up" style={{ border: "1px solid rgba(201,168,76,0.2)", background: "linear-gradient(180deg, #1a1a1a 0%, #111 100%)" }}>
      <div className="px-5 py-4 flex items-center gap-3" style={{ background: "linear-gradient(135deg, #1e1e1e 0%, #2a2a2a 100%)", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div className="w-10 h-10 rounded-full flex items-center justify-center relative">
          <div className="absolute inset-0 rounded-full animate-pulse-glow" style={{ background: "rgba(201,168,76,0.15)" }} />
          <Image src="/autoseleccion-pro-logo.png" alt="" width={40} height={40} className="relative z-10 rounded-full" />
        </div>
        <div className="flex-1"><p className="text-white font-semibold text-sm">AutoSeleccion Pro</p><p className="text-green-400 text-xs flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 inline-block" /> En linea</p></div>
        <button onClick={onClose} className="text-white/50 hover:text-white transition-colors text-lg cursor-pointer">✕</button>
      </div>
      <div className="p-5 space-y-3 min-h-[180px]">
        <div className="flex gap-2 message-fade-in">
          <div className="w-8 h-8 rounded-full flex-shrink-0 overflow-hidden"><Image src="/autoseleccion-pro-logo.png" alt="" width={32} height={32} className="rounded-full" /></div>
          <div className="rounded-2xl rounded-tl-sm px-4 py-3 max-w-[260px]" style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.15)" }}>
            <p className="text-white/90 text-sm leading-relaxed">Hola 👋 Soy el asistente de AutoSeleccion Pro.</p>
          </div>
        </div>
        <div className="flex gap-2 message-fade-in" style={{ animationDelay: "300ms", opacity: 0 }}>
          <div className="w-8 flex-shrink-0" />
          <div className="rounded-2xl rounded-tl-sm px-4 py-3 max-w-[260px]" style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.15)" }}>
            <p className="text-white/90 text-sm leading-relaxed">¿Buscas algun coche concreto o quieres que te ayudemos a encontrar uno segun tu presupuesto?</p>
          </div>
        </div>
      </div>
      <div className="px-5 py-4 space-y-2" style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}>
        <p className="text-white/40 text-xs mb-2">Preguntas rapidas</p>
        <div className="flex flex-wrap gap-2">{quickActions.map((b, i) => <a key={i} href={wa(b.msg)} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-full transition-all duration-200 hover:scale-105" style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)", color: "#c9a84c" }}>{b.label}</a>)}</div>
      </div>
      <div className="p-4" style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}>
        <a href={wa("Hola, he visto un vehiculo en AutoSeleccion Pro y quiero mas informacion.")} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-lg cursor-pointer" style={{ background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)", color: "white" }}>
          <Image src="/whatsapp-dorado.png" alt="" width={20} height={20} className="rounded" />Quiero Mas Informacion
        </a>
      </div>
    </div>
  );
}

/* ======================================================================
   LEAD CAPTURE FORM v2
   ====================================================================== */

function LeadForm() {
  const [form, setForm] = useState({ nombre: "", whatsapp: "", presupuesto: "", tipoCoche: "", combustible: "", transmision: "", financiacion: "", urgencia: "", mensaje: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [result, setResult] = useState<{ clasificacion: string; puntuacion: number } | null>(null);
  const upd = (f: string, v: string) => setForm((p) => ({ ...p, [f]: v }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); setStatus("loading");
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (data.success) {
        setResult({ clasificacion: data.lead.clasificacion, puntuacion: data.lead.puntuacion }); setStatus("success");
        const msg = `Hola, soy ${form.nombre}. Mi WhatsApp es ${form.whatsapp}.\n\nPresupuesto: ${form.presupuesto}\nTipo: ${form.tipoCoche}\nCombustible: ${form.combustible}\nCambio: ${form.transmision}\nFinanciacion: ${form.financiacion}\nUrgencia: ${form.urgencia}${form.mensaje ? `\nMensaje: ${form.mensaje}` : ""}`;
        window.open(wa(msg), "_blank");
      } else setStatus("error");
    } catch { setStatus("error"); }
  };

  if (status === "success" && result) {
    const bc = result.clasificacion === "caliente" ? "badge-caliente" : result.clasificacion === "medio" ? "badge-medio" : "badge-frio";
    const lb = result.clasificacion === "caliente" ? "LEAD CALIENTE" : result.clasificacion === "medio" ? "LEAD MEDIO" : "LEAD FRIO";
    const em = result.clasificacion === "caliente" ? "🟢" : result.clasificacion === "medio" ? "🟡" : "🔴";
    return (
      <div className="animate-form-success text-center py-8 px-6">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "rgba(34,197,94,0.1)", border: "2px solid rgba(34,197,94,0.3)" }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h3 className="gold-gradient-text text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-playfair), serif" }}>Solicitud recibida correctamente</h3>
        <p className="text-white/50 mb-2 text-sm max-w-md mx-auto">Nuestro sistema esta analizando tu busqueda para encontrar las mejores opciones disponibles.</p>
        <p className="text-white/30 mb-5 text-xs">Te contactaremos lo antes posible.</p>
        <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${bc}`}>{em} {lb} — Puntuacion: {result.puntuacion}/100</span>
        <button onClick={() => { setStatus("idle"); setResult(null); setForm({ nombre: "", whatsapp: "", presupuesto: "", tipoCoche: "", combustible: "", transmision: "", financiacion: "", urgencia: "", mensaje: "" }); }} className="block mx-auto mt-6 text-sm text-[#c9a84c] hover:underline cursor-pointer">Enviar otra solicitud</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input type="text" placeholder="Tu nombre" required value={form.nombre} onChange={(e) => upd("nombre", e.target.value)} className="premium-input w-full px-4 py-3.5 rounded-xl text-sm" />
        <input type="tel" placeholder="WhatsApp (con prefijo +34)" required value={form.whatsapp} onChange={(e) => upd("whatsapp", e.target.value)} className="premium-input w-full px-4 py-3.5 rounded-xl text-sm" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectField label="Presupuesto" value={form.presupuesto} onChange={(v) => upd("presupuesto", v)} options={FORM_OPTIONS.presupuesto} />
        <SelectField label="Tipo de coche" value={form.tipoCoche} onChange={(v) => upd("tipoCoche", v)} options={FORM_OPTIONS.tipoCoche} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SelectField label="Combustible" value={form.combustible} onChange={(v) => upd("combustible", v)} options={FORM_OPTIONS.combustible} />
        <SelectField label="Cambio" value={form.transmision} onChange={(v) => upd("transmision", v)} options={FORM_OPTIONS.transmision} />
        <SelectField label="Financiacion" value={form.financiacion} onChange={(v) => upd("financiacion", v)} options={FORM_OPTIONS.financiacion} />
      </div>
      <SelectField label="¿Con que urgencia quieres comprar?" value={form.urgencia} onChange={(v) => upd("urgencia", v)} options={FORM_OPTIONS.urgencia} />
      <textarea placeholder="Mensaje adicional (opcional) — Cuéntanos que coche buscas o cualquier detalle..." value={form.mensaje} onChange={(e) => upd("mensaje", e.target.value)} rows={3} className="premium-input w-full px-4 py-3.5 rounded-xl text-sm resize-none" />
      {status === "error" && <p className="text-red-400 text-sm text-center">Error al enviar. Intentalo de nuevo.</p>}
      <button type="submit" disabled={status === "loading"} className="btn-gold w-full py-4 rounded-xl text-base font-semibold flex items-center justify-center gap-2">
        {status === "loading" ? <><span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Procesando...</> : <>Solicitar busqueda {ICONS_MAP.arrowRight}</>}
      </button>
      <p className="text-white/20 text-xs text-center">Tus datos se guardan de forma segura. No compartimos tu informacion con terceros.</p>
    </form>
  );
}

/* ======================================================================
   VEHICLE CARD
   ====================================================================== */

function VehicleCard({ v, index }: { v: typeof VEHICLES[0]; index: number }) {
  const isAvailable = v.badge === "Disponible";
  return (
    <AnimatedSection delay={index * 200}>
      <div className="glass-card rounded-2xl overflow-hidden">
        {/* Image */}
        <div className="relative">
          <div className="gallery-item cursor-pointer" onClick={() => {/* could open lightbox */}}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={v.mainImg} alt={`${v.name} ${v.model}`} fill className="object-cover transition-transform duration-700 hover:scale-105" sizes="(max-width:768px) 100vw, 50vw" />
            </div>
          </div>
          {/* Badge */}
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-semibold" style={{ background: isAvailable ? "rgba(34,197,94,0.15)" : "rgba(201,168,76,0.15)", border: `1px solid ${isAvailable ? "rgba(34,197,94,0.4)" : "rgba(201,168,76,0.4)"}`, color: isAvailable ? "#4ade80" : "#c9a84c" }}>{v.badge}</div>
          {/* Price */}
          {isAvailable && (
            <div className="absolute -bottom-4 right-6 px-5 py-3 rounded-xl shadow-lg z-10" style={{ background: "linear-gradient(135deg, #c9a84c 0%, #a08430 100%)" }}>
              <span className="text-2xl font-bold" style={{ color: "#0a0a0a", fontFamily: "var(--font-playfair), serif" }}>{v.price}</span>
            </div>
          )}
        </div>
        {/* Info */}
        <div className="p-6 sm:p-8 mt-4">
          <h3 className="gold-gradient-text text-2xl sm:text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-playfair), serif" }}>{v.name}</h3>
          <h4 className="silver-gradient-text text-xl sm:text-2xl font-semibold mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>{v.model}</h4>
          {/* Specs */}
          {isAvailable && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              {[
                { label: "KM", value: v.km },
                { label: "Combustible", value: v.fuel },
                { label: "Cambio", value: v.transmision },
                { label: "Ano", value: v.year },
              ].map((s, i) => (
                <div key={i} className="text-center px-3 py-2 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <p className="text-white/30 text-[10px] uppercase tracking-wider mb-0.5">{s.label}</p>
                  <p className="text-white/80 text-sm font-medium">{s.value}</p>
                </div>
              ))}
            </div>
          )}
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {v.tags.map((t, i) => (
              <span key={i} className="px-3 py-1 rounded-full text-[11px]" style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)", color: "#c9a84c" }}>{t}</span>
            ))}
          </div>
          <p className="text-white/40 text-sm leading-relaxed mb-6">{v.desc}</p>
          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
            {v.features.map((f, i) => (
              <div key={i} className="flex items-center gap-2.5 px-3 py-2 rounded-lg" style={{ background: "rgba(255,255,255,0.02)" }}>
                <span className="flex-shrink-0 text-[#c9a84c]">{ICONS_MAP[f.icon] || ICONS_MAP.check}</span>
                <span className="text-white/60 text-xs">{f.label}</span>
              </div>
            ))}
          </div>
          {/* CTA */}
          {isAvailable ? (
            <a href={wa(`Hola, he visto un vehiculo en AutoSeleccion Pro y quiero mas informacion sobre el ${v.name} ${v.model} a ${v.price}`)} target="_blank" rel="noopener noreferrer" className="btn-gold px-6 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 w-full sm:w-auto justify-center">
              <Image src="/whatsapp-dorado.png" alt="" width={20} height={20} className="rounded" />Consultar disponibilidad
            </a>
          ) : (
            <a href={wa(`Hola, me interesa el ${v.name} ${v.model}. ¿Cuando estara disponible?`)} target="_blank" rel="noopener noreferrer" className="btn-gold-outline px-6 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 w-full sm:w-auto justify-center">
              <Image src="/whatsapp-dorado.png" alt="" width={20} height={20} className="rounded" />Quiero Mas Informacion
            </a>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
}

/* ======================================================================
   MAIN PAGE
   ====================================================================== */

export default function Home() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => { const h = () => setIsScrolled(window.scrollY > 50); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  useEffect(() => { document.body.style.overflow = isMobileMenuOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [isMobileMenuOpen]);

  const scrollToForm = () => { formRef.current?.scrollIntoView({ behavior: "smooth" }); };

  const navLinks = [
    { label: "Inicio", href: "#hero" },
    { label: "Vehiculos", href: "#vehicles" },
    { label: "Buscar Coche", href: "#find-car" },
    { label: "Financiacion", href: "#financiacion" },
    { label: "Contacto", href: "#cta" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0a" }}>

      {/* ======== HEADER ======== */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "py-3" : "py-5"}`} style={{ background: isScrolled ? "rgba(10,10,10,0.92)" : "transparent", backdropFilter: isScrolled ? "blur(20px)" : "none", borderBottom: isScrolled ? "1px solid rgba(201,168,76,0.08)" : "1px solid transparent" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3">
            <span className="gold-gradient-text text-lg sm:text-xl font-bold leading-tight" style={{ fontFamily: "var(--font-playfair), serif" }}>AutoSeleccion Pro</span>
            <span className="hidden sm:block text-[10px] text-white/35 tracking-[0.2em] uppercase">Seleccion Premium</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">{navLinks.map((l) => <a key={l.href} href={l.href} className="text-sm text-white/45 hover:text-[#c9a84c] transition-colors duration-300">{l.label}</a>)}</nav>
          <a href={wa("Hola, he visto un vehiculo en AutoSeleccion Pro y quiero mas informacion.")} target="_blank" rel="noopener noreferrer" className="btn-gold px-5 py-2.5 rounded-full text-sm hidden sm:inline-flex items-center gap-2">
            <Image src="/whatsapp-dorado.png" alt="" width={18} height={18} className="rounded" />Contactar
          </a>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl transition-colors cursor-pointer" style={{ background: isMobileMenuOpen ? "rgba(201,168,76,0.1)" : "transparent", border: isMobileMenuOpen ? "1px solid rgba(201,168,76,0.2)" : "1px solid transparent" }} aria-label="Menu">
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className="block h-[2px] rounded-full transition-all duration-300" style={{ background: "#c9a84c", width: isMobileMenuOpen ? "100%" : "60%", transform: isMobileMenuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
              <span className="block h-[2px] rounded-full transition-all duration-300" style={{ background: "#c9a84c", width: "100%", opacity: isMobileMenuOpen ? 0 : 1 }} />
              <span className="block h-[2px] rounded-full transition-all duration-300" style={{ background: "#c9a84c", width: isMobileMenuOpen ? "100%" : "40%", transform: isMobileMenuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
            </div>
          </button>
        </div>
      </header>

      {/* ======== MOBILE MENU ======== */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden" style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(20px)" }}>
          <div className="absolute inset-0" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="relative h-full flex flex-col items-center justify-center px-8">
            <nav className="flex flex-col items-center gap-8 mb-12">{navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-semibold" style={{ fontFamily: "var(--font-playfair), serif", color: "#c9a84c" }}>{l.label}</a>)}</nav>
            <a href={wa("Hola, quiero mas informacion")} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="btn-gold px-8 py-4 rounded-full text-base font-semibold inline-flex items-center gap-3">
              <Image src="/whatsapp-dorado.png" alt="" width={22} height={22} className="rounded" />Quiero Mas Informacion
            </a>
          </div>
        </div>
      )}

      {/* ======== HERO ======== */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/golf-gtd-hero.png" alt="" fill className="object-cover" priority quality={85} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.92) 0%, rgba(10,10,10,0.8) 40%, rgba(0,0,0,0.9) 100%)" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)" }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 10%, rgba(201,168,76,0.4) 50%, transparent 90%)" }} />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
          <div className="animate-fade-in-up mb-4 sm:mb-5">
            <div className="inline-flex items-center justify-center">
              <div className="relative" style={{ filter: "drop-shadow(0 0 40px rgba(201,168,76,0.3))" }}>
                <Image src="/autoseleccion-pro-logo.png" alt="AutoSeleccion Pro" width={200} height={200} className="sm:w-[220px] sm:h-[220px] md:w-[240px] md:h-[240px] lg:w-[260px] lg:h-[260px] object-contain" priority />
                <div className="absolute inset-0 -m-4 rounded-full opacity-25" style={{ background: "radial-gradient(circle, rgba(201,168,76,0.25) 0%, transparent 70%)" }} />
              </div>
            </div>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs sm:text-sm tracking-[0.15em] uppercase mb-8" style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", color: "#c9a84c" }}>Seleccion · Revision · Garantia</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in-up" style={{ fontFamily: "var(--font-playfair), serif", animationDelay: "250ms" }}>
            <span className="gold-gradient-text block">Coches Seleccionados</span>
            <span className="silver-gradient-text block mt-2">con Garantia</span>
            <span className="gold-gradient-text block mt-2">y Confianza</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 animate-fade-in-up leading-relaxed" style={{ animationDelay: "450ms" }}>
            Importamos y seleccionamos vehiculos revisados para que compres con tranquilidad.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "650ms" }}>
            <a href="#vehicles" className="btn-gold px-8 py-4 rounded-full text-base font-semibold inline-flex items-center gap-2">
              Ver Vehiculos {ICONS_MAP.arrowRight}
            </a>
            <button onClick={scrollToForm} className="btn-gold-outline px-8 py-4 rounded-full text-base font-semibold inline-flex items-center gap-2 cursor-pointer">
              Buscar Mi Coche
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </button>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" style={{ animationDelay: "2s" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(201,168,76,0.5)" strokeWidth="2"><path d="M7 13l5 5 5-5M7 6l5 5 5-5"/></svg>
          </div>
        </div>
      </section>

      {/* ======== TRUST — 6 CARDS ======== */}
      <section className="py-20 sm:py-28 relative">
        <div className="absolute inset-0" style={{ background: "#0d0d0d" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <SectionTitle gold="Por que" white="AutoSeleccion Pro?" />
            <p className="text-white/40 max-w-2xl mx-auto text-base sm:text-lg">Mas que un concesionario: tu partner de confianza para encontrar el coche ideal.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRUST_CARDS.map((card, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="glass-card group p-6 sm:p-8 rounded-2xl h-full">
                  <div className="mb-5">{ICONS_MAP[card.icon]}</div>
                  <h3 className="gold-gradient-text text-lg font-bold mb-3" style={{ fontFamily: "var(--font-playfair), serif" }}>{card.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      <GoldDivider />

      {/* ======== VEHICLES ======== */}
      <section id="vehicles" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0" style={{ background: "#0a0a0a" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <SectionTitle gold="Nuestros" white="vehiculos" />
            <p className="text-white/40 max-w-2xl mx-auto">Cada unidad ha sido seleccionada, revisada y preparada con el mayor cuidado.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {VEHICLES.map((v, i) => <VehicleCard key={v.id} v={v} index={i} />)}
          </div>
        </div>
      </section>
      <GoldDivider />

      {/* ======== GALLERY ======== */}
      <section id="gallery" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0" style={{ background: "#0d0d0d" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <SectionTitle gold="Galeria" white="premium" />
            <p className="text-white/40 max-w-2xl mx-auto">Explora cada detalle del Volkswagen Golf GTD. Haz clic para ampliar.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {GALLERY_IMAGES.map((img, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="gallery-item rounded-2xl overflow-hidden cursor-pointer group" style={{ border: "1px solid rgba(255,255,255,0.05)" }} onClick={() => setLightboxIndex(i)}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={img.src} alt={img.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "rgba(0,0,0,0.4)" }}>
                      <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "rgba(201,168,76,0.2)", border: "2px solid rgba(201,168,76,0.5)" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"><span className="text-white/80 text-sm font-medium">{img.label}</span></div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      <GoldDivider />

      {/* ======== NO VENDEMOS COCHES BARATOS ======== */}
      <section className="py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "#0a0a0a" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight" style={{ fontFamily: "var(--font-playfair), serif" }}>
              <span className="silver-gradient-text">No vendemos coches baratos.</span>
            </h2>
            <p className="text-xl sm:text-2xl font-medium" style={{ fontFamily: "var(--font-playfair), serif" }}>
              <span className="gold-gradient-text">Seleccionamos coches para que compres con tranquilidad.</span>
            </p>
          </AnimatedSection>
        </div>
      </section>
      <GoldDivider />

      {/* ======== FINANCIACION ======== */}
      <section id="financiacion" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0" style={{ background: "#0d0d0d" }} />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <SectionTitle gold="Asesoramiento" white="en financiacion" />
            <p className="text-white/45 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              Te ayudamos y asesoramos para encontrar la mejor opcion de financiacion segun tu perfil y necesidades.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: "Bancos tradicionales", desc: "Colaboramos con las principales entidades bancarias para ofrecerte las mejores condiciones." },
                { title: "Financieras externas", desc: "Accedemos a financieras especializadas en vehiculos con tasas competitivas." },
                { title: "Asesoramiento completo", desc: "Te guiamos en todo el proceso para que tomes la mejor decision financiera." },
                { title: "Facilidad y rapidez", desc: "Gestionamos la tramitacion para que tu experiencia sea lo mas agil posible." },
              ].map((item, i) => (
                <div key={i} className="glass-gold rounded-2xl p-6 text-center">
                  <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)" }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  </div>
                  <h4 className="gold-gradient-text text-sm font-bold mb-2" style={{ fontFamily: "var(--font-playfair), serif" }}>{item.title}</h4>
                  <p className="text-white/35 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
      <GoldDivider />

      {/* ======== LEAD FORM ======== */}
      <section id="find-car" ref={formRef} className="py-20 sm:py-28 relative">
        <div className="absolute inset-0" style={{ background: "#0a0a0a" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <SectionTitle gold="¿Que coche" white="estas buscando?" />
            <p className="text-white/40 max-w-xl mx-auto">Rellena el formulario y te enviaremos opciones adaptadas a tu presupuesto.</p>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="glass-gold rounded-2xl p-6 sm:p-8">
              <LeadForm />
            </div>
          </AnimatedSection>
        </div>
      </section>
      <GoldDivider />

      {/* ======== URGENCY ======== */}
      <section className="py-12 sm:py-16 relative">
        <div className="absolute inset-0" style={{ background: "#0d0d0d" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <div className="glass-gold rounded-2xl px-6 py-8 sm:py-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(234,179,8,0.12)", border: "1px solid rgba(234,179,8,0.3)" }}>{ICONS_MAP.clock}</div>
                <p className="text-white/60 text-sm sm:text-base text-left">Debido a la alta demanda, <span className="text-[#facc15] font-semibold">algunos vehiculos pueden reservarse rapidamente.</span></p>
              </div>
              <a href={wa("Hola, quiero consultar disponibilidad del vehiculo que tengo en mente")} target="_blank" rel="noopener noreferrer" className="btn-gold px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap flex-shrink-0">Consultar disponibilidad</a>
            </div>
          </AnimatedSection>
        </div>
      </section>
      <GoldDivider />

      {/* ======== PROCESS ======== */}
      <section className="py-20 sm:py-28 relative">
        <div className="absolute inset-0" style={{ background: "#0a0a0a" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <SectionTitle gold="Como" white="funciona" />
            <p className="text-white/40 max-w-2xl mx-auto">Un proceso sencillo, transparente y sin complicaciones.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />
            {PROCESS_STEPS.map((s, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(201,168,76,0.08)", border: "2px solid rgba(201,168,76,0.3)" }}>
                    <span className="gold-gradient-text text-xl font-bold" style={{ fontFamily: "var(--font-playfair), serif" }}>{s.step}</span>
                  </div>
                  <h4 className="gold-gradient-text text-lg font-bold mb-3" style={{ fontFamily: "var(--font-playfair), serif" }}>{s.title}</h4>
                  <p className="text-white/35 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      <GoldDivider />

      {/* ======== FINAL CTA ======== */}
      <section id="cta" className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "#0a0a0a" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(201,168,76,0.06) 0%, transparent 60%)" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs tracking-[0.15em] uppercase mb-6" style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)", color: "#c9a84c" }}>Estamos disponibles ahora</span>
            <h2 className="gold-gradient-text text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>¿Listo para encontrar tu proximo coche?</h2>
            <p className="text-white/40 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed">Escríbenos y te ayudaremos a encontrar la mejor opcion segun tus necesidades y presupuesto.</p>
            <a href={wa("Hola, quiero mas informacion sobre los coches disponibles.")} target="_blank" rel="noopener noreferrer" className="btn-gold px-10 py-5 rounded-full text-lg font-semibold inline-flex items-center gap-3 animate-float">
              <Image src="/whatsapp-dorado.png" alt="" width={24} height={24} className="rounded" />Quiero Mas Informacion
            </a>
            <p className="mt-6 text-white/20 text-sm">Respuesta rapida · Sin compromiso · Asesoramiento personalizado</p>
          </AnimatedSection>
        </div>
      </section>

      {/* ======== FOOTER ======== */}
      <footer className="py-12 relative" style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #111 100%)", borderTop: "1px solid rgba(201,168,76,0.08)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image src="/autoseleccion-pro-logo.png" alt="" width={40} height={40} className="rounded-lg" />
              <div>
                <span className="gold-gradient-text text-lg font-bold block leading-tight" style={{ fontFamily: "var(--font-playfair), serif" }}>AutoSeleccion Pro</span>
                <span className="text-[10px] text-white/30 tracking-[0.15em] uppercase">Seleccionados · Revisados · Garantia</span>
              </div>
            </div>
            <a href={wa("Hola, quiero mas informacion")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/40 hover:text-[#c9a84c] transition-colors text-sm">
              <Image src="/whatsapp-dorado.png" alt="" width={18} height={18} className="rounded" />+34 667 470 862
            </a>
          </div>
          <div className="gold-divider my-8" />
          <div className="text-center"><p className="text-white/15 text-xs">© {new Date().getFullYear()} AutoSeleccion Pro. Todos los derechos reservados. Consultar disponibilidad antes de cualquier operacion.</p></div>
        </div>
      </footer>

      {/* ======== FLOATING WHATSAPP ======== */}
      <div className="fixed bottom-6 right-4 sm:right-6 z-[80]">
        <div className="absolute inset-0 rounded-full animate-pulse-glow" style={{ margin: "-8px", background: "radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)" }} />
        <button onClick={() => setIsChatOpen(true)} className="relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer" style={{ background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)", boxShadow: "0 4px 20px rgba(37,211,102,0.4)" }} aria-label="Chat">
          <Image src="/whatsapp-dorado.png" alt="" width={36} height={36} className="rounded-full" />
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ background: "#c9a84c", color: "#0a0a0a" }}>1</span>
        </button>
      </div>

      {lightboxIndex !== null && <Lightbox images={GALLERY_IMAGES} startIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />}
      <WhatsAppChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
