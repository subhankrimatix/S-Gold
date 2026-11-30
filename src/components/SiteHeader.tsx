"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Coins,
  MapPin,
  Moon,
  PhoneCall,
  ShieldCheck,
  Sparkles,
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

type MobileTab = "atelier" | "trust" | "locations";

const MOBILE_TABS: { id: MobileTab; label: string; count: string }[] = [
  { id: "atelier", label: "Atelier", count: "03" },
  { id: "trust", label: "Trust", count: "04" },
  { id: "locations", label: "Branches", count: "20+" },
];

const MOBILE_SERVICE_CARDS = [
  {
    code: "01",
    label: "Sell Gold",
    caption: "Instant spot payout",
    href: "/sell-gold",
    Icon: Coins,
  },
  {
    code: "02",
    label: "Release Gold",
    caption: "Bank & NBFC takeover",
    href: "/release-pledged-gold",
    Icon: ShieldCheck,
  },
];

const MOBILE_ATELIER_ITEMS = [
  { label: "Home", caption: "Live rates & overview", href: "/" },
  { label: "About Us", caption: "Our heritage & standards", href: "/about-us" },
  { label: "Contact Us", caption: "Head office & concierge", href: "/contact-us" },
];

const MOBILE_TRUST_ITEMS = [
  {
    label: "Valuation Process",
    caption: "German XRF purity scan",
    href: "/valuation-process",
  },
  {
    label: "Why Choose Us",
    caption: "Zero hidden deductions",
    href: "/why-us",
  },
  {
    label: "Referral Program",
    caption: "Earn rewards on referrals",
    href: "/referral-program",
  },
  {
    label: "S Gold Journal",
    caption: "Gold guides & insights",
    href: "/blog",
  },
];

const MOBILE_CITY_BRANCHES = [
  { city: "Tirupati", region: "Andhra Pradesh", href: "/locations/tirupati" },
  { city: "Warangal", region: "Telangana", href: "/locations/warangal" },
  { city: "Karimnagar", region: "Telangana", href: "/locations/karimnagar" },
];

function getInitialMobileTab(pathname: string): MobileTab {
  if (pathname.startsWith("/locations")) return "locations";
  if (
    ["/valuation-process", "/why-us", "/referral-program", "/blog"].includes(
      pathname
    )
  ) {
    return "trust";
  }
  return "atelier";
}

export function SiteHeader({ onOpenQuote }: SiteHeaderProps) {
  const pathname = usePathname();
  const { theme, setTheme } = useAtelierTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>(() =>
    getInitialMobileTab(pathname)
  );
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
    setMobileTab(getInitialMobileTab(pathname));
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onMediaChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onMediaChange);
    };
  }, [mobileOpen]);

  const toggleMobileMenu = () => {
    setMobileOpen((prev) => {
      const next = !prev;
      if (next) setMobileTab(getInitialMobileTab(pathname));
      return next;
    });
  };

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
              aria-controls="mobile-atelier-nav"
              onClick={toggleMobileMenu}
              className="group inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-hairline-strong bg-surface/90 px-3 text-ink shadow-sm transition-colors hover:border-accent lg:hidden"
            >
              <span className="hidden font-montserrat text-[10px] font-semibold tracking-[0.18em] text-ink-soft uppercase transition-colors group-hover:text-accent min-[380px]:inline">
                {mobileOpen ? "Close" : "Menu"}
              </span>
              <span className="relative flex h-3.5 w-4 flex-col items-end justify-center gap-[5px]">
                <span
                  className={`block h-[1.5px] rounded-full bg-current transition-all duration-300 ${
                    mobileOpen
                      ? "w-4 translate-y-[3.25px] rotate-45 bg-accent"
                      : "w-4"
                  }`}
                />
                <span
                  className={`block h-[1.5px] rounded-full transition-all duration-300 ${
                    mobileOpen
                      ? "w-4 -translate-y-[3.25px] -rotate-45 bg-accent"
                      : "w-2.5 bg-accent group-hover:w-4"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Atelier Vault Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-atelier-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[60] flex justify-end lg:hidden"
          >
            {/* Blurred Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Architectural Slide-Over Vault */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="bg-atelier-grid relative z-10 flex h-dvh w-full flex-col overflow-hidden bg-surface text-ink shadow-2xl sm:max-w-[440px] sm:border-l sm:border-hairline"
            >
              {/* Ambient radial sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-60 blur-3xl"
                style={{ background: "var(--glow-a)" }}
              />

              {/* Drawer Top Bar */}
              <div className="relative flex shrink-0 items-center justify-between gap-3 border-b border-hairline bg-surface/90 px-4 py-3.5 backdrop-blur-md sm:px-6">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <ApprovedLogo
                    variant={isDark ? "mono-white" : "colour"}
                    tagline="none"
                    markOnly
                    className="h-8 w-8 shrink-0"
                  />
                  <div className="flex flex-col leading-none">
                    <span className="font-cinzel text-sm font-bold tracking-[0.14em] text-ink">
                      S GOLD
                    </span>
                    <span className="mt-1 font-montserrat text-[8px] font-semibold tracking-[0.22em] text-accent uppercase">
                      Atelier Index
                    </span>
                  </div>
                </Link>

                <div className="flex items-center gap-2">
                  {/* Compact Theme Switcher inside drawer */}
                  <div
                    role="group"
                    aria-label="Mobile menu theme switcher"
                    className="relative flex items-center rounded-full border border-hairline bg-canvas-alt p-0.5"
                  >
                    {[
                      { id: "atelier-ivory" as const, label: "Ivory", Icon: Sun },
                      {
                        id: "obsidian-bronze" as const,
                        label: "Noir",
                        Icon: Moon,
                      },
                    ].map(({ id, label, Icon }) => {
                      const active = theme === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setTheme(id)}
                          aria-label={`Switch to ${label} theme`}
                          className={`relative z-10 flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold transition-colors ${
                            active
                              ? "text-accent-fg"
                              : "text-ink-muted hover:text-ink"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="mobile-drawer-theme-pill"
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 30,
                              }}
                              className="absolute inset-0 -z-10 rounded-full bg-accent"
                            />
                          )}
                          <Icon className="h-3 w-3" />
                          <span className="hidden min-[380px]:inline">
                            {label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-canvas-alt/70 text-ink transition hover:border-accent hover:text-accent"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Curated Body */}
              <div className="relative flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
                {/* Primary Service Bento Cards (Always Pinned) */}
                <div className="mb-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-montserrat text-[10px] font-semibold tracking-[0.2em] text-ink-muted uppercase">
                      Core Services
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-gold">
                      <Sparkles className="h-3 w-3" />
                      Spot Rate
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {MOBILE_SERVICE_CARDS.map(
                      ({ code, label, caption, href, Icon }) => {
                        const active = pathname === href;
                        return (
                          <Link
                            key={href}
                            href={href}
                            onClick={() => setMobileOpen(false)}
                            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-3 transition-all min-[380px]:p-3.5 ${
                              active
                                ? "border-accent bg-accent-soft/70 shadow-sm"
                                : "border-hairline bg-surface-elevated hover:border-accent/50"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`inline-flex h-7 w-7 items-center justify-center rounded-xl border ${
                                  active
                                    ? "border-accent/30 bg-accent text-accent-fg"
                                    : "border-hairline bg-canvas-alt text-accent"
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <span className="font-mono text-[10px] font-medium text-ink-muted">
                                {code}
                              </span>
                            </div>

                            <div className="mt-3">
                              <div className="flex items-center justify-between gap-1">
                                <span
                                  className={`text-xs font-semibold min-[380px]:text-[13px] ${
                                    active ? "text-accent" : "text-ink"
                                  }`}
                                >
                                  {label}
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-[11px] text-ink-muted">
                                {caption}
                              </p>
                            </div>
                          </Link>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Interactive Segmented Pillar Switcher */}
                <div
                  role="tablist"
                  aria-label="Navigation sections"
                  className="grid grid-cols-3 gap-1 rounded-2xl border border-hairline bg-canvas-alt p-1"
                >
                  {MOBILE_TABS.map((tab) => {
                    const selected = mobileTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setMobileTab(tab.id)}
                        className={`relative z-10 flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold transition-colors ${
                          selected
                            ? "text-accent-fg"
                            : "text-ink-soft hover:text-ink"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="mobile-menu-tab-pill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 -z-10 rounded-xl bg-accent shadow-sm"
                          />
                        )}
                        <span>{tab.label}</span>
                        <span
                          className={`font-mono text-[9px] ${
                            selected ? "text-accent-fg/80" : "text-ink-muted"
                          }`}
                        >
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Panel Content */}
                <AnimatePresence mode="wait">
                  {mobileTab !== "locations" ? (
                    <motion.nav
                      key={mobileTab}
                      role="tabpanel"
                      aria-label={
                        mobileTab === "atelier"
                          ? "Atelier Navigation"
                          : "Trust & Guides Navigation"
                      }
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="mt-3.5 flex flex-col gap-2"
                    >
                      {(mobileTab === "atelier"
                        ? MOBILE_ATELIER_ITEMS
                        : MOBILE_TRUST_ITEMS
                      ).map((item, idx) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`group flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 transition-all ${
                              active
                                ? "border-accent bg-accent-soft/75"
                                : "border-hairline bg-surface-elevated/80 hover:border-accent/40 hover:bg-surface-elevated"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-semibold ${
                                  active
                                    ? "bg-accent text-accent-fg"
                                    : "bg-canvas-alt text-ink-muted group-hover:text-accent"
                                }`}
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <div className="min-w-0">
                                <div
                                  className={`truncate text-sm font-semibold ${
                                    active ? "text-accent" : "text-ink"
                                  }`}
                                >
                                  {item.label}
                                </div>
                                <div className="truncate text-[11px] text-ink-muted">
                                  {item.caption}
                                </div>
                              </div>
                            </div>
                            <ArrowUpRight
                              className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                active
                                  ? "text-accent"
                                  : "text-ink-muted group-hover:text-accent"
                              }`}
                            />
                          </Link>
                        );
                      })}
                    </motion.nav>
                  ) : (
                    <motion.nav
                      key="locations"
                      role="tabpanel"
                      aria-label="Branch Locations Navigation"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="mt-3.5 flex flex-col gap-2.5"
                    >
                      {/* Flagship All Locations Card */}
                      <Link
                        href="/locations"
                        onClick={() => setMobileOpen(false)}
                        className={`group flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-all ${
                          pathname === "/locations"
                            ? "border-accent bg-accent-soft/75"
                            : "border-hairline bg-surface-elevated hover:border-accent/50"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              pathname === "/locations"
                                ? "bg-accent text-accent-fg"
                                : "bg-gold-soft text-gold"
                            }`}
                          >
                            <MapPin className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div
                              className={`truncate text-sm font-semibold ${
                                pathname === "/locations"
                                  ? "text-accent"
                                  : "text-ink"
                              }`}
                            >
                              All Locations (20+ Branches)
                            </div>
                            <div className="truncate text-[11px] text-ink-muted">
                              Hyderabad, Telangana &amp; Andhra Pradesh
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                      </Link>

                      {/* City Cards Grid */}
                      <div className="grid grid-cols-1 gap-2 min-[340px]:grid-cols-2">
                        {MOBILE_CITY_BRANCHES.map((branch, idx) => {
                          const active = pathname === branch.href;
                          return (
                            <Link
                              key={branch.href}
                              href={branch.href}
                              onClick={() => setMobileOpen(false)}
                              className={`group flex flex-col justify-between rounded-2xl border p-3 transition-all ${
                                idx === 2 ? "min-[340px]:col-span-2" : ""
                              } ${
                                active
                                  ? "border-accent bg-accent-soft/75"
                                  : "border-hairline bg-surface-elevated/80 hover:border-accent/40"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[10px] text-ink-muted">
                                  0{idx + 1}
                                </span>
                                <ArrowUpRight
                                  className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                    active
                                      ? "text-accent"
                                      : "text-ink-muted group-hover:text-accent"
                                  }`}
                                />
                              </div>
                              <div className="mt-2">
                                <div
                                  className={`text-sm font-semibold ${
                                    active ? "text-accent" : "text-ink"
                                  }`}
                                >
                                  {branch.city}
                                </div>
                                <div className="text-[11px] text-ink-muted">
                                  {branch.region}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.nav>
                  )}
                </AnimatePresence>
              </div>

              {/* Anchored Bottom Concierge Dock */}
              <div className="relative shrink-0 border-t border-hairline bg-surface/95 px-4 pt-3 pb-4 backdrop-blur-md sm:px-6 sm:pb-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {CONTACT_DETAILS.hours}
                  </span>
                  <span className="font-mono text-[10px] text-ink-soft">
                    {CONTACT_DETAILS.primaryPhone}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:gap-2.5">
                  <a
                    href={CONTACT_DETAILS.primaryTel}
                    className="flex items-center justify-center gap-2 rounded-full border border-hairline-strong bg-canvas-alt/60 py-2.5 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-accent" />
                    <span>Call Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenQuote();
                    }}
                    className="btn-shimmer flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-accent py-2.5 text-xs font-semibold text-accent-fg shadow-md transition hover:bg-accent-hover"
                  >
                    <span>Get Instant Quote</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
