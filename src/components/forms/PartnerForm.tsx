"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { partnerSchema, type PartnerInput } from "@/lib/validation";
import { formOptions } from "@/config/site";
import { TextField, TextArea, SelectField, Honeypot, useLeadSubmit, FormStatus, FormSuccess, SubmitButton } from "./fields";

export function PartnerForm({ services }: { services: string[] }) {
  const { register, handleSubmit, setError, reset, formState: { errors } } = useForm<PartnerInput>({
    resolver: zodResolver(partnerSchema),
    defaultValues: { services: [], country: "", clientVolume: "" },
  });
  const { state, submit, reset: resetState } = useLeadSubmit("partner");

  if (state.status === "success")
    return <FormSuccess title="Application received" text="Thank you. Our partnerships team will contact you within one business day to arrange an NDA and intro call." onReset={() => { reset(); resetState(); }} />;

  return (
    <form noValidate onSubmit={handleSubmit((v) => submit(v, (n, m) => setError(n as keyof PartnerInput, { message: m })))} className="relative grid gap-5 sm:grid-cols-2" aria-label="White label partnership application">
      <Honeypot {...register("hp")} />
      <TextField id="p-agency" label="Agency Name" required autoComplete="organization" error={errors.agencyName?.message} {...register("agencyName")} />
      <TextField id="p-contact" label="Contact Person" required autoComplete="name" error={errors.contactPerson?.message} {...register("contactPerson")} />
      <TextField id="p-email" label="Business Email" type="email" required autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextField id="p-website" label="Website" required placeholder="youragency.com" inputMode="url" error={errors.website?.message} {...register("website")} />
      <SelectField id="p-country" label="Country" required options={formOptions.countries} error={errors.country?.message} {...register("country")} />
      <SelectField id="p-volume" label="Monthly Client Volume" required options={formOptions.clientVolumes} error={errors.clientVolume?.message} {...register("clientVolume")} />
      <fieldset className="sm:col-span-2" aria-describedby={errors.services ? "p-services-error" : undefined}>
        <legend className="mb-3 text-[13px] font-medium text-white/80">Required Services <span className="text-cyan" aria-hidden>*</span></legend>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {services.map((s) => (
            <label key={s} className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-white/[.02] px-3 py-2.5 text-sm text-white/80 transition-colors has-[:checked]:border-violet has-[:checked]:bg-violet/10 has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan">
              <input type="checkbox" value={s} className="peer sr-only" {...register("services")} />
              <span className="grid size-4 place-items-center rounded border border-white/25 peer-checked:border-cyan peer-checked:bg-cyan/20">
                <Check className="size-3 text-cyan opacity-0 group-has-[:checked]:opacity-100" aria-hidden />
              </span>
              {s}
            </label>
          ))}
        </div>
        {errors.services && <p id="p-services-error" role="alert" className="mt-2 text-xs text-rose-300">{errors.services.message as string}</p>}
      </fieldset>
      <TextArea id="p-message" label="Message" className="sm:col-span-2" placeholder="Tell us about your agency, typical clients and what you need" error={errors.message?.message} {...register("message")} />
      <div className="sm:col-span-2 flex flex-col gap-4">
        <FormStatus state={state} />
        <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/60">All partner conversations are confidential. We sign a mutual NDA before any client details are shared.</p>
          <SubmitButton loading={state.status === "loading"}>Become a White Label Partner</SubmitButton>
        </div>
      </div>
    </form>
  );
}
