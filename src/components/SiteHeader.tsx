"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Moon,
  PhoneCall,
  Sun,
  X,
} from "lucide-react";
import { ApprovedLogo } from "./ApprovedLogo";
import { useAtelierTheme } from "./ThemeProvider";
import { CONTACT_DETAILS } from "@/data/sgoldContent";

interface SiteHeaderProps {
  onOpenQuote: (presetService?: string) => void;
}

const TRUST_LINKS = [
  { label: "Valuation Process", href: "/valuation-process" },
  { label: "Why Choose Us", href: "/why-us" },
  { label: "Referral Program", href: "/referral-program" },
  { label: "S Gold Journal", href: "/blog" },
];

const LOCATION_LINKS = [
  { label: "All Locations (20+)", href: "/locations" },
  { label: "Tirupati", href: "/locations/tirupati" },
  { label: "Warangal", href: "/locations/warangal" },
  { label: "Karimnagar", href: "/locations/karimnagar" },
];

export function SiteHeader({ onOpenQuote }: SiteHeaderProps) {
  const pathname = usePathname();
  const { theme, setTheme } = useAtelierTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"trust" | "locations" | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const isDark = theme === "obsidian-bronze";

  return (
    <>
      <header
        style={{ backgroundColor: "var(--header-bg)" }}
        className={`fixed inset-x-0 top-0 z-50 border-b border-hairline backdrop-blur-xl transition-all duration-300 ${
          scrolled ? "py-2.5 shadow-[0_14px_38px_-24px_rgba(0,0,0,0.28)]" : "py-3.5"
        }`}
      >
        <motion.div
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-accent via-gold-bright to-accent"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8">
          {/* Approved Vector Logo */}
          <Link href="/" className="group flex shrink-0 items-center gap-2.5 sm:gap-3">
            <ApprovedLogo
              variant={isDark ? "mono-white" : "colour"}
              tagline="none"
              markOnly
              className="h-9 w-9 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
            />
            <div className="flex flex-col leading-none">
              <span className="font-cinzel text-base font-bold tracking-[0.14em] text-ink sm:text-lg">
                S GOLD
              </span>
              <span className="mt-1 font-montserrat text-[8px] font-semibold tracking-[0.22em] text-accent uppercase sm:text-[9px] sm:tracking-[0.24em]">
                Gold Buyers
              </span>
            </div>
          </Link>

          {/* Desktop Nav matching reference routes */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {[
              { label: "Home", href: "/" },
              { label: "About", href: "/about-us" },
              { label: "Sell Gold", href: "/sell-gold" },
              { label: "Release Gold", href: "/release-pledged-gold" },
            ].map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    active ? "text-accent" : "text-ink-soft hover:text-accent"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}

            {/* Trust Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("trust")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) => (prev === "trust" ? null : "trust"))
                }
                className={`flex cursor-pointer items-center gap-1 py-1 text-sm font-medium transition-colors ${
                  ["/valuation-process", "/why-us", "/referral-program", "/blog"].includes(
                    pathname
                  )
                    ? "text-accent"
                    : "text-ink-soft hover:text-accent"
                }`}
              >
                <span>Trust</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              <AnimatePresence>
                {openMenu === "trust" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 mt-2 w-56 rounded-2xl border border-hairline bg-surface-elevated p-2 shadow-2xl"
                  >
                    {TRUST_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition ${
                          pathname === sub.href
                            ? "bg-accent-soft font-medium text-accent"
                            : "text-ink-soft hover:bg-canvas-alt hover:text-ink"
                        }`}
                      >
                        <span>{sub.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Locations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("locations")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === "locations" ? null : "locations"
                  )
                }
                className={`flex cursor-pointer items-center gap-1 py-1 text-sm font-medium transition-colors ${
                  pathname.startsWith("/locations")
                    ? "text-accent"
                    : "text-ink-soft hover:text-accent"
                }`}
              >
                <span>Locations</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              <AnimatePresence>
                {openMenu === "locations" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 mt-2 w-56 rounded-2xl border border-hairline bg-surface-elevated p-2 shadow-2xl"
                  >
                    {LOCATION_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition ${
                          pathname === sub.href
                            ? "bg-accent-soft font-medium text-accent"
                            : "text-ink-soft hover:bg-canvas-alt hover:text-ink"
                        }`}
                      >
                        <span>{sub.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/contact-us"
              className={`relative py-1 text-sm font-medium transition-colors ${
                pathname === "/contact-us"
                  ? "text-accent"
                  : "text-ink-soft hover:text-accent"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right: 2-Color Theme Switcher + Call Now + Get Instant Quote */}
          <div className="flex items-center gap-2.5">
            {/* 2-Theme Segmented Switcher */}
            <div
              role="group"
              aria-label="Color theme switcher"
              className="relative flex items-center rounded-full border border-hairline bg-canvas-alt p-1"
            >
              {[
                { id: "atelier-ivory" as const, label: "Ivory", Icon: Sun },
                { id: "obsidian-bronze" as const, label: "Noir", Icon: Moon },
              ].map(({ id, label, Icon }) => {
                const active = theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    className={`relative z-10 flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      active ? "text-accent-fg" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-theme-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-accent"
                      />
                    )}
                    <Icon className="h-3 w-3" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                );
              })}
            </div>

            <a
              href={CONTACT_DETAILS.primaryTel}
              className="hidden items-center gap-1.5 rounded-full border border-hairline-strong px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent xl:inline-flex"
            >
              <PhoneCall className="h-3.5 w-3.5 text-accent" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn-shimmer hidden cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-fg shadow-md transition hover:bg-accent-hover sm:inline-flex"
            >
              <span>Get Instant Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface text-ink lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-x-0 top-[58px] z-40 max-h-[calc(100dvh-58px)] overflow-y-auto border-b border-hairline bg-surface px-5 pt-4 pb-8 shadow-2xl sm:top-[64px] sm:max-h-[calc(100dvh-64px)] sm:px-6 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about-us" },
                { label: "Sell Gold", href: "/sell-gold" },
                { label: "Release Pledged Gold", href: "/release-pledged-gold" },
                { label: "Valuation Process", href: "/valuation-process" },
                { label: "Why Choose Us", href: "/why-us" },
                { label: "All Locations", href: "/locations" },
                { label: "Tirupati", href: "/locations/tirupati" },
                { label: "Warangal", href: "/locations/warangal" },
                { label: "Karimnagar", href: "/locations/karimnagar" },
                { label: "Referral Program", href: "/referral-program" },
                { label: "Blog", href: "/blog" },
                { label: "Contact Us", href: "/contact-us" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between border-b border-hairline py-3 text-[15px] font-medium ${
                    pathname === link.href ? "text-accent" : "text-ink"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Link>
              ))}

              <div className="mt-4 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-3">
                <a
                  href={CONTACT_DETAILS.primaryTel}
                  className="flex items-center justify-center gap-2 rounded-full border border-hairline-strong py-3 text-xs font-semibold text-ink"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-accent" />
                  Call Now
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="rounded-full bg-accent py-3 text-xs font-semibold text-accent-fg"
                >
                  Get Instant Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
