import { useEffect, useRef, useState } from "react";
import { Form, data, useActionData, useNavigation, useLoaderData } from "react-router";
import { z } from "zod";
import { ArrowUpRight, MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import type { Route } from "./+types/contact";
import { SOCIAL_LINKS } from "~/data/socials";
import { buildMeta } from "~/lib/meta";

declare global {
  interface Window {
    turnstile?: {
      reset: () => void;
    };
  }
}

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name (at least 2 characters).").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(160, "Email must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Write a short message (at least 10 characters).")
    .max(2500, "Keep the message under 2,500 characters."),
  website: z.string().optional(), // honeypot
  "cf-turnstile-response": z.string().optional(),
});

export function meta() {
  return buildMeta({
    title: "Contact — Chinonye Iyidobi",
    description:
      "Get in touch about product design engineering, Cloudflare edge apps, or collaborations — protected by Cloudflare Turnstile and rate limiting.",
    path: "/contact",
    ogImage: "/og/default.png",
  });
}

export function loader({ context }: Route.LoaderArgs) {
  const siteKey =
    context.cloudflare?.env?.VITE_TURNSTILE_SITE_KEY ||
    (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) ||
    "";
  return { turnstileSiteKey: siteKey };
}

type ContactActionData =
  | { ok: true; message: string }
  | {
      ok: false;
      error: string;
      fieldErrors?: Record<string, string>;
      values?: { name: string; email: string; message: string };
    };

export async function action({ request, context }: Route.ActionArgs) {
  const formData = await request.formData();
  const raw = {
    name: String(formData.get("name") || ""),
    email: String(formData.get("email") || ""),
    message: String(formData.get("message") || ""),
    website: String(formData.get("website") || ""),
    "cf-turnstile-response": String(formData.get("cf-turnstile-response") || ""),
  };

  // Quiet honeypot trap for bots
  if (raw.website && raw.website.trim().length > 0) {
    return { ok: true, message: "Message received. Thank you for reaching out." };
  }

  const env = context.cloudflare?.env;
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "unknown";

  if (env?.CONTACT_LIMITER) {
    try {
      const limitResult = await env.CONTACT_LIMITER.limit({ key: `contact:${ip}` });
      if (!limitResult.success) {
        return data(
          {
            ok: false,
            values: { name: raw.name, email: raw.email, message: raw.message },
            error: "Too many messages sent from this network. Wait a minute and try again.",
          },
          { status: 429 }
        );
      }
    } catch {
      // allow request through if local rate-limiter binding throws
    }
  }

  const parsed = ContactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return data(
      {
        ok: false,
        fieldErrors,
        values: { name: raw.name, email: raw.email, message: raw.message },
        error: "Check the highlighted fields and try again.",
      },
      { status: 400 }
    );
  }

  const turnstileSecret = env?.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = parsed.data["cf-turnstile-response"] || "";
    if (!token) {
      return data(
        {
          ok: false,
          values: { name: parsed.data.name, email: parsed.data.email, message: parsed.data.message },
          error: "Complete the verification check before sending.",
        },
        { status: 400 }
      );
    }
    try {
      const verifyBody = new FormData();
      verifyBody.append("secret", turnstileSecret);
      verifyBody.append("response", token);
      if (ip && ip !== "unknown") verifyBody.append("remoteip", ip);
      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: verifyBody,
        signal: AbortSignal.timeout(4000),
      });
      const verifyJson = (await verifyRes.json().catch(() => ({}))) as { success?: boolean };
      if (!verifyJson.success) {
        return data(
          {
            ok: false,
            values: { name: parsed.data.name, email: parsed.data.email, message: parsed.data.message },
            error: "Verification expired or failed. Complete the check and try sending again.",
          },
          { status: 400 }
        );
      }
    } catch {
      return data(
        {
          ok: false,
          values: { name: parsed.data.name, email: parsed.data.email, message: parsed.data.message },
          error: "Verification service timed out. Try again or message directly on WhatsApp.",
        },
        { status: 504 }
      );
    }
  }

  const zeptoToken = env?.ZEPTO_API_TOKEN;
  if (!zeptoToken) {
    return data(
      {
        ok: false,
        values: { name: parsed.data.name, email: parsed.data.email, message: parsed.data.message },
        error:
          "Email relay isn't configured in this environment yet. Use WhatsApp or contact@iyidobi.com right beside this form.",
      },
      { status: 503 }
    );
  }

  try {
    const escapeHtml = (s: string) =>
      s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const res = await fetch("https://api.zeptomail.com/v1.1/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: zeptoToken.startsWith("Zoho-enczapikey")
          ? zeptoToken
          : `Zoho-enczapikey ${zeptoToken}`,
      },
      body: JSON.stringify({
        from: {
          address: env?.CONTACT_SENDER || "contact@iyidobi.com",
          name: "Iyidobi Portfolio",
        },
        to: [
          {
            email_address: {
              address: env?.CONTACT_RECEIVER || "contact@iyidobi.com",
              name: "Chinonye Iyidobi",
            },
          },
        ],
        reply_to: [{ address: parsed.data.email, name: parsed.data.name }],
        subject: `Portfolio Inquiry from ${parsed.data.name.replace(/[\r\n]+/g, " ")}`,
        htmlbody: `<p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p><p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p><p><strong>Message:</strong><br/>${escapeHtml(parsed.data.message).replace(/\n/g, "<br/>")}</p>`,
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      console.error("ZeptoMail error:", res.status);
      return data(
        {
          ok: false,
          values: { name: parsed.data.name, email: parsed.data.email, message: parsed.data.message },
          error: "Could not deliver the message right now. Try WhatsApp or email contact@iyidobi.com directly.",
        },
        { status: 502 }
      );
    }

    return {
      ok: true,
      message: "Message sent to contact@iyidobi.com. I typically reply within a day.",
    };
  } catch (err) {
    console.error("Contact relay exception:", err);
    return data(
      {
        ok: false,
        values: { name: parsed.data.name, email: parsed.data.email, message: parsed.data.message },
        error: "Network error while sending. Your message is still intact below—try again or use WhatsApp.",
      },
      { status: 502 }
    );
  }
}

export default function ContactPage() {
  const { turnstileSiteKey } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>() as ContactActionData | undefined;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const formRef = useRef<HTMLFormElement>(null);
  const [turnstileReady, setTurnstileReady] = useState(false);

  useEffect(() => {
    if (!actionData) return;

    if (actionData.ok) {
      formRef.current?.reset();
    } else if ("fieldErrors" in actionData && actionData.fieldErrors) {
      const order = ["name", "email", "message"] as const;
      const firstKey = order.find((k) => Boolean(actionData.fieldErrors?.[k]));
      if (firstKey && formRef.current) {
        const el = formRef.current.elements.namedItem(firstKey) as HTMLElement | null;
        if (el) {
          el.focus();
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }

    // Turnstile tokens are single-use; reset widget after every submission attempt
    try {
      window.turnstile?.reset();
    } catch {
      // ignore if widget not yet mounted
    }
  }, [actionData]);

  useEffect(() => {
    if (!turnstileSiteKey) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.onload = () => setTurnstileReady(true);
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [turnstileSiteKey]);

  const fieldErrors = actionData && "fieldErrors" in actionData ? actionData.fieldErrors : undefined;
  const values = actionData && "values" in actionData ? actionData.values : undefined;

  return (
    <main className="annual-container py-12 md:py-16">
      <header className="max-w-2xl mb-12">
        <h1 className="font-serif text-[clamp(2.6rem,5.2vw,4.25rem)] leading-[1.0] tracking-[-0.02em] ink-primary mb-4">
          Contact
        </h1>
        <p className="text-[16.5px] leading-[1.6] ink-secondary">
          Send a note about product builds, frontend engineering work, or collaborations.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] items-start">
        <section className="surface-plate rounded-[6px] p-6 md:p-8 min-w-0">
          <Form method="post" ref={formRef} className="space-y-5" noValidate>
            {/* Hidden honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div>
              <label htmlFor="name" className="block text-[13.5px] font-semibold ink-primary mb-1.5">
                Your name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                defaultValue={values?.name}
                placeholder="Your name"
                className="field-input"
                aria-invalid={Boolean(fieldErrors?.name)}
                aria-describedby={fieldErrors?.name ? "name-error" : undefined}
              />
              {fieldErrors?.name && (
                <p id="name-error" className="text-[12.5px] mt-1" style={{ color: "var(--danger-ink)" }}>
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-[13.5px] font-semibold ink-primary mb-1.5">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={160}
                autoComplete="email"
                defaultValue={values?.email}
                placeholder="you@domain.com"
                className="field-input"
                aria-invalid={Boolean(fieldErrors?.email)}
                aria-describedby={fieldErrors?.email ? "email-error" : undefined}
              />
              {fieldErrors?.email && (
                <p id="email-error" className="text-[12.5px] mt-1" style={{ color: "var(--danger-ink)" }}>
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-[13.5px] font-semibold ink-primary mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                maxLength={2500}
                defaultValue={values?.message}
                placeholder="What are you building, and what's the timeline?"
                className="field-input resize-y"
                aria-invalid={Boolean(fieldErrors?.message)}
                aria-describedby={fieldErrors?.message ? "message-error" : undefined}
              />
              {fieldErrors?.message && (
                <p id="message-error" className="text-[12.5px] mt-1" style={{ color: "var(--danger-ink)" }}>
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {turnstileSiteKey && (
              <div
                className="cf-turnstile"
                data-sitekey={turnstileSiteKey}
                data-theme="auto"
                data-ready={turnstileReady}
              />
            )}

            {actionData?.ok && (
              <div
                className="flex items-start gap-2.5 rounded-[4px] p-3.5 text-[14px]"
                style={{ backgroundColor: "var(--ok-bg)", color: "var(--ok-ink)" }}
                role="status"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" strokeWidth={2} />
                <span>{actionData.message}</span>
              </div>
            )}

            {actionData && !actionData.ok && "error" in actionData && actionData.error && (
              <div
                className="flex items-start gap-2.5 rounded-[4px] p-3.5 text-[14px]"
                style={{
                  backgroundColor: "var(--danger-bg)",
                  color: "var(--danger-ink)",
                  border: "1px solid var(--danger-border)",
                }}
                role="alert"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" strokeWidth={2} />
                <span>{actionData.error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-ink w-full sm:w-auto min-w-[168px] disabled:opacity-60"
            >
              {isSubmitting ? "Sending message..." : "Send message"}
            </button>
          </Form>
        </section>

        <aside className="space-y-6 min-w-0">
          <div className="surface-plate rounded-[6px] p-6">
            <h2 className="text-[13px] font-medium ink-tertiary mb-3">
              Fastest reply
            </h2>
            <p className="text-[14.5px] ink-secondary leading-[1.58] mb-4">
              For quick project scoping or urgent questions, WhatsApp is usually fastest.
            </p>
            <a
              href="https://wa.me/2348166454746"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ink w-full"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              Chat on WhatsApp
            </a>
          </div>

          <div className="surface-plate rounded-[6px] p-6">
            <h2 className="text-[13px] font-medium ink-tertiary mb-3">
              Other channels
            </h2>
            <ul className="list-none p-0 m-0 divide-y divide-[var(--border-hairline)]">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noopener noreferrer" : undefined}
                    className="flex items-center justify-between gap-3 py-2.5 text-[14px] ink-primary no-underline hover:text-[var(--accent)] transition-colors duration-150"
                  >
                    <span className="font-medium shrink-0">{s.label}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[12px] ink-tertiary min-w-0 break-all text-right">
                      {s.handle}
                      {s.external && <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
