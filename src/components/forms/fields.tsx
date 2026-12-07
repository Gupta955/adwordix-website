"use client";
import { forwardRef, useState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { siteConfig } from "@/config/site";
import type { FormKind } from "@/lib/validation";

const inputCls =
  "peer w-full rounded-xl border bg-white/[.03] px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 outline-none transition-[border-color,box-shadow,background] duration-300 focus:bg-white/[.05] focus:border-violet focus:shadow-[0_0_0_4px_rgba(102,92,255,.18)]";

type FieldProps = { label: string; error?: string; required?: boolean; id: string; hint?: string; className?: string };

function FieldShell({ label, error, required, id, hint, className, children }: FieldProps & { children: React.ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[13px] font-medium text-white/80">
        {label} {required && <span className="text-cyan" aria-hidden>*</span>}
        {!required && <span className="text-white/60 font-normal"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-xs text-white/60">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1.5 text-xs text-rose-300">
          <AlertCircle className="size-3.5" aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}

export const TextField = forwardRef<HTMLInputElement, FieldProps & React.InputHTMLAttributes<HTMLInputElement>>(
  ({ label, error, required, id, hint, className, ...rest }, ref) => (
    <FieldShell {...{ label, error, required, id, hint, className }}>
      <input
        ref={ref}
        id={id}
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn(inputCls, error ? "border-rose-400/60" : "border-white/10")}
        {...rest}
      />
    </FieldShell>
  ),
);
TextField.displayName = "TextField";

export const TextArea = forwardRef<HTMLTextAreaElement, FieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ label, error, required, id, hint, className, ...rest }, ref) => (
    <FieldShell {...{ label, error, required, id, hint, className }}>
      <textarea
        ref={ref}
        id={id}
        rows={4}
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(inputCls, "resize-y min-h-28", error ? "border-rose-400/60" : "border-white/10")}
        {...rest}
      />
    </FieldShell>
  ),
);
TextArea.displayName = "TextArea";

export const SelectField = forwardRef<HTMLSelectElement, FieldProps & React.SelectHTMLAttributes<HTMLSelectElement> & { options: string[]; placeholder?: string }>(
  ({ label, error, required, id, hint, className, options, placeholder = "Select…", ...rest }, ref) => (
    <FieldShell {...{ label, error, required, id, hint, className }}>
      <div className="relative">
        <select
          ref={ref}
          id={id}
          aria-invalid={!!error}
          aria-required={required}
          aria-describedby={error ? `${id}-error` : undefined}
          defaultValue=""
          className={cn(inputCls, "appearance-none pr-10 [&>option]:bg-ink-2", error ? "border-rose-400/60" : "border-white/10")}
          {...rest}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-white/60" />
      </div>
    </FieldShell>
  ),
);
SelectField.displayName = "SelectField";

/** Hidden honeypot. Bots fill it; humans never see it. */
export const Honeypot = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>((props, ref) => (
  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
    <label>Leave this field empty<input ref={ref} type="text" tabIndex={-1} autoComplete="off" {...props} /></label>
  </div>
));
Honeypot.displayName = "Honeypot";

export type SubmitState = { status: "idle" | "loading" | "success" | "error"; message?: string };

/** Posts JSON to /api/leads/<kind>, maps server field errors back into the form. */
export function useLeadSubmit(kind: FormKind) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const [startedAt] = useState(() => Date.now());

  async function submit(values: Record<string, unknown>, setFieldError?: (name: string, message: string) => void) {
    setState({ status: "loading" });
    try {
      const res = await fetch(`/api/leads/${kind}/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, t: startedAt }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (res.ok && json.ok) { setState({ status: "success" }); return true; }
      if (json.fieldErrors && setFieldError) Object.entries(json.fieldErrors).forEach(([k, m]) => setFieldError(k, m));
      setState({ status: "error", message: json.error || "Something went wrong. Please try again." });
    } catch {
      setState({ status: "error", message: "Network error. Please check your connection and try again." });
    }
    return false;
  }
  return { state, submit, reset: () => setState({ status: "idle" }) };
}

export function FormStatus({ state }: { state: SubmitState }) {
  if (state.status !== "error") return null;
  return (
    <div role="alert" className="flex items-start gap-3 rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-200">
      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p>{state.message} You can also email <a className="underline" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.</p>
    </div>
  );
}

export function FormSuccess({ title, text, onReset }: { title: string; text: string; onReset?: () => void }) {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-4 py-12 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-violet/30 to-cyan/30 ring-1 ring-cyan/40">
        <CheckCircle2 className="size-8 text-cyan" aria-hidden />
      </span>
      <h3 className="font-display text-2xl font-semibold text-white">{title}</h3>
      <p className="max-w-md text-mist">{text}</p>
      {onReset && <button type="button" onClick={onReset} className="text-sm text-cyan underline underline-offset-4">Send another response</button>}
    </div>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="group relative inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(110deg,#665cff,#7c6bff_45%,#00b8ff)] px-8 font-display text-[15px] font-semibold text-white shadow-[0_10px_40px_-10px_rgba(102,92,255,.8)] transition-shadow hover:shadow-[0_14px_60px_-8px_rgba(0,213,255,.65)] disabled:opacity-70 sm:w-auto"
    >
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {loading ? "Sending…" : children}
    </button>
  );
}
