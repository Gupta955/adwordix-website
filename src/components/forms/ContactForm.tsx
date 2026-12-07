"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { TextField, TextArea, SelectField, Honeypot, useLeadSubmit, FormStatus, FormSuccess, SubmitButton } from "./fields";

export function ContactForm({ services }: { services: string[] }) {
  const { register, handleSubmit, setError, reset, formState: { errors } } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), defaultValues: { service: "" } });
  const { state, submit, reset: resetState } = useLeadSubmit("contact");

  if (state.status === "success")
    return <FormSuccess title="Message sent" text="Thanks for reaching out. Our team will reply within one business day." onReset={() => { reset(); resetState(); }} />;

  return (
    <form noValidate onSubmit={handleSubmit((v) => submit(v, (n, m) => setError(n as keyof ContactInput, { message: m })))} className="relative grid gap-5 sm:grid-cols-2" aria-label="Contact form">
      <Honeypot {...register("hp")} />
      <TextField id="c-name" label="Name" required autoComplete="name" error={errors.name?.message} {...register("name")} />
      <TextField id="c-email" label="Email" type="email" required autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextField id="c-phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
      <TextField id="c-company" label="Company" autoComplete="organization" error={errors.company?.message} {...register("company")} />
      <TextField id="c-website" label="Website" placeholder="yourwebsite.com" inputMode="url" error={errors.website?.message} {...register("website")} />
      <SelectField id="c-service" label="Service" required options={[...services, "Something else"]} error={errors.service?.message} {...register("service")} />
      <TextArea id="c-message" label="Message" required className="sm:col-span-2" error={errors.message?.message} {...register("message")} />
      <div className="sm:col-span-2 flex flex-col gap-4">
        <FormStatus state={state} />
        <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/60">We'll only use your details to respond. See our <a href="/privacy-policy/" className="underline">Privacy Policy</a>.</p>
          <SubmitButton loading={state.status === "loading"}>Send Message</SubmitButton>
        </div>
      </div>
    </form>
  );
}
