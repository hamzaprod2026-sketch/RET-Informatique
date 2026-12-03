import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Network, Cable, PhoneCall, Flame, Cctv, ArrowRight, Phone, MapPin, Layers, Building2, CalendarCheck, Send, Store,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import security from "@/assets/security.jpg";
import { Chatbot } from "@/components/Chatbot";
import { PHONE, PHONE_LABEL, MOBILE, MOBILE_LABEL, ADDRESS, SHOWROOM, waLink } from "@/lib/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RET Informatique — Précâblage, réseaux et sécurité à Casablanca" },
      { name: "description", content: "Précâblage informatique, réseaux, téléphonie, détection incendie et vidéosurveillance pour les entreprises à Casablanca depuis 2013." },
      { property: "og:title", content: "RET Informatique — Infrastructures pour entreprises à Casablanca" },
      { property: "og:description", content: "Connecter, communiquer, protéger : précâblage, réseaux, téléphonie, détection incendie et vidéosurveillance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-xl bg-accent-gradient px-6 py-3.5 font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5";
const btnGhost = "inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/60 px-6 py-3.5 font-semibold backdrop-blur transition hover:border-primary hover:text-primary";

const solutions = [
  { icon: Network, title: "Réseaux informatiques", text: "Mise en place des réseaux qui relient vos postes, équipements et espaces de travail." },
  { icon: Cable, title: "Précâblage", text: "Câblage structuré de vos locaux, base de toute infrastructure professionnelle." },
  { icon: PhoneCall, title: "Téléphonie", text: "Solutions de téléphonie pour les communications internes et externes de votre entreprise." },
  { icon: Flame, title: "Détection incendie", text: "Systèmes de détection incendie pour protéger vos locaux et vos équipes." },
  { icon: Cctv, title: "Vidéosurveillance", text: "Vidéosurveillance pour sécuriser vos espaces professionnels." },
];

const services = ["Réseaux informatiques", "Précâblage", "Téléphonie", "Détection incendie", "Vidéosurveillance", "Autre / plusieurs"];

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <Solutions />
      <Approach />
      <Why />
      <About />
      <FinalCta />
      <Contact />
      <Footer />
      <MobileBar />
      <Chatbot />
    </div>
  );
}

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-gradient font-display text-sm font-bold text-primary-foreground">RET</span>
      <span className="font-display text-lg font-semibold">Informatique</span>
    </a>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#solutions" className="hover:text-foreground">Solutions</a>
          <a href="#approche" className="hover:text-foreground">Approche</a>
          <a href="#entreprise" className="hover:text-foreground">Entreprise</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${PHONE}`} className="hidden text-sm text-muted-foreground hover:text-primary lg:inline">{PHONE_LABEL}</a>
          <a href="#devis" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90">Demander un devis</a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center pt-16">
      <img src={hero} alt="Baie réseau avec câblage structuré" width={1600} height={1104} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero" />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-20">
        <div className="max-w-2xl animate-rise">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-medium text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Casablanca · depuis 2013
          </p>
          <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            Des infrastructures fiables pour <span className="bg-accent-gradient bg-clip-text text-transparent">connecter et sécuriser</span> votre entreprise.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Précâblage informatique, réseaux, téléphonie, détection incendie et vidéosurveillance à Casablanca.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#devis" className={btnPrimary}>Demander un devis <ArrowRight className="h-4 w-4" /></a>
            <a href="#contact" className={btnGhost}>Nous contacter</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">{kicker}</p>
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-muted-foreground">{text}</p>}
    </div>
  );
}

function Solutions() {
  return (
    <section id="solutions" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24">
      <SectionHead kicker="Nos solutions" title="Cinq expertises pour vos espaces professionnels" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map(({ icon: Icon, title, text }) => (
          <div key={title} className="group rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-primary/50">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
        <a href="#devis" className="flex flex-col justify-between rounded-2xl bg-accent-gradient p-7 text-primary-foreground transition hover:-translate-y-1">
          <h3 className="text-xl font-semibold">Un projet en tête ?</h3>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold">Demander un devis <ArrowRight className="h-4 w-4" /></span>
        </a>
      </div>
    </section>
  );
}

function Approach() {
  const steps = [
    { n: "01", t: "Connecter", d: "Précâblage et réseaux informatiques", icons: [Cable, Network] },
    { n: "02", t: "Communiquer", d: "Téléphonie professionnelle", icons: [PhoneCall] },
    { n: "03", t: "Protéger", d: "Détection incendie et vidéosurveillance", icons: [Flame, Cctv] },
  ];
  return (
    <section id="approche" className="relative scroll-mt-20 border-y border-border bg-surface py-24">
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5">
        <SectionHead kicker="Notre approche" title="Une approche globale de vos infrastructures" text="Un seul interlocuteur pour les infrastructures qui connectent et sécurisent vos locaux." />
        <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {steps.map((s, i) => (
            <div key={s.n} className="contents">
              <div className="rounded-2xl border border-border bg-card p-8">
                <p className="font-display text-sm text-primary">{s.n}</p>
                <h3 className="mt-2 text-3xl font-bold">{s.t}</h3>
                <p className="mt-2 text-muted-foreground">{s.d}</p>
                <div className="mt-6 flex gap-2">
                  {s.icons.map((I, k) => <I key={k} className="h-5 w-5 text-primary" />)}
                </div>
              </div>
              {i < 2 && <ArrowRight className="mx-auto h-6 w-6 rotate-90 self-center text-primary md:rotate-0" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    { icon: Layers, t: "Une offre technique complémentaire", d: "Précâblage, réseaux, téléphonie, détection incendie et vidéosurveillance réunis chez un même interlocuteur." },
    { icon: MapPin, t: "Implantés à Casablanca", d: "Bureaux boulevard de la Liberté et showroom boulevard Ziraoui." },
    { icon: CalendarCheck, t: "Créée en 2013", d: "Une entreprise marocaine active dans les infrastructures professionnelles depuis 2013." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Pourquoi RET Informatique ?</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Un partenaire local pour vos infrastructures</h2>
          <div className="mt-10 space-y-6">
            {items.map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary"><Icon className="h-5 w-5" /></div>
                <div>
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <img src={security} alt="Caméra de vidéosurveillance et détecteur incendie" loading="lazy" width={1200} height={912} className="rounded-2xl border border-border object-cover" />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="entreprise" className="scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <Building2 className="mx-auto mb-6 h-10 w-10 text-primary" />
        <h2 className="text-3xl font-bold sm:text-4xl">L'entreprise</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Fondée en 2013 à Casablanca, RET Informatique est une entreprise marocaine spécialisée dans les infrastructures techniques des espaces professionnels :
          précâblage informatique, réseaux, téléphonie, détection incendie et vidéosurveillance. Notre rôle : vous accompagner pour connecter et sécuriser vos locaux.
        </p>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-5 pb-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-accent-gradient px-8 py-16 text-center text-primary-foreground">
        <div className="absolute inset-0 grid-lines opacity-30" />
        <div className="relative">
          <h2 className="text-3xl font-bold sm:text-4xl">Parlons de votre projet d'infrastructure</h2>
          <p className="mx-auto mt-4 max-w-xl opacity-80">Nouveaux locaux, extension, mise à niveau : décrivez votre besoin, nous revenons vers vous.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#devis" className="inline-flex items-center justify-center gap-2 rounded-xl bg-background px-6 py-3.5 font-semibold text-foreground transition hover:-translate-y-0.5">Demander un devis <ArrowRight className="h-4 w-4" /></a>
            <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/30 px-6 py-3.5 font-semibold transition hover:bg-primary-foreground/10"><Phone className="h-4 w-4" /> {PHONE_LABEL}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Bonjour RET Informatique, je souhaite un devis.\nNom : ${f.get("name")}\nSociété : ${f.get("company")}\nTéléphone : ${f.get("phone")}\nBesoin : ${f.get("service")}\nMessage : ${f.get("message")}`;
    window.open(waLink(text), "_blank");
    setSent(true);
  };
  const input = "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary";
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border bg-surface py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Contact</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Contactez RET Informatique</h2>
          <div className="mt-10 space-y-4">
            <a href={`tel:${PHONE}`} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition hover:border-primary">
              <Phone className="h-5 w-5 text-primary" /><div><p className="text-xs text-muted-foreground">Téléphone</p><p className="font-semibold">{PHONE_LABEL}</p></div>
            </a>
            <a href={`tel:${MOBILE}`} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition hover:border-primary">
              <Phone className="h-5 w-5 text-primary" /><div><p className="text-xs text-muted-foreground">Mobile</p><p className="font-semibold">{MOBILE_LABEL}</p></div>
            </a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition hover:border-whatsapp">
              <Send className="h-5 w-5 text-whatsapp" /><div><p className="text-xs text-muted-foreground">WhatsApp</p><p className="font-semibold">Écrire sur WhatsApp</p></div>
            </a>
            <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
              <MapPin className="mt-0.5 h-5 w-5 text-primary" /><div><p className="text-xs text-muted-foreground">Siège</p><p className="font-semibold">{ADDRESS}</p></div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
              <Store className="mt-0.5 h-5 w-5 text-primary" /><div><p className="text-xs text-muted-foreground">Showroom</p><p className="font-semibold">{SHOWROOM}</p></div>
            </div>
          </div>
        </div>
        <form id="devis" onSubmit={onSubmit} className="scroll-mt-24 rounded-2xl border border-border bg-card p-7 sm:p-9">
          <h3 className="text-2xl font-bold">Demander un devis</h3>
          <p className="mt-1 text-sm text-muted-foreground">Votre demande nous est transmise via WhatsApp.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <input required name="name" placeholder="Nom complet" className={input} />
            <input name="company" placeholder="Société" className={input} />
            <input required name="phone" type="tel" placeholder="Téléphone" className={input} />
            <select name="service" className={input} defaultValue={services[0]}>
              {services.map((s) => <option key={s}>{s}</option>)}
            </select>
            <textarea required name="message" rows={5} placeholder="Décrivez votre projet (type de locaux, besoin…)" className={`${input} sm:col-span-2`} />
          </div>
          <button type="submit" className={`${btnPrimary} mt-6 w-full`}>Envoyer ma demande <ArrowRight className="h-4 w-4" /></button>
          {sent && <p className="mt-3 text-center text-sm text-primary">Merci ! Finalisez l'envoi dans WhatsApp.</p>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-5 pb-28 pt-10 md:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
        <Logo />
        <p>© {new Date().getFullYear()} RET Informatique · Casablanca</p>
      </div>
    </footer>
  );
}

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-border bg-background/95 p-2 backdrop-blur md:hidden">
      <a href={`tel:${PHONE}`} className="flex items-center justify-center gap-1.5 rounded-lg bg-secondary py-3 text-sm font-semibold"><Phone className="h-4 w-4" /> Appeler</a>
      <a href={waLink()} target="_blank" rel="noreferrer" className="flex items-center justify-center rounded-lg bg-whatsapp py-3 text-sm font-semibold text-primary-foreground">WhatsApp</a>
      <a href="#devis" className="flex items-center justify-center rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground">Devis</a>
    </div>
  );
}
