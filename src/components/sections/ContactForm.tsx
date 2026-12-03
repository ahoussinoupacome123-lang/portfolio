"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { contact } from "@/config/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

/**
 * Optional POST endpoint (Formspree, Web3Forms, Getform, your own function).
 * Set NEXT_PUBLIC_CONTACT_ENDPOINT at build time and the form submits for real,
 * with loading, success and error states.
 *
 * With no endpoint configured the form stays fully functional but is honest
 * about what it does: it validates, then opens a pre-filled message in the
 * visitor's own email client. It never claims to have sent anything it hasn't.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "submitting" | "sent" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (v.message.trim().length < 20) e.message = "A little more detail, please — at least 20 characters.";
  return e;
}

const EMPTY: Fields = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");
  const firstInvalid = useRef<HTMLElement | null>(null);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((prev) => (prev[k] ? { ...prev, [k]: undefined } : prev));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("idle");
      setNote("");
      firstInvalid.current = document.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalid.current?.focus();
      return;
    }

    if (!ENDPOINT) {
      // Honest fallback: hand the message to the visitor's mail client.
      const body = `${values.message}\n\n—\n${values.name}\n${values.email}`;
      const href = `mailto:${contact.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      setStatus("sent");
      setNote("Your email app should now be open with the message ready — press send there to deliver it.");
      return;
    }

    try {
      setStatus("submitting");
      setNote("");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      setStatus("sent");
      setNote("Thanks — your message has been sent. I'll get back to you shortly.");
      setValues(EMPTY);
    } catch {
      setStatus("error");
      setNote("That didn't go through. Please email me directly at " + contact.email + ".");
    }
  }

  const field =
    "mt-1.5 w-full rounded-xl border bg-bg-elevated px-3.5 py-2.5 text-[0.9rem] text-ink " +
    "placeholder:text-faint outline-none transition-[border-color,box-shadow] duration-200 " +
    "focus:border-[var(--accent-line)] focus:shadow-[0_0_0_3px_var(--accent-soft)]";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(field, errors.name ? "border-[#f87171]" : "border-line")}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={set("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(field, errors.email ? "border-[#f87171]" : "border-line")}
          />
        </Field>
      </div>

      <Field id="subject" label="Subject" error={errors.subject}>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Internship opportunity at …"
          value={values.subject}
          onChange={set("subject")}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={cn(field, errors.subject ? "border-[#f87171]" : "border-line")}
        />
      </Field>

      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="A little about the role, the team and what you're looking for."
          value={values.message}
          onChange={set("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(field, "resize-y", errors.message ? "border-[#f87171]" : "border-line")}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : ENDPOINT ? (
            <>
              <Send className="size-4" aria-hidden="true" />
              Send message
            </>
          ) : (
            <>
              <Mail className="size-4" aria-hidden="true" />
              Compose in my email app
            </>
          )}
        </Button>

        {!ENDPOINT && (
          <p className="text-[0.75rem] leading-relaxed text-faint">
            No form backend is connected, so this opens your own email client — nothing is sent silently.
          </p>
        )}
      </div>

      {/* Feedback */}
      <div role="status" aria-live="polite" className="min-h-[1.25rem]">
        {status === "sent" && note && (
          <p className="flex items-start gap-2 rounded-xl border border-[color-mix(in_srgb,var(--ok)_40%,transparent)] bg-[color-mix(in_srgb,var(--ok)_10%,transparent)] px-3.5 py-3 text-[0.8125rem] text-ink">
            <CheckCircle2 className="mt-px size-4 shrink-0 text-[var(--ok)]" aria-hidden="true" />
            {note}
          </p>
        )}
        {status === "error" && note && (
          <p className="flex items-start gap-2 rounded-xl border border-[#f8717155] bg-[#f871711a] px-3.5 py-3 text-[0.8125rem] text-ink">
            <AlertCircle className="mt-px size-4 shrink-0 text-[#f87171]" aria-hidden="true" />
            {note}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-[#f87171]">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
