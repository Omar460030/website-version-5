import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

const PHONE = "+213 661 20 82 28";
const OFFICE_MAP = "https://share.google/LN13tLLpHkY16W1G2";

const apartments = [
  { code: "F3A", tagFr: "1 façade", tagAr: "واجهة واحدة", detailFr: "Grand balcon · 5ᵉ/6ᵉ étage · Vue mer", detailAr: "شرفة كبيرة · الطابق 5/6 · 15 دقيقة عن البحر", img: "/plan-f3a.jpg" },
  { code: "F3B", tagFr: "2 façades", tagAr: "واجهتان", detailFr: "Grand balcon · 5ᵉ/6ᵉ étage · Vue mer", detailAr: "شرفة كبيرة · الطابق 5/6 · 15 دقيقة عن البحر", img: "/plan-f3b.jpg" },
  { code: "F3C", tagFr: "2 façades", tagAr: "واجهتان", detailFr: "Configuration lumineuse · Traversant", detailAr: "تصميم مضيء · شقة عابرة", img: "/plan-f3c.jpg" },
  { code: "F4",  tagFr: "2 façades", tagAr: "واجهتان", detailFr: "Grand balcon · Espace généreux", detailAr: "شرفة كبيرة · مساحة واسعة", img: "/plan-f4.jpg" },
];

const features = [
  { fr: "Cuisines Hasnaoui équipées", ar: "مطابخ حسناوي مجهزة", note: "3 modèles au choix" },
  { fr: "Portes Green Door", ar: "أبواب Green Door", note: "Sécurité renforcée" },
  { fr: "Fenêtres double vitrage", ar: "نوافذ زجاج مزدوج", note: "Isolation acoustique" },
  { fr: "Ascenseur Otis", ar: "مصعد أوتيس", note: "N°1 mondial" },
  { fr: "Matériaux 1ᵉʳ choix", ar: "مواد من الدرجة الأولى", note: "Garantie 5 ans" },
  { fr: "Céramique premium", ar: "سيراميك فاخر", note: "Finitions haut de gamme" },
  { fr: "Climatisation & chauffe-eau", ar: "تكييف وسخان الماء", note: "Confort toute saison" },
  { fr: "Interphone & satellite", ar: "إنتركوم وقمر صناعي", note: "Équipements inclus" },
];

const amenities = [
  { fr: "Immeuble R+7", ar: "بناية R+7" },
  { fr: "Parking sous-sol & extérieur", ar: "موقف سيارات تحت الأرض وخارجي" },
  { fr: "Ascenseur", ar: "مصعد" },
  { fr: "Aire de jeux pour enfants", ar: "منطقة ألعاب للأطفال" },
  { fr: "Interphone sécurisé", ar: "إنتركوم آمن" },
];

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.3 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Progress />
      <Apartments />
      <Features />
      <Amenities />
      <Credit />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#accueil", fr: "Accueil", ar: "الرئيسية" },
    { href: "#appartements", fr: "Nos Appartements", ar: "شققنا" },
    { href: "#projet", fr: "Le Projet", ar: "المشروع" },
    { href: "#credit", fr: "Crédit Bancaire", ar: "القرض البنكي" },
    { href: "#contact", fr: "Visitez Notre Bureau", ar: "زيارة مكتبنا" },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#accueil" className="flex min-w-0 items-center gap-3">
          <img src="/hero-building.jpg" alt="Résidence Les Terrasses Logo" className="h-11 w-11 shrink-0 rounded-full object-cover shadow-card" />
          <div className="min-w-0">
            <div className="truncate font-display text-base font-semibold leading-tight text-ink">Résidence Les Terrasses</div>
            <div className="truncate text-[11px] text-muted-foreground font-ar">إقامة السطوح</div>
          </div>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 transition-colors hover:text-gold">
              {l.fr}
            </a>
          ))}
        </nav>
        <a href={`tel:${PHONE.replace(/\s/g, "")}`} onClick={() => { if (typeof window !== 'undefined' && (window as any).gtag) { (window as any).gtag('event', 'click', { 'event_category': 'Phone', 'event_label': 'Header Phone' }); } }} className="hidden rounded-full bg-gold-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-transform hover:scale-105 md:inline-flex">
          {PHONE}
        </a>
        <button onClick={() => setOpen(!open)} aria-label="Menu" className="lg:hidden">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16"} /></svg>
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted">
                {l.fr} <span className="text-muted-foreground font-ar">· {l.ar}</span>
              </a>
            ))}
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} onClick={() => { if (typeof window !== 'undefined' && (window as any).gtag) { (window as any).gtag('event', 'click', { 'event_category': 'Phone', 'event_label': 'Mobile Menu Phone' }); } }} className="mt-2 rounded-full bg-gold-gradient px-5 py-2.5 text-center text-sm font-semibold text-white">{PHONE}</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden">
      <img src="/hero-building.jpg" alt="Résidence Les Terrasses" width={1920} height={1080} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
        <div className="max-w-3xl animate-float-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> YAHIA PROM · Promotion Immobilière
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Résidence <span className="text-gold-gradient italic">Les Terrasses</span>
          </h1>
          <p className="mt-3 font-ar text-2xl text-gold-soft sm:text-3xl">إقامة السطوح — عين تموشنت المدينة الجديدة طريق وهران</p>
          <p className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl">
            L'élégance, le confort et la sécurité réunis. Investissez dans votre avenir à Aïn Témouchent.
          </p>
          <p className="mt-2 font-ar text-lg text-white/75">الأناقة والراحة والأمان معًا · استثمر في مستقبلك</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#appartements" className="rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-elegant transition-transform hover:scale-105">
              Découvrir nos appartements
            </a>
            <a href="#contact" className="rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
              Visitez notre bureau
            </a>
          </div>
          <div className="mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/20 pt-8">
            {[
              { k: "R+7", v: "Immeuble" },
              { k: "F3 · F4", v: "Appartements" },
              { k: "1%", v: "Crédit bonifié" },
            ].map((s) => (
              <div key={s.k}>
                <div className="font-display text-3xl text-white sm:text-4xl">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-white/60">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Progress() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [pct, setPct] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf: number; const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 2200);
      const eased = 1 - Math.pow(1 - p, 3);
      setPct(Math.round(eased * 87));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);
  return (
    <section id="projet" ref={ref} className="border-b border-border bg-gradient-to-b from-cream to-background py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-gold">Avancement du chantier</span>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">Proche de la remise des clés</h2>
        <p className="mt-2 font-ar text-2xl text-muted-foreground">قريبًا تسليم المفاتيح</p>
        <div className="mt-14">
          <div className="flex items-end justify-center gap-2">
            <span className="font-display text-7xl font-bold text-gold-gradient tabular-nums sm:text-8xl">{pct}</span>
            <span className="mb-3 font-display text-4xl text-gold sm:mb-4 sm:text-5xl">%</span>
          </div>
          <p className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">Complété · <span className="font-ar text-base">مكتمل</span></p>
          <div className="mx-auto mt-10 h-4 max-w-3xl overflow-hidden rounded-full bg-secondary shadow-inner">
            <div
              className="relative h-full rounded-full bg-gold-gradient transition-[width] duration-[2200ms] ease-out"
              style={{ width: inView ? "87%" : "0%" }}
            >
              <div className="absolute inset-0 animate-shimmer rounded-full" />
            </div>
          </div>
          <div className="mx-auto mt-4 grid max-w-3xl grid-cols-5 text-xs text-muted-foreground">
            {["Fondations", "Structure", "Façade", "Finitions", "Livraison"].map((s, i) => (
              <div key={s} className={`text-center ${i < 4 ? "text-gold" : ""}`}>
                <div className={`mx-auto mb-1 h-2 w-2 rounded-full ${i < 4 ? "bg-gold" : "bg-border"}`} />
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Apartments() {
  const [active, setActive] = useState(0);
  return (
    <section id="appartements" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">Nos Appartements</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">4 typologies modernes</h2>
            <p className="mt-2 font-ar text-xl text-muted-foreground">أربعة أنماط عصرية</p>
          </div>
          <p className="max-w-md text-muted-foreground">
            Chaque appartement est pensé pour maximiser la lumière, la vue et le confort. Sélectionnez une typologie pour découvrir son plan.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {apartments.map((a, i) => (
            <button
              key={a.code}
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition-all ${
                active === i
                  ? "border-gold bg-gold-gradient text-white shadow-elegant"
                  : "border-border bg-card hover:border-gold/50 hover:shadow-card"
              }`}
            >
              <div className={`font-display text-5xl font-bold ${active === i ? "text-white" : "text-ink"}`}>{a.code}</div>
              <div className={`mt-2 text-sm ${active === i ? "text-white/90" : "text-muted-foreground"}`}>{a.tagFr}</div>
              <div className={`font-ar text-sm ${active === i ? "text-white/80" : "text-muted-foreground/80"}`}>{a.tagAr}</div>
              <div className={`mt-6 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest ${active === i ? "text-white" : "text-gold"}`}>
                Voir le plan <span aria-hidden>→</span>
              </div>
            </button>
          ))}
        </div>

        <div key={active} className="mt-10 grid animate-float-up gap-8 overflow-hidden rounded-3xl border border-border bg-card shadow-elegant lg:grid-cols-2">
          <div className="relative aspect-[4/3] bg-secondary lg:aspect-auto">
            <img src={apartments[active].img} alt={`Plan ${apartments[active].code}`} loading="lazy" width={800} height={600} className="h-full w-full object-cover" />
            <div className="absolute left-6 top-6 rounded-full bg-white/95 px-4 py-1.5 font-display text-lg font-bold text-ink backdrop-blur">
              {apartments[active].code}
            </div>
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">Typologie {apartments[active].code}</span>
            <h3 className="mt-3 font-display text-4xl">{apartments[active].tagFr}</h3>
            <p className="font-ar text-2xl text-gold">{apartments[active].tagAr}</p>
            <p className="mt-6 text-lg text-foreground/80">{apartments[active].detailFr}</p>
            <p className="mt-1 font-ar text-base text-muted-foreground">{apartments[active].detailAr}</p>
            <ul className="mt-8 space-y-3 text-sm">
              {["Finitions haut de gamme", "Cuisine Hasnaoui équipée", "Climatisation & interphone", "Livraison prévue prochainement"].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-gradient text-white">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <a href="#contact" className="mt-10 inline-flex w-fit rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105">
              Réserver une visite
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="border-y border-border bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Prestations Haut Standing</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Élégance, confort, sécurité réunis</h2>
          <p className="mt-2 font-ar text-xl text-muted-foreground">الأناقة والراحة والأمان معًا</p>
          <p className="mt-4 text-muted-foreground">Tous nos matériaux sont garantis 5 ans · <span className="font-ar">جميع موادنا مضمونة 5 سنوات</span></p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.fr} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gold-gradient text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="font-display text-xl leading-tight">{f.fr}</h3>
              <p className="mt-1 font-ar text-base text-muted-foreground">{f.ar}</p>
              <p className="mt-3 text-xs uppercase tracking-wider text-gold">{f.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Amenities() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Le Projet</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Une résidence moderne, pensée pour votre bien-être</h2>
          <p className="mt-2 font-ar text-xl text-muted-foreground">إقامة عصرية مصممة من أجل راحتك</p>
          <p className="mt-6 text-lg text-foreground/80">
            YAHIA PROM vous présente une résidence contemporaine où chaque détail a été étudié pour offrir un cadre de vie exceptionnel au quotidien.
          </p>
          <ul className="mt-8 space-y-4">
            {amenities.map((a) => (
              <li key={a.fr} className="flex items-start gap-4 border-b border-border/60 pb-4">
                <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-soft text-ink">✦</span>
                <div className="min-w-0 flex-1">
                  <div className="font-medium">{a.fr}</div>
                  <div className="font-ar text-sm text-muted-foreground">{a.ar}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gold-gradient opacity-20 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl shadow-elegant">
            <img src="/hero-building.jpg" alt="Résidence" loading="lazy" width={1920} height={1080} className="aspect-[4/5] h-full w-full object-cover" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-5 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-gradient text-white">📍</span>
                <div className="min-w-0">
                  <div className="font-semibold text-ink">Aïn Témouchent, Nouvelle Ville, Route d'Oran</div>
                  <div className="font-ar text-sm text-muted-foreground">عين تموشنت المدينة الجديدة طريق وهران · موقع مميز</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Credit() {
  return (
    <section id="credit" className="bg-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">Crédit Bancaire Bonifié</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Achetez sur plan avec un crédit à <span className="text-gold-gradient">1%</span></h2>
          <p className="mt-2 font-ar text-xl text-white/70">إمكانية القرض البنكي المدعوم بنسبة 1٪</p>
          <p className="mt-6 text-white/70">Financement pouvant atteindre 100% du prix · Remboursement de 20 à 40 ans</p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="mb-4 font-display text-3xl text-gold">01</div>
            <h3 className="font-display text-2xl">Conditions d'éligibilité</h3>
            <p className="mt-1 font-ar text-sm text-white/60">شروط الأهلية</p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              <li>• Nationalité algérienne</li>
              <li>• Âgé de 21 à 70 ans</li>
              <li>• Moins de 40 ans : financement jusqu'à 100%</li>
              <li>• Plus de 40 ans : apport 10 à 30%</li>
              <li>• Ne pas être propriétaire d'un logement</li>
              <li>• Revenus stables & CDI</li>
              <li>• Achat auprès d'un promoteur agréé</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="mb-4 font-display text-3xl text-gold">02</div>
            <h3 className="font-display text-2xl">Frais à prévoir</h3>
            <p className="mt-1 font-ar text-sm text-white/60">التكاليف المتوقعة</p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              <li>• Frais de notaire</li>
              <li>• Frais de dossier bancaire</li>
              <li>• Assurance crédit obligatoire</li>
              <li>• Frais d'expertise</li>
              <li>• Frais de mainlevée hypothécaire</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-gold-gradient p-8 text-white shadow-elegant">
            <div className="mb-4 font-display text-3xl">03</div>
            <h3 className="font-display text-2xl">Avantages exclusifs</h3>
            <p className="mt-1 font-ar text-sm text-white/80">المزايا</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>✓ Taux fixe de 1%</li>
              <li>✓ Durée 20 à 40 ans</li>
              <li>✓ Déblocage progressif selon l'avancement</li>
              <li>✓ Financement jusqu'à 100%</li>
              <li>✓ Promoteur agréé YAHIA PROM</li>
            </ul>
            <a href="#contact" className="mt-8 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-white/90">
              Vérifier mon éligibilité
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">Nous Contacter</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Visitez notre bureau</h2>
            <p className="mt-2 font-ar text-xl text-muted-foreground">زيارتنا والاتصال بنا</p>
            <p className="mt-6 text-lg text-foreground/80">
              Notre équipe vous accueille pour vous présenter les appartements, répondre à vos questions et vous accompagner dans votre projet.
            </p>

            <div className="mt-10 space-y-4">
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} onClick={() => { if (typeof window !== 'undefined' && (window as any).gtag) { (window as any).gtag('event', 'click', { 'event_category': 'Phone', 'event_label': 'Contact Section Phone' }); } }} className="flex items-center gap-5 rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:border-gold hover:shadow-elegant">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold-gradient text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" /></svg>
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Téléphone</div>
                  <div className="font-display text-2xl">{PHONE}</div>
                </div>
              </a>
              <a href={OFFICE_MAP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:border-gold hover:shadow-elegant">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold-gradient text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Notre bureau · <span className="font-ar">مكتبنا</span></div>
                  <div className="font-display text-xl">Aïn Témouchent, Nouvelle Ville, Route d'Oran</div>
                  <div className="text-sm text-gold">Ouvrir dans Google Maps →</div>
                </div>
              </a>
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Horaires</div>
                <div className="mt-2 font-medium">Samedi – Jeudi · 09h00 – 17h00</div>
                <div className="font-ar text-sm text-muted-foreground">السبت – الخميس · 9:00 – 17:00</div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-elegant">
            <div className="aspect-square w-full sm:aspect-[4/5]">
              <iframe
                title="Bureau YAHIA PROM"
                src="https://www.google.com/maps?q=Ain+Temouchent,+Algeria&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 p-4 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">YAHIA PROM</div>
                  <div className="truncate font-display text-lg text-ink">Résidence Les Terrasses</div>
                </div>
                <a href={OFFICE_MAP} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white">
                  Itinéraire
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-ink py-12 text-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img src="/hero-building.jpg" alt="Résidence Les Terrasses Logo" className="h-11 w-11 shrink-0 rounded-full object-cover" />
              <div>
                <div className="font-display text-lg text-white">Résidence Les Terrasses</div>
                <div className="font-ar text-xs text-white/60">إقامة السطوح</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/60">YAHIA PROM · Promotion Immobilière · Aïn Témouchent</p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-gold">Contact</div>
            <div className="mt-3 space-y-1 text-sm">
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} onClick={() => { if (typeof window !== 'undefined' && (window as any).gtag) { (window as any).gtag('event', 'click', { 'event_category': 'Phone', 'event_label': 'Footer Phone' }); } }} className="block hover:text-gold">{PHONE}</a>
              <a href={OFFICE_MAP} target="_blank" rel="noopener noreferrer" className="block hover:text-gold">Aïn Témouchent, Nouvelle Ville, Route d'Oran, Algérie</a>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-gold">Navigation</div>
            <div className="mt-3 grid grid-cols-2 gap-1 text-sm">
              <a href="#appartements" className="hover:text-gold">Appartements</a>
              <a href="#projet" className="hover:text-gold">Projet</a>
              <a href="#credit" className="hover:text-gold">Crédit</a>
              <a href="#contact" className="hover:text-gold">Contact</a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} YAHIA PROM · Tous droits réservés</span>
          <span className="font-ar">جميع الحقوق محفوظة</span>
        </div>
      </div>
    </footer>
  );
}
