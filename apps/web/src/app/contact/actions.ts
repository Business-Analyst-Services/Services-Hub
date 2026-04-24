"use server";

import { z } from "zod";
import { Resend } from "resend";
import { site } from "@/content/site";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name").max(120),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().max(40).optional().or(z.literal("")),
  company: z.string().max(160).optional().or(z.literal("")),
  serviceInterest: z.string().min(1, "Please choose a service"),
  message: z.string().min(10, "Please add a short message").max(5000),
  // honeypot
  website: z.string().max(0, "Spam detected").optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[]> };

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  // Honeypot — silently succeed so bots can't probe
  if (parsed.data.website && parsed.data.website.length > 0) {
    return { status: "success", message: "Thanks — we'll be in touch soon." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const inbox = process.env.CONTACT_INBOX ?? site.email;

  if (!apiKey) {
    console.warn(
      "[contact] RESEND_API_KEY not set — message NOT delivered. Payload:",
      parsed.data,
    );
    return {
      status: "success",
      message:
        "Thanks — your message was received (development mode: no email sent).",
    };
  }

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: process.env.RESEND_FROM ?? `Website <noreply@${new URL(site.url).hostname}>`,
      to: inbox,
      replyTo: parsed.data.email,
      subject: `Website enquiry — ${parsed.data.serviceInterest}`,
      text: [
        `From: ${parsed.data.fullName} <${parsed.data.email}>`,
        parsed.data.phone ? `Phone: ${parsed.data.phone}` : null,
        parsed.data.company ? `Company: ${parsed.data.company}` : null,
        `Service: ${parsed.data.serviceInterest}`,
        "",
        parsed.data.message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return {
      status: "success",
      message: "Thanks — your message is on its way. We'll reply within one business day.",
    };
  } catch (error) {
    console.error("[contact] Resend send failed", error);
    return {
      status: "error",
      message:
        "Sorry — something went wrong sending that. Please email us directly at " +
        site.email,
    };
  }
}
