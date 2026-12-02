"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import { Checkbox, Field, SelectField, TextArea } from "@/components/forms";
import { SITE } from "@/lib/site";
import { pageHref } from "@/lib/routes";
import { clsx } from "@/lib/clsx";
import { useLenis } from "@/components/motion/SmoothScroll";

/*
 * Réservation de table — parcours de DÉMONSTRATION : convives, date, créneau, coordonnées, récapitulatif.
 * Les créneaux suivent les horaires du restaurant ; la disponibilité (« complet ») est simulée, de façon stable pour une
 * même date. Rien n'est envoyé : à la mise en ligne, brancher l'étape finale sur l'outil du restaurant (TheFork, Zenchef…).
 */

type ServiceId = "brunch" | "dejeuner" | "diner";
type Service = { id: ServiceId; label: string; slots: string[] };
type Contact = { prenom: string; nom: string; telephone: string; email: string; occasion: string; message: string };

const MAX_GUESTS = 8;
const MAX_DAYS = 60;
const WEEKDAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const fmtLong = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });
const fmtMonth = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" });

const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const range = (from: string, to: string, step = 15) => {
  const out: string[] = [];
  for (let m = minutes(from); m <= minutes(to); m += step) out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  return out;
};

// Services selon le jour (horaires du restaurant : ouverture à 8 h le week-end, fermeture plus tardive vendredi et samedi)
function servicesFor(d: Date): Service[] {
  const wd = d.getDay();
  const list: Service[] = [];
  if (wd === 0 || wd === 6) list.push({ id: "brunch", label: "Brunch", slots: range("09:30", "11:30", 30) });
  list.push({ id: "dejeuner", label: "Déjeuner", slots: range("12:00", "14:00") });
  list.push({ id: "diner", label: "Dîner", slots: range("19:00", wd === 5 || wd === 6 ? "22:30" : wd === 0 ? "21:30" : "22:00") });
  return list;
}

// Disponibilité simulée, identique à chaque visite pour une même date et un même créneau
const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
const isFull = (date: string, slot: string, guests: number) => hash(`${date}|${slot}`) % 100 < (guests >= 6 ? 45 : 22);

const STEPS = ["Convives", "Date", "Horaire", "Coordonnées"] as const;

export default function Booking() {
  const [today, setToday] = useState<Date | null>(null);
  const [step, setStep] = useState(0);
  const [guests, setGuests] = useState<number | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [month, setMonth] = useState<Date | null>(null);
  const [time, setTime] = useState<{ service: string; slot: string } | null>(null);
  const [contact, setContact] = useState<Contact | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const lenis = useLenis();

  // La date du jour n'est connue que dans le navigateur (pas au moment de la génération statique)
  useEffect(() => {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    setToday(d);
    setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
    // On remonte au début du module si l'étape précédente a fait descendre la page
    const top = root.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 && root.current) {
      if (lenis) lenis.scrollTo(root.current, { offset: -120, duration: 1 });
      else root.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step, lenis]);

  const go = (s: number) => setStep(s);
  const summary: [string, string | null][] = [
    ["Convives", guests ? `${guests} ${guests > 1 ? "personnes" : "personne"}` : null],
    ["Date", date ? fmtLong.format(date) : null],
    ["Horaire", time ? `${time.service} · ${time.slot.replace(":", " h ")}` : null],
  ];

  return (
    <div ref={root} className="grid gap-12 lg:grid-cols-[minmax(0,925fr)_minmax(0,459fr)] lg:gap-x-2">
      <div className="flex min-w-0 flex-col gap-10">
        {/* Étapes */}
        {step < 4 && (
          <ol className="grid grid-cols-4 gap-2" aria-label="Étapes de la réservation">
            {STEPS.map((s, i) => (
              <li key={s}>
                <button
                  type="button"
                  disabled={i > step}
                  onClick={() => go(i)}
                  aria-current={i === step ? "step" : undefined}
                  className={clsx(
                    "flex w-full flex-col items-start gap-2 border-t-2 pt-3 text-left font-mono text-[12px] uppercase leading-[18px] transition-colors duration-500 sm:text-[13px]",
                    i === step ? "border-charbon text-charbon" : i < step ? "border-charbon/50 text-charbon/70 hover:text-charbon" : "border-charbon/15 text-charbon/35",
                  )}
                >
                  <span className="tabular-nums">0{i + 1}</span>
                  <span>{s}</span>
                </button>
              </li>
            ))}
          </ol>
        )}

        <div key={step} className="step-in flex flex-col gap-8">
          {step === 0 && (
            <Step heading={heading} title="Combien serez-vous ?" hint={`Réservation en ligne de 1 à ${MAX_GUESTS} convives.`}>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => (
                  <Choice key={n} selected={guests === n} onClick={() => (setGuests(n), setTime(null), go(1))} label={`${n} ${n > 1 ? "personnes" : "personne"}`}>
                    {n}
                  </Choice>
                ))}
              </div>
              <p className="font-mono text-[15px] font-light leading-[24px]">
                Plus de {MAX_GUESTS} convives ?{" "}
                <a href={pageHref("privatisation")} className="link-figma">
                  Découvrez la privatisation
                </a>
              </p>
            </Step>
          )}

          {step === 1 && (
            <Step heading={heading} title="Quel jour ?" hint={`Jusqu'à ${MAX_DAYS} jours à l'avance.`}>
              {today && month ? (
                <Calendar today={today} month={month} setMonth={setMonth} selected={date} onSelect={(d) => (setDate(d), setTime(null), go(2))} />
              ) : (
                <div className="h-[360px] animate-pulse bg-charbon/5" aria-hidden />
              )}
            </Step>
          )}

          {step === 2 && date && guests && today && (
            <Step heading={heading} title="À quelle heure ?" hint={`${fmtLong.format(date)} · ${guests} ${guests > 1 ? "personnes" : "personne"}`}>
              <Slots date={date} guests={guests} today={today} selected={time} onSelect={(t) => (setTime(t), go(3))} />
            </Step>
          )}

          {step === 3 && (
            <Step heading={heading} title="Vos coordonnées" hint="Pour vous confirmer la table et vous joindre si besoin.">
              <ContactForm
                initial={contact}
                onSubmit={(c) => {
                  setContact(c);
                  go(4);
                }}
              />
            </Step>
          )}

          {step === 4 && contact && date && time && guests && (
            <Step heading={heading} title={`Merci ${contact.prenom}, voici votre réservation`}>
              <div className="flex flex-col gap-8 border border-charbon p-8 lg:p-[51px]">
                <p className="font-serif text-[clamp(30px,22px+1.4vw,48px)] uppercase leading-[1.1]">
                  Une table pour {guests}
                  <br />
                  {fmtLong.format(date)}
                  <br />à {time.slot.replace(":", " h ")}
                </p>
                <dl className="flex flex-col">
                  {[
                    ["Service", time.service],
                    ["Au nom de", `${contact.prenom} ${contact.nom}`],
                    ["Téléphone", contact.telephone],
                    ["E-mail", contact.email],
                    ["Occasion", contact.occasion],
                    ["Demande", contact.message],
                  ]
                    .filter(([, v]) => v && v !== "Aucune")
                    .map(([k, v]) => (
                      <div key={k} className="grid gap-1 border-t border-charbon/20 py-3 sm:grid-cols-[180px_1fr] sm:gap-6">
                        <dt className="font-mono text-[13px] uppercase leading-[22px] text-charbon/60">{k}</dt>
                        <dd className="whitespace-pre-line font-mono text-[15px] leading-[22px]">{v}</dd>
                      </div>
                    ))}
                </dl>
                <p className="font-mono text-[14px] font-light leading-[22px] text-charbon/75">
                  Démonstration : dans la version en ligne, la table sera confirmée par e-mail et SMS via l&apos;outil de réservation du
                  restaurant. En attendant, appelez le {SITE.phoneDisplay} pour réserver.
                </p>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                  <Button variant="charbon" href={SITE.phoneHref}>
                    Appeler le restaurant
                  </Button>
                  <button type="button" onClick={() => go(3)} className="link-figma">
                    Modifier
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGuests(null);
                      setDate(null);
                      setTime(null);
                      go(0);
                    }}
                    className="link-figma"
                  >
                    Nouvelle réservation
                  </button>
                </div>
              </div>
            </Step>
          )}
        </div>
      </div>

      {/* Récapitulatif, fixe à droite sur grand écran */}
      <aside className="flex flex-col gap-6 lg:sticky lg:top-[140px] lg:self-start" aria-label="Votre réservation">
        <div className="relative hidden aspect-[459/300] overflow-hidden lg:block">
          <Image loading="eager" src="/images/salle-banquettes.jpg" alt="" fill sizes="459px" className="object-cover" />
        </div>
        <div className="flex flex-col gap-5 bg-burgundy p-8 text-cream lg:p-[44px]">
          <p className="label">Votre réservation</p>
          <dl className="flex flex-col">
            {summary.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 border-t border-cream/25 py-3 font-mono text-[14px] uppercase leading-[22px]">
                <dt className="text-cream/70">{k}</dt>
                <dd className="text-right">{v ?? "—"}</dd>
              </div>
            ))}
          </dl>
          <p className="font-mono text-[14px] font-light leading-[22px] text-cream/85">
            {SITE.address.street}, {SITE.address.postalCode} {SITE.address.city}
            <br />
            Une question ?{" "}
            <a href={SITE.phoneHref} className="underline">
              {SITE.phoneDisplay}
            </a>
          </p>
        </div>
      </aside>
    </div>
  );
}

function Step({ heading, title, hint, children }: { heading: React.RefObject<HTMLHeadingElement | null>; title: string; hint?: string; children: ReactNode }) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <h2 ref={heading} tabIndex={-1} className="title-xl outline-none">
          {title}
        </h2>
        {hint && <p className="font-mono text-[15px] font-light leading-[24px] first-letter:uppercase">{hint}</p>}
      </div>
      {children}
    </>
  );
}

function Choice({ selected, onClick, label, children, disabled }: { selected?: boolean; onClick: () => void; label?: string; children: ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      aria-label={label}
      className={clsx(
        "group relative isolate overflow-hidden border py-4 font-mono text-[16px] uppercase leading-[24px] transition-colors duration-500 ease-expo disabled:cursor-not-allowed",
        selected ? "border-charbon text-cream" : "border-charbon/40 text-charbon hover:border-charbon hover:text-cream disabled:border-charbon/15 disabled:text-charbon/30 disabled:line-through",
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "absolute inset-0 -z-10 origin-bottom bg-charbon transition-transform duration-500 ease-expo",
          selected ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100 group-disabled:scale-y-0",
        )}
      />
      {children}
    </button>
  );
}

function Calendar({ today, month, setMonth, selected, onSelect }: { today: Date; month: Date; setMonth: (d: Date) => void; selected: Date | null; onSelect: (d: Date) => void }) {
  const last = addDays(today, MAX_DAYS);
  const days = useMemo(() => {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (firstDay.getDay() + 6) % 7; // lundi en premier
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))] as (Date | null)[];
  }, [month]);
  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);
  const canNext = new Date(month.getFullYear(), month.getMonth() + 1, 1) <= last;
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="font-serif text-[32px] uppercase leading-[1.1] first-letter:uppercase" aria-live="polite">
          {fmtMonth.format(month)}
        </p>
        <div className="flex items-center gap-[10px]">
          <button type="button" disabled={!canPrev} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="size-[41px] transition-opacity disabled:opacity-30" aria-label="Mois précédent">
            <Image src="/images/fleche-carre.svg" alt="" width={41} height={41} />
          </button>
          <button type="button" disabled={!canNext} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="size-[41px] transition-opacity disabled:opacity-30" aria-label="Mois suivant">
            <Image src="/images/fleche-carre.svg" alt="" width={41} height={41} className="-scale-x-100" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {WEEKDAYS.map((d) => (
          <span key={d} className="pb-2 text-center font-mono text-[12px] uppercase text-charbon/55">
            {d}
          </span>
        ))}
        {days.map((d, i) =>
          d ? (
            <Choice
              key={key(d)}
              selected={!!selected && key(selected) === key(d)}
              disabled={d < today || d > last}
              onClick={() => onSelect(d)}
              label={fmtLong.format(d)}
            >
              <span className={clsx(key(d) === key(today) && "underline underline-offset-4")}>{d.getDate()}</span>
            </Choice>
          ) : (
            <span key={`vide-${i}`} />
          ),
        )}
      </div>
    </div>
  );
}

function Slots({ date, guests, today, selected, onSelect }: { date: Date; guests: number; today: Date; selected: { service: string; slot: string } | null; onSelect: (t: { service: string; slot: string }) => void }) {
  const now = new Date();
  const isToday = key(date) === key(today);
  return (
    <div className="flex flex-col gap-10">
      {servicesFor(date).map((s) => {
        const slots = s.slots.map((slot) => ({
          slot,
          off: isFull(key(date), slot, guests) || (isToday && minutes(slot) < now.getHours() * 60 + now.getMinutes() + 60),
        }));
        const open = slots.filter((x) => !x.off).length;
        return (
          <fieldset key={s.id} className="flex flex-col gap-4">
            <legend className="mb-4 flex w-full items-baseline justify-between font-mono text-[14px] uppercase leading-[22px]">
              <span>{s.label}</span>
              <span className="text-charbon/55">{open ? `${open} créneau${open > 1 ? "x" : ""} disponible${open > 1 ? "s" : ""}` : "Complet"}</span>
            </legend>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
              {slots.map(({ slot, off }) => (
                <Choice
                  key={slot}
                  disabled={off}
                  selected={selected?.slot === slot && selected.service === s.label}
                  onClick={() => onSelect({ service: s.label, slot })}
                  label={`${s.label} à ${slot.replace(":", " h ")}${off ? ", complet" : ""}`}
                >
                  {slot}
                </Choice>
              ))}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}

function ContactForm({ initial, onSubmit }: { initial: Contact | null; onSubmit: (c: Contact) => void }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    onSubmit({ prenom: v("prenom"), nom: v("nom"), telephone: v("telephone"), email: v("email"), occasion: v("occasion"), message: v("message") });
  };
  return (
    <form onSubmit={submit} className="flex flex-col gap-8">
      <div className="grid gap-8 md:grid-cols-2">
        <Field label="Prénom" id="prenom" required autoComplete="given-name" defaultValue={initial?.prenom} />
        <Field label="Nom" id="nom" required autoComplete="family-name" defaultValue={initial?.nom} />
        <Field label="Téléphone" id="telephone" type="tel" required autoComplete="tel" pattern="\+?[0-9 .]{8,}" defaultValue={initial?.telephone} />
        <Field label="E-mail" id="email" type="email" required autoComplete="email" defaultValue={initial?.email} />
        <SelectField label="Occasion" id="occasion" options={["Aucune", "Anniversaire", "Dîner en amoureux", "Repas d'affaires", "Autre"]} defaultValue={initial?.occasion} />
      </div>
      <TextArea label="Demande particulière" id="message" placeholder="Allergies, chaise haute, table près de la cuisine…" defaultValue={initial?.message} />
      <Checkbox id="consentement-resa" required>
        J&apos;accepte que mes coordonnées soient utilisées pour gérer ma réservation.
      </Checkbox>
      <div>
        <Button variant="charbon" type="submit">
          Valider la réservation
        </Button>
      </div>
    </form>
  );
}
