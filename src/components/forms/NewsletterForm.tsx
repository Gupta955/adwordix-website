"use client";
import { useForm } from "react-hook-form";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
type NewsletterInput = { email: string; hp?: string };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
import { Honeypot, useLeadSubmit } from "./fields";

export function NewsletterForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<NewsletterInput>();
  const { state, submit } = useLeadSubmit("newsletter");

  if (state.status === "success")
    return <p role="status" className="mt-4 flex items-center gap-2 text-sm text-cyan"><CheckCircle2 className="size-4" aria-hidden /> You're subscribed. Welcome aboard!</p>;

  return (
    <form noValidate onSubmit={handleSubmit((v) => submit(v))} className="relative mt-4" aria-label="Newsletter subscription">
      <Honeypot {...register("hp")} />
      <div className="flex rounded-full border border-white/10 bg-white/[.03] p-1 focus-within:border-violet transition-colors">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email || state.status === "error" ? "nl-error" : undefined}
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/30 outline-none"
          {...register("email", { required: "Please enter your email", pattern: { value: EMAIL_RE, message: "Please enter a valid email address" } })}
        />
        <button type="submit" disabled={state.status === "loading"} aria-label="Subscribe" className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-r from-violet to-cyan text-white disabled:opacity-60">
          {state.status === "loading" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
        </button>
      </div>
      {(errors.email || state.status === "error") && (
        <p id="nl-error" role="alert" className="mt-2 text-xs text-rose-300">{errors.email?.message || state.message}</p>
      )}
    </form>
  );
}
