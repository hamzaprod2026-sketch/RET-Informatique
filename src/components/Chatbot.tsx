import { useState } from "react";
import { MessageCircle, X, Phone } from "lucide-react";
import { PHONE, PHONE_LABEL, MOBILE_LABEL, ADDRESS, SHOWROOM, waLink } from "@/lib/contact";

type Msg = { from: "bot" | "user"; text: string };

const ANSWERS: Record<string, string> = {
  "Projet réseau / précâblage":
    "RET Informatique intervient sur le précâblage informatique et les réseaux des espaces professionnels. Pour étudier votre projet, le plus simple est de demander un devis ou de nous appeler.",
  Téléphonie:
    "La téléphonie fait partie de nos activités. Décrivez votre besoin via le formulaire de devis et notre équipe vous recontactera.",
  Vidéosurveillance:
    "Nous intervenons en vidéosurveillance pour sécuriser vos locaux professionnels. Demandez un devis pour que nous étudiions votre site.",
  "Détection incendie":
    "La détection incendie fait partie de notre offre. Pour toute question précise, notre équipe vous répondra directement.",
  "Demander un devis":
    "Remplissez le formulaire en bas de page, ou écrivez-nous sur WhatsApp. Notre équipe étudiera votre demande.",
  "Contacter RET Informatique": `Téléphone : ${PHONE_LABEL}\nMobile : ${MOBILE_LABEL}\nAdresse : ${ADDRESS}\nShowroom : ${SHOWROOM}`,
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Bonjour 👋 Comment pouvons-nous vous aider ?" },
  ]);

  const pick = (q: string) =>
    setMsgs((m) => [...m, { from: "user", text: q }, { from: "bot", text: ANSWERS[q] ?? "" }]);

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-6 md:right-6">
      {open && (
        <div className="animate-rise mb-3 flex h-[480px] max-h-[70vh] w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-glow">
          <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
            <div>
              <p className="font-display text-sm font-semibold">Assistant RET</p>
              <p className="text-xs text-muted-foreground">Réponses basées sur nos activités</p>
            </div>
            <button aria-label="Fermer" onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] whitespace-pre-line rounded-xl px-3 py-2 text-sm ${
                  m.from === "bot" ? "bg-muted" : "ml-auto bg-primary text-primary-foreground"
                }`}
              >
                {m.text}
              </div>
            ))}
            {msgs.length > 1 && (
              <div className="flex gap-2 pt-1">
                <a href={`tel:${PHONE}`} className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs hover:border-primary">
                  <Phone className="h-3 w-3" /> Appeler
                </a>
                <a href={waLink()} target="_blank" rel="noreferrer" className="rounded-full border border-border px-3 py-1 text-xs hover:border-whatsapp">
                  WhatsApp
                </a>
                <a href="#devis" onClick={() => setOpen(false)} className="rounded-full border border-border px-3 py-1 text-xs hover:border-primary">
                  Formulaire
                </a>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-border p-3">
            {Object.keys(ANSWERS).map((q) => (
              <button key={q} onClick={() => pick(q)} className="rounded-full bg-secondary px-2.5 py-1 text-xs transition hover:bg-accent hover:text-primary">
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        aria-label="Ouvrir l'assistant"
        onClick={() => setOpen((o) => !o)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-gradient text-primary-foreground shadow-glow transition hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
