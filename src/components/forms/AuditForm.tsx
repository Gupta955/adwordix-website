"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { auditSchema, type AuditInput } from "@/lib/validation";
import { formOptions } from "@/config/site";
import { TextField, TextArea, SelectField, Honeypot, useLeadSubmit, FormStatus, FormSuccess, SubmitButton } from "./fields";

export function AuditForm({ services, defaultService }: { services: string[]; defaultService?: string }) {
  const { register, handleSubmit, setError, reset, formState: { errors } } = useForm<AuditInput>({
    resolver: zodResolver(auditSchema),
    defaultValues: { service: defaultService ?? "", country: "" },
  });
  const { state, submit, reset: resetState } = useLeadSubmit("audit");

  if (state.status === "success")
    return <FormSuccess title="Audit request received" text="Thanks! A strategist will review your website and get back to you within one to two business days." onReset={() => { reset(); resetState(); }} />;

  return (
    <form noValidate onSubmit={handleSubmit((v) => submit(v, (n, m) => setError(n as keyof AuditInput, { message: m })))} className="relative grid gap-5 sm:grid-cols-2" aria-label="Free SEO audit request">
      <Honeypot {...register("hp")} />
      <TextField id="audit-name" label="Full Name" required autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
      <TextField id="audit-email" label="Business Email" type="email" required autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextField id="audit-phone" label="Phone Number" type="tel" required autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
      <TextField id="audit-website" label="Website URL" required placeholder="yourwebsite.com" autoComplete="url" inputMode="url" error={errors.website?.message} {...register("website")} />
      <SelectField id="audit-country" label="Target Country" required options={formOptions.countries} error={errors.country?.message} {...register("country")} />
      <SelectField id="audit-service" label="Service Interested In" required options={services} error={errors.service?.message} {...register("service")} />
      <TextArea id="audit-message" label="Message" className="sm:col-span-2" placeholder="Goals, challenges or competitors we should look at" error={errors.message?.message} {...register("message")} />
      <div className="sm:col-span-2 flex flex-col gap-4">
        <FormStatus state={state} />
        <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/60">By submitting, you agree to our <a href="/privacy-policy/" className="underline">Privacy Policy</a>.</p>
          <SubmitButton loading={state.status === "loading"}>Get My Free SEO Audit</SubmitButton>
        </div>
      </div>
    </form>
  );
}
