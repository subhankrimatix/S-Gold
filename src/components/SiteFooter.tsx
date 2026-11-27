"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, PhoneCall } from "lucide-react";
import { ApprovedLogo } from "./ApprovedLogo";
import { CONTACT_DETAILS } from "@/data/sgoldContent";

interface SiteFooterProps {
  onOpenQuote: () => void;
}

export function SiteFooter({ onOpenQuote }: SiteFooterProps) {
  return (
    <footer className="border-t border-hairline bg-surface-dark text-surface-dark-ink">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 sm:grid-cols-2 sm:gap-10 sm:pb-14 md:grid-cols-12">
          {/* Approved Colour Logo matching Header Bar */}
          <div className="sm:col-span-2 md:col-span-4">
            <Link
              href="/"
              className="group inline-flex shrink-0 items-center gap-3"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCF9F4] p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
                <ApprovedLogo
                  variant="colour"
                  tagline="none"
                  markOnly
                  className="h-full w-full"
                />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-cinzel text-lg font-bold tracking-[0.14em] text-white">
                  S GOLD
                </span>
                <span className="mt-1 font-montserrat text-[9px] font-semibold tracking-[0.24em] text-gold-bright uppercase">
                  Gold Buyers
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Transparent valuation, fast payout, and a premium gold-selling
              experience designed around trust.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[11px] tracking-[0.18em] text-gold-bright uppercase">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/sell-gold" className="transition hover:text-white">
                  Sell Gold
                </Link>
              </li>
              <li>
                <Link
                  href="/release-pledged-gold"
                  className="transition hover:text-white"
                >
                  Release Gold
                </Link>
              </li>
              <li>
                <Link href="/locations" className="transition hover:text-white">
                  Locations
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.18em] text-gold-bright uppercase">
              Trust &amp; Growth
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/valuation-process"
                  className="transition hover:text-white"
                >
                  Valuation Process
                </Link>
              </li>
              <li>
                <Link
                  href="/referral-program"
                  className="transition hover:text-white"
                >
                  Referral Program
                </Link>
              </li>
              <li>
                <Link href="/why-us" className="transition hover:text-white">
                  Why S Gold
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="transition hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.18em] text-gold-bright uppercase">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                <span>Hyderabad, Telangana</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-gold-bright" />
                <a
                  href={CONTACT_DETAILS.primaryTel}
                  className="transition hover:text-white"
                >
                  {CONTACT_DETAILS.primaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-bright" />
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="break-all transition hover:text-white"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={onOpenQuote}
              className="btn-shimmer mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover"
            >
              <span>Book a Visit</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>© 2026 S Gold. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/contact-us" className="transition hover:text-white">
              Chat with Us
            </Link>
            <a
              href={CONTACT_DETAILS.primaryTel}
              className="transition hover:text-white"
            >
              Call Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
