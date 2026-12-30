import { useEffect, useRef, useState } from "react";
import { X, MessageCircle, Mail, Shirt } from "lucide-react";

interface JerseyModalProps {
  open: boolean;
  onClose: () => void;
}

const MIN_NGN = 500;
const MAX_NGN = 10_000_000;

const TIERS = [
  { id: "print", label: "Name print", amount: 5000, display: "₦5,000" },
  { id: "socks", label: "Match socks", amount: 15000, display: "₦15,000" },
  { id: "kit", label: "Full #8 kit", amount: 45000, display: "₦45,000" },
];

declare global {
  interface Window {
    PaystackPop?: {
      setup: (options: {
        key: string;
        email: string;
        amount: number;
        currency?: string;
        ref: string;
        metadata?: { custom_fields: { display_name: string; variable_name: string; value: string }[] };
        callback: (response: { reference: string }) => void;
        onClose: () => void;
      }) => { openIframe: () => void };
    };
  }
}

export default function JerseyModal({ open, onClose }: JerseyModalProps) {
  const [selectedAmount, setSelectedAmount] = useState(15000);
  const [customAmount, setCustomAmount] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const paystackKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY as string | undefined;
  const parsedCustom = customAmount.trim()
    ? Number.parseInt(customAmount.replace(/[^0-9]/g, "").slice(0, 8), 10)
    : null;
  const activeAmount =
    parsedCustom !== null && Number.isFinite(parsedCustom) ? parsedCustom : selectedAmount;
  const safeDisplayAmount = Math.min(MAX_NGN, Math.max(0, activeAmount));

  useEffect(() => {
    if (!open) {
      setStatus(null);
      setLoading(false);
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  async function launchPaystack() {
    setStatus(null);
    if (!paystackKey) {
      setStatus(
        "Paystack checkout is not connected yet. Use WhatsApp or Email below to pledge this amount directly."
      );
      return;
    }
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus("Enter a valid email so Paystack can send your receipt.");
      return;
    }
    if (activeAmount < MIN_NGN) {
      setStatus(`Minimum contribution is ₦${MIN_NGN.toLocaleString("en-NG")}.`);
      return;
    }
    if (activeAmount > MAX_NGN) {
      setStatus(`Maximum single contribution is ₦${MAX_NGN.toLocaleString("en-NG")}.`);
      return;
    }

    setLoading(true);
    try {
      if (!window.PaystackPop) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://js.paystack.co/v1/inline.js";
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Could not load Paystack."));
          document.head.appendChild(script);
        });
      }
      if (!window.PaystackPop) throw new Error("Paystack unavailable.");

      const handler = window.PaystackPop.setup({
        key: paystackKey,
        email: cleanEmail,
        amount: activeAmount * 100,
        currency: "NGN",
        ref: `JERSEY-${Date.now()}`,
        metadata: {
          custom_fields: [
            { display_name: "Purpose", variable_name: "purpose", value: "Pedri #8 Jersey Fund" },
          ],
        },
        callback: (res) => {
          setStatus(`Payment reference ${res.reference} received. Thank you.`);
          setLoading(false);
        },
        onClose: () => {
          setLoading(false);
        },
      });
      handler.openIframe();
    } catch {
      setStatus("Could not open Paystack on this connection. Try WhatsApp or Email below.");
      setLoading(false);
    }
  }

  const formattedAmt = `₦${safeDisplayAmount.toLocaleString("en-NG")}`;
  const waHref = `https://wa.me/2348166454746?text=${encodeURIComponent(
    `Hi Chinonye, I'd like to chip in ${formattedAmt} toward the Pedri #8 jersey fund.`
  )}`;
  const mailHref = `mailto:contact@iyidobi.com?subject=${encodeURIComponent(
    `Pedri #8 Jersey Fund (${formattedAmt})`
  )}`;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      style={{ backgroundColor: "rgba(8, 12, 22, 0.72)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="jersey-modal-title"
    >
      <div
        ref={dialogRef}
        className="modal-panel barca-surface w-full max-w-[440px] max-h-[90svh] overflow-y-auto rounded-[8px] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="barca-stripe sticky top-0 z-10" />
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="min-w-0">
              <div className="text-[12px] font-medium text-[#facc15] mb-1">
                FC Barcelona, Pedri #8
              </div>
              <h2 id="jersey-modal-title" className="font-serif text-[28px] leading-[1.08] text-white">
                Buy Chinonye a jersey
              </h2>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close jersey dialog"
              className="pressable inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          <p className="text-[14px] leading-relaxed text-[#cbd5e1] mb-5">
            Contribute toward a Pedri #8 FC Barcelona jersey via Paystack (card or Nigerian bank
            transfer).
          </p>

          <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 mb-4">
            {TIERS.map((tier) => {
              const active = !customAmount.trim() && selectedAmount === tier.amount;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(tier.amount);
                    setCustomAmount("");
                    setStatus(null);
                  }}
                  className={`pressable rounded-[6px] p-2.5 text-left border cursor-pointer min-w-0 ${
                    active
                      ? "border-[#edbb00] bg-[#edbb00]/15 text-white"
                      : "border-white/15 bg-white/5 text-[#e2e8f0] hover:border-white/30"
                  }`}
                >
                  <div className={`text-[12px] truncate ${active ? "text-[#facc15]" : "text-[#cbd5e1]"}`}>
                    {tier.label}
                  </div>
                  <div className="font-mono text-[14px] font-semibold tnum mt-0.5 whitespace-nowrap">
                    {tier.display}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <label htmlFor="jersey-custom" className="block text-[12px] text-[#cbd5e1] mb-1">
                Custom NGN (optional)
              </label>
              <input
                id="jersey-custom"
                type="text"
                inputMode="numeric"
                maxLength={8}
                placeholder="10000"
                value={customAmount}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/[^0-9]/g, "").slice(0, 8);
                  setCustomAmount(digitsOnly);
                  setStatus(null);
                }}
                className="w-full min-h-11 rounded-[4px] border border-white/20 bg-white/5 px-3 text-[16px] text-white placeholder:text-[#94a3b8] focus-visible:outline-2 focus-visible:outline-[#edbb00] focus-visible:outline-offset-1 focus:border-[#edbb00]"
              />
            </div>
            <div>
              <label htmlFor="jersey-email" className="block text-[12px] text-[#cbd5e1] mb-1">
                Email for receipt
              </label>
              <input
                id="jersey-email"
                type="email"
                maxLength={160}
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus(null);
                }}
                className="w-full min-h-11 rounded-[4px] border border-white/20 bg-white/5 px-3 text-[16px] text-white placeholder:text-[#94a3b8] focus-visible:outline-2 focus-visible:outline-[#edbb00] focus-visible:outline-offset-1 focus:border-[#edbb00]"
              />
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={launchPaystack}
            className="barca-gold-btn w-full text-[14px] disabled:opacity-60"
          >
            <Shirt className="h-4 w-4 shrink-0" strokeWidth={2} />
            <span className="truncate">
              {loading ? "Opening Paystack..." : `Pay with Paystack (${formattedAmt})`}
            </span>
          </button>

          {status && (
            <p
              role="status"
              className="mt-3 rounded-[4px] border border-[#facc15]/30 bg-[#facc15]/10 px-3 py-2 text-[12.5px] leading-relaxed text-[#fef08a]"
            >
              {status}
            </p>
          )}

          <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable flex-1 min-w-[140px] min-h-10 inline-flex items-center justify-center gap-1.5 rounded-[4px] border border-white/20 bg-white/5 px-3 text-[12.5px] font-medium text-white no-underline hover:bg-white/10"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              Pledge via WhatsApp
            </a>
            <a
              href={mailHref}
              className="pressable flex-1 min-w-[140px] min-h-10 inline-flex items-center justify-center gap-1.5 rounded-[4px] border border-white/20 bg-white/5 px-3 text-[12.5px] font-medium text-white no-underline hover:bg-white/10"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              Email transfer details
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
