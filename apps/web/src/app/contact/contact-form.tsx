"use client";

import { useActionState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { differentiators } from "@/content/differentiators";
import { submitContact, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  if (state.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-600" aria-hidden="true" />
        <h2 className="font-display text-xl font-semibold text-emerald-900">
          Message sent
        </h2>
        <p className="mt-2 text-sm text-emerald-800">{state.message}</p>
      </div>
    );
  }

  const fieldErrors = state.status === "error" ? state.fieldErrors ?? {} : {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{state.message}</p>
        </div>
      ) : null}

      {/* Honeypot — hidden from real users */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field
        label="Full name"
        name="fullName"
        autoComplete="name"
        placeholder="Your name"
        required
        error={fieldErrors.fullName?.[0]}
      />

      <Field
        label="Email address"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        required
        error={fieldErrors.email?.[0]}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          label="Phone number"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="(02) 1234 5678"
          error={fieldErrors.phone?.[0]}
        />
        <Field
          label="Company name"
          name="company"
          autoComplete="organization"
          placeholder="Your organisation"
          error={fieldErrors.company?.[0]}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="serviceInterest">Service interest</Label>
        <Select name="serviceInterest" defaultValue={differentiators[0]?.slug}>
          <SelectTrigger id="serviceInterest">
            <SelectValue placeholder="Choose a service" />
          </SelectTrigger>
          <SelectContent>
            {differentiators.map((d) => (
              <SelectItem key={d.slug} value={d.slug}>
                {d.title}
              </SelectItem>
            ))}
            <SelectItem value="general">General enquiry</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">
          Message <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your business analyst talent requirements..."
          required
          aria-invalid={Boolean(fieldErrors.message?.[0])}
          aria-describedby={fieldErrors.message?.[0] ? "message-error" : undefined}
        />
        {fieldErrors.message?.[0] ? (
          <p id="message-error" className="text-xs text-destructive">
            {fieldErrors.message[0]}
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  placeholder,
  required,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>
        {label}
        {required ? <span className="ml-0.5 text-destructive">*</span> : null}
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error ? (
        <p id={`${name}-error`} className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
