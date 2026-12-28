import { Link } from "react-router";
import { buildMeta } from "~/lib/meta";

export function meta() {
  return buildMeta({
    title: "Privacy — Chinonye Iyidobi",
    description:
      "What iyidobi.com collects, which services receive it, and how to request deletion.",
    path: "/privacy",
    ogImage: "/og/default.png",
  });
}

export default function PrivacyPage() {
  return (
    <main className="annual-container py-12 md:py-16">
      <article className="max-w-2xl">
        <header className="pb-8 rule-heavy mb-8">
          <p className="text-[13px] ink-tertiary mb-3">Effective December 28, 2026</p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.02] tracking-[-0.02em] ink-primary mb-4">
            Privacy
          </h1>
          <p className="text-[16px] leading-[1.6] ink-secondary">
            This site has no user accounts, no database, no analytics scripts, and no advertising
            trackers. All fonts are self-hosted from this domain.
          </p>
        </header>

        <div className="space-y-8 text-[15.5px] leading-[1.68] ink-secondary">
          <section>
            <h2 className="font-serif text-[26px] leading-[1.12] ink-primary mb-2.5">
              1. Information you choose to send
            </h2>
            <p>
              If you submit the form on{" "}
              <Link to="/contact" className="ink-accent underline underline-offset-2">
                /contact
              </Link>
              , your name, email address, and message are sent through{" "}
              <strong className="ink-primary font-medium">ZeptoMail</strong> directly to{" "}
              <code className="font-mono text-[13.5px]">contact@iyidobi.com</code> so I can reply.
              Nothing is stored in a site database.
            </p>
            <p className="mt-3">
              If you choose to contribute through the jersey dialog, your email address and amount
              are passed to <strong className="ink-primary font-medium">Paystack</strong> inside
              their hosted checkout iframe to issue a receipt. Card and bank details never touch
              this site&apos;s server.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[26px] leading-[1.12] ink-primary mb-2.5">
              2. Infrastructure and abuse protection
            </h2>
            <p>
              Pages are served by{" "}
              <strong className="ink-primary font-medium">Cloudflare Workers</strong>. Cloudflare
              processes your IP address for routing, security, and per-IP rate limiting on the
              contact form (8 requests per 60 seconds). When enabled,{" "}
              <strong className="ink-primary font-medium">Cloudflare Turnstile</strong> verifies
              that contact submissions come from a browser rather than a bot.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[26px] leading-[1.12] ink-primary mb-2.5">
              3. Local browser storage
            </h2>
            <p>
              Toggling light or dark mode writes a single key (
              <code className="font-mono text-[13.5px]">iyidobi_theme</code>) to{" "}
              <code className="font-mono text-[13.5px]">localStorage</code> on your device. No
              third-party cookies are set.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[26px] leading-[1.12] ink-primary mb-2.5">
              4. Retention and deletion requests
            </h2>
            <p>
              Emails sent via the contact form stay in my inbox only as long as needed for our
              conversation. To ask for a copy or deletion of any message you sent, email{" "}
              <a
                href="mailto:contact@iyidobi.com"
                className="ink-accent underline underline-offset-2"
              >
                contact@iyidobi.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[26px] leading-[1.12] ink-primary mb-2.5">
              5. Changes
            </h2>
            <p>
              If a new service or data field is added to this site, this page will be updated in
              the same change with a new effective date. Because no third-party tracking or ad
              scripts run here, Do Not Track and Global Privacy Control signals are honored by
              default.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
