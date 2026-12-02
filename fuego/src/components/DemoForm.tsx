"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Button from "@/components/Button";
import { SITE } from "@/lib/site";

type Props = {
  id: string;
  subject: string;
  submitLabel: string;
  successTitle: string;
  children: ReactNode;
};

/**
 * Formulaire de démonstration : validation native du navigateur, puis récapitulatif à l'écran. Aucun envoi réel : à la
 * mise en ligne, le brancher sur la messagerie du restaurant (Formspree, Resend, outil de réservation…). En attendant, un
 * lien e-mail prérempli permet d'envoyer la demande.
 */
export default function DemoForm({ id, subject, submitLabel, successTitle, children }: Props) {
  const [sent, setSent] = useState<[string, string][] | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const rows: [string, string][] = [];
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((el) => {
      if (!el.name || (el instanceof HTMLInputElement && el.type === "checkbox")) return;
      const label = form.querySelector(`label[for="${el.id}"]`)?.textContent?.replace("*", "").trim() ?? el.name;
      if (el.value.trim()) rows.push([label, el.value.trim()]);
    });
    setSent(rows);
    requestAnimationFrame(() => box.current?.focus());
  };

  if (sent) {
    const body = sent.map(([k, v]) => `${k} : ${v}`).join("\n");
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const prenom = sent.find(([k]) => /prénom/i.test(k))?.[1];
    return (
      <div ref={box} tabIndex={-1} className="flex flex-col gap-8 border border-charbon p-8 outline-none lg:p-[51px]" role="status">
        <div className="flex flex-col gap-3">
          <p className="label">Récapitulatif</p>
          <h3 className="font-serif text-[clamp(32px,24px+1.2vw,44px)] uppercase leading-[1.05]">
            {prenom ? `Merci ${prenom}, ` : "Merci, "}
            {successTitle}
          </h3>
        </div>
        <dl className="flex flex-col">
          {sent.map(([k, v]) => (
            <div key={k} className="grid gap-1 border-t border-charbon/20 py-3 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="font-mono text-[13px] uppercase leading-[22px] text-charbon/60">{k}</dt>
              <dd className="whitespace-pre-line font-mono text-[15px] leading-[22px]">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="font-mono text-[14px] font-light leading-[22px] text-charbon/75">
          Démonstration : à la mise en ligne, ce formulaire sera relié à la messagerie du restaurant. En attendant, vous pouvez
          envoyer cette demande par e-mail ({SITE.email}) ou appeler le {SITE.phoneDisplay}.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button variant="charbon" href={mailto}>
            Envoyer par e-mail
          </Button>
          <button type="button" onClick={() => setSent(null)} className="link-figma">
            Modifier ma demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={onSubmit} className="flex flex-col gap-8">
      {children}
      <div>
        <Button variant="charbon" type="submit">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
