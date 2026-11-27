"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, X } from "lucide-react";
import { ApprovedLogo } from "./ApprovedLogo";
import { useAtelierTheme } from "./ThemeProvider";
import { HYDERABAD_BRANCHES } from "@/data/sgoldContent";

interface ConciergeDrawerProps {
  open: boolean;
  onClose: () => void;
  presetService?: string;
  presetSalon?: string;
}

const SERVICE_OPTIONS = [
  "Sell Gold & Get Cash for Gold",
  "Release Pledged Gold",
  "Instant Gold Valuation",
  "Doorstep / Branch Visit",
];

const BRANCH_OPTIONS = [
  ...HYDERABAD_BRANCHES.slice(0, 8).map((b) => b.name),
  "Tirupati",
  "Warangal",
  "Karimnagar",
];

export function ConciergeDrawer({
  open,
  onClose,
  presetService,
  presetSalon,
}: ConciergeDrawerProps) {
  const { theme } = useAtelierTheme();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [branch, setBranch] = useState(BRANCH_OPTIONS[0]);
  const [slot, setSlot] = useState("10:00 AM – 1:00 PM");
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  useEffect(() => {
    if (presetService) setService(presetService);
  }, [presetService]);

  useEffect(() => {
    if (presetSalon) setBranch(presetSalon);
  }, [presetSalon]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.floor(1000 + Math.random() * 9000);
    setTicketCode(`SG-${num}`);
  };

  const resetAndClose = () => {
    setTicketCode(null);
    setName("");
    setPhone("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-label="Get Instant Quote & Book Visit"
            className="relative z-10 flex h-dvh w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-hairline bg-surface p-5 text-ink shadow-2xl sm:p-9"
          >
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-hairline pb-4 sm:pb-5">
                <div className="flex items-center gap-3">
                  <ApprovedLogo
                    variant={
                      theme === "obsidian-bronze" ? "mono-white" : "colour"
                    }
                    tagline="none"
                    markOnly
                    className="h-9 w-9 shrink-0"
                  />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                      Instant Valuation Desk
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                      Get Instant Quote
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Close booking drawer"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink transition hover:border-accent hover:text-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {ticketCode ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 rounded-3xl bg-surface-dark p-7 text-surface-dark-ink"
                >
                  <CheckCircle2 className="h-10 w-10 text-gold-bright" />
                  <p className="mt-4 font-mono text-xs tracking-[0.18em] text-gold-bright uppercase">
                    Request Logged · Priority Callback
                  </p>
                  <h4 className="mt-2 font-serif text-3xl text-white">
                    {ticketCode}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    Thank you, {name || "valued customer"}. Our valuation
                    specialist for <strong className="text-white">{branch}</strong>{" "}
                    will contact you on{" "}
                    <strong className="text-white">{phone}</strong> for your{" "}
                    <strong className="text-white">{slot}</strong> slot.
                  </p>

                  <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-xs">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-gold-bright uppercase">
                      Service Selected
                    </p>
                    <p className="mt-1 text-white">{service}</p>
                  </div>

                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-6 w-full cursor-pointer rounded-full bg-accent py-3.5 text-xs font-semibold tracking-[0.12em] text-accent-fg uppercase transition hover:bg-accent-hover"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 99969 09999"
                      className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-4 py-3 font-mono text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase"
                    >
                      How Can We Help?
                    </label>
                    <select
                      id="quote-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      {presetService &&
                        !SERVICE_OPTIONS.includes(presetService) && (
                          <option value={presetService}>{presetService}</option>
                        )}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-branch"
                        className="block font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase"
                      >
                        Preferred Branch
                      </label>
                      <select
                        id="quote-branch"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                      >
                        {BRANCH_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                        {presetSalon && !BRANCH_OPTIONS.includes(presetSalon) && (
                          <option value={presetSalon}>{presetSalon}</option>
                        )}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-slot"
                        className="block font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase"
                      >
                        Preferred Time
                      </label>
                      <select
                        id="quote-slot"
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                      >
                        <option>10:00 AM – 1:00 PM</option>
                        <option>1:00 PM – 5:00 PM</option>
                        <option>5:00 PM – 9:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-shimmer mt-2 w-full cursor-pointer rounded-full bg-accent py-4 text-xs font-semibold tracking-[0.14em] text-accent-fg uppercase shadow-lg transition hover:bg-accent-hover"
                  >
                    Book Free Evaluation
                  </button>
                </form>
              )}
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-hairline pt-5 text-xs text-ink-muted">
              <ShieldCheck className="h-4 w-4 shrink-0 text-accent" />
              <span>
                Free XRF evaluation · Instant payout via Cash, UPI, IMPS or RTGS.
              </span>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
