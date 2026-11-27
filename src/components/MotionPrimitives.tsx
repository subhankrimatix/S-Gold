"use client";

import React from "react";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageHeroBanner({
  kicker,
  title,
  highlight,
  subtitle,
  children,
}: {
  kicker: string;
  title: string;
  highlight?: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-atelier-grid relative overflow-hidden border-b border-hairline pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--glow-a) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-[-8%] h-[360px] w-[360px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--glow-b) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: LUXURY_EASE }}
          className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface px-4 py-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-accent uppercase">
            {kicker}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
          className="mt-6 max-w-4xl font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-6xl"
        >
          {title}{" "}
          {highlight && <span className="italic text-accent">{highlight}</span>}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: LUXURY_EASE }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          {subtitle}
        </motion.p>

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: LUXURY_EASE }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
