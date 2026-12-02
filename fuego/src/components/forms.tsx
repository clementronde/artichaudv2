import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { clsx } from "@/lib/clsx";

// Champs de formulaire du site : libellé Geist Mono en capitales, trait charbon qui s'épaissit au focus.
const control =
  "w-full rounded-none border-0 border-b border-charbon/35 bg-transparent px-0 py-3 font-mono text-[16px] text-charbon outline-none transition-colors duration-300 placeholder:text-charbon/40 focus:border-charbon focus-visible:outline-none aria-[invalid=true]:border-burgundy";

function Label({ id, children, required }: { id: string; children: ReactNode; required?: boolean }) {
  return (
    <label htmlFor={id} className="font-mono text-[13px] uppercase leading-[18px] tracking-[0.04em] text-charbon/70">
      {children}
      {required && <span aria-hidden> *</span>}
    </label>
  );
}

export function Field({ label, id, className, ...rest }: { label: string; id: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      <Label id={id} required={rest.required}>
        {label}
      </Label>
      <input id={id} name={id} className={control} {...rest} />
    </div>
  );
}

export function SelectField({ label, id, options, className, ...rest }: { label: string; id: string; options: string[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      <Label id={id} required={rest.required}>
        {label}
      </Label>
      <select id={id} name={id} className={clsx(control, "cursor-pointer appearance-none bg-[length:12px] bg-[right_4px_center] bg-no-repeat pr-8")} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231a000b'/%3E%3C/svg%3E\")" }} {...rest}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function TextArea({ label, id, className, ...rest }: { label: string; id: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      <Label id={id} required={rest.required}>
        {label}
      </Label>
      <textarea id={id} name={id} rows={4} className={clsx(control, "resize-y")} {...rest} />
    </div>
  );
}

export function Checkbox({ id, children, ...rest }: { id: string; children: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 font-mono text-[14px] leading-[21px] text-charbon/80">
      <input id={id} name={id} type="checkbox" className="mt-[3px] size-4 shrink-0 cursor-pointer accent-[#4c020c]" {...rest} />
      <span>{children}</span>
    </label>
  );
}
