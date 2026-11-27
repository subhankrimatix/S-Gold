"use client";

import React, { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Play, TrendingUp } from "lucide-react";
import { useAtelierTheme } from "./ThemeProvider";

const GoldRibbonCanvas = dynamic(
  () => import("./GoldRibbonCanvas").then((m) => m.GoldRibbonCanvas),
  { ssr: false }
);

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

type TimeframeKey = "1D" | "1W" | "1M" | "1Y";

interface ChartDataset {
  rate: number;
  delta: string;
  points: number[];
  labels: string[];
}

const CHART_DATASETS: Record<TimeframeKey, ChartDataset> = {
  "1D": {
    rate: 7210,
    delta: "+0.8%",
    points: [7112, 7128, 7120, 7146, 7138, 7164, 7152, 7194, 7176, 7224, 7202, 7210],
    labels: [
      "09:00",
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "Now",
    ],
  },
  "1W": {
    rate: 7210,
    delta: "+1.9%",
    points: [7075, 7092, 7084, 7118, 7135, 7126, 7162, 7150, 7182, 7174, 7198, 7210],
    labels: [
      "Mon AM",
      "Mon PM",
      "Tue AM",
      "Tue PM",
      "Wed AM",
      "Wed PM",
      "Thu AM",
      "Thu PM",
      "Fri AM",
      "Fri PM",
      "Sat",
      "Today",
    ],
  },
  "1M": {
    rate: 7210,
    delta: "+4.2%",
    points: [6920, 6945, 6930, 6980, 7015, 6995, 7055, 7090, 7125, 7110, 7175, 7210],
    labels: [
      "D-30",
      "D-27",
      "D-24",
      "D-21",
      "D-18",
      "D-15",
      "D-12",
      "D-09",
      "D-06",
      "D-03",
      "D-01",
      "Today",
    ],
  },
  "1Y": {
    rate: 7210,
    delta: "+18.4%",
    points: [6090, 6180, 6290, 6240, 6420, 6580, 6510, 6720, 6860, 6990, 7110, 7210],
    labels: [
      "Dec",
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
    ],
  },
};

const TIMEFRAMES: TimeframeKey[] = ["1D", "1W", "1M", "1Y"];

export function HeroShowcase({
  onOpenQuote,
}: {
  onOpenQuote: (service?: string) => void;
}) {
  const { theme } = useAtelierTheme();
  const [timeframe, setTimeframe] = useState<TimeframeKey>("1D");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Smooth interactive 3D pointer tilt for the floating glass card & 3D WebGL scene
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    pointerX.set(nx);
    pointerY.set(ny);
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    pointerRef.current = { x: 0, y: 0 };
    setHoverIdx(null);
  };

  const dataset = CHART_DATASETS[timeframe];

  const chart = useMemo(() => {
    const w = 380;
    const h = 112;
    const padX = 8;
    const padTop = 14;
    const padBottom = 8;
    const min = Math.min(...dataset.points) - 18;
    const max = Math.max(...dataset.points) + 18;

    const coords = dataset.points.map((val, i) => {
      const x =
        padX + (i / (dataset.points.length - 1)) * (w - padX * 2);
      const y =
        h -
        padBottom -
        ((val - min) / (max - min)) * (h - padTop - padBottom);
      return { x, y, val, label: dataset.labels[i] };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ");
    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${h} L ${coords[0].x.toFixed(1)} ${h} Z`;

    return { w, h, coords, linePath, areaPath };
  }, [dataset]);

  const activePoint =
    hoverIdx !== null ? chart.coords[hoverIdx] : chart.coords[chart.coords.length - 1];

  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-36 sm:pb-28">
      {/* Warm architectural background glow matching UI palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 42%, var(--glow-a) 0%, transparent 56%), radial-gradient(circle at 18% 72%, var(--glow-b) 0%, transparent 50%)",
        }}
      />

      {/* Subtle corner accent wedge (bottom-left architectural detail) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-20 w-14 origin-bottom-left -skew-x-24 bg-accent opacity-90 sm:h-36 sm:w-28"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/90 px-3.5 py-1.5 shadow-sm backdrop-blur-sm sm:gap-2.5 sm:px-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-[11px] font-medium tracking-wide text-ink-soft sm:text-xs">
              Trusted Gold Buyers in Hyderabad
            </span>
          </motion.div>

          <div className="mt-5 overflow-hidden sm:mt-6">
            <motion.h1
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: LUXURY_EASE }}
              className="font-serif text-[2.2rem] leading-[1.07] font-semibold tracking-tight text-ink sm:text-[3.6rem] lg:text-[4.15rem] xl:text-[4.55rem]"
            >
              Sell pledged gold with a{" "}
              <span className="italic text-accent">premium,</span> fast
              experience.
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: LUXURY_EASE }}
            className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft sm:mt-6 sm:text-[17px]"
          >
            Instant valuation, transparent pricing, and a modern trust-first
            experience built for customers who want clarity and speed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: LUXURY_EASE }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <button
              type="button"
              onClick={() => onOpenQuote("Instant Gold Valuation")}
              className="btn-shimmer inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-fg shadow-[0_18px_36px_-14px_rgba(104,24,34,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover sm:w-auto"
            >
              <span>Get Instant Quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="#workflow"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-hairline-strong bg-surface/85 px-6 py-3.5 text-sm font-semibold text-ink backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent sm:w-auto"
            >
              <span>See How It Works</span>
              <Play className="h-3.5 w-3.5 text-accent" />
            </a>
          </motion.div>

          {/* 3 Clean Bottom Stats */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: LUXURY_EASE }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-hairline pt-6 sm:mt-12 sm:gap-6 sm:pt-7"
          >
            <div>
              <p className="font-serif text-xl font-semibold text-ink sm:text-3xl">
                10K+
              </p>
              <p className="mt-1 text-[11px] leading-snug text-ink-muted sm:text-xs">
                Customers Served
              </p>
            </div>
            <div>
              <p className="font-serif text-xl font-semibold text-ink sm:text-3xl">
                15 Min
              </p>
              <p className="mt-1 text-[11px] leading-snug text-ink-muted sm:text-xs">
                Typical Evaluation
              </p>
            </div>
            <div>
              <p className="font-serif text-xl font-semibold text-ink sm:text-3xl">
                100%
              </p>
              <p className="mt-1 text-[11px] leading-snug text-ink-muted sm:text-xs">
                Transparent Process
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Layered 3D Metallic Gold Ribbon + Translucent Live Chart Card */}
        <div
          className="relative touch-pan-y lg:col-span-6"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ perspective: 1200 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
            style={{ rotateX, rotateY }}
            className="relative mx-auto h-[320px] w-full max-w-[580px] sm:h-[430px]"
          >
            {/* Floating ambient breathing wrapper */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full"
            >
              {/* LAYER 1 (BEHIND CARD): Subtle Warm Ambient Radial Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 z-0 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, var(--glow-a) 0%, transparent 72%)",
                }}
              />

              {/* LAYER 2 (MIDDLE): Translucent Glass Live Gold Rate Card */}
              <div
                ref={cardRef}
                className="absolute top-1/2 left-1/2 z-10 w-[74%] -translate-x-1/2 -translate-y-1/2 -rotate-4 rounded-[22px] border border-hairline-strong bg-surface/85 p-4 shadow-[0_32px_70px_-24px_rgba(28,22,19,0.28)] backdrop-blur-xl sm:w-[71%] sm:rounded-[26px] sm:p-7"
              >
                {/* Header row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <span className="h-3 w-3 shrink-0 rounded-full bg-gradient-to-br from-[#F4D392] via-[#C89242] to-[#8C5B1D] shadow-sm sm:h-3.5 sm:w-3.5" />
                    <span className="text-xs font-medium text-ink sm:text-sm">
                      Live Gold Rate
                    </span>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 sm:px-2.5 sm:text-xs dark:text-emerald-400">
                    <TrendingUp className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    {dataset.delta}
                  </span>
                </div>

                {/* Live Rate Number */}
                <div className="mt-2 flex items-baseline gap-1.5 sm:mt-3 sm:gap-2">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`${timeframe}-${activePoint.val}`}
                      initial={{ opacity: 0.55, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0.55, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-[2.65rem]"
                    >
                      ₹{activePoint.val.toLocaleString("en-IN")}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-[11px] font-medium text-ink-muted sm:text-sm">
                    / gram
                  </span>
                  {hoverIdx !== null && (
                    <span className="ml-auto font-mono text-[10px] text-accent">
                      {activePoint.label}
                    </span>
                  )}
                </div>

                {/* Animated Live Area Chart */}
                <div className="relative mt-2 sm:mt-3">
                  <svg
                    viewBox={`0 0 ${chart.w} ${chart.h}`}
                    className="h-18 w-full overflow-visible sm:h-28"
                    role="img"
                    aria-label="Live gold price movement chart"
                  >
                    <defs>
                      <linearGradient
                        id="heroChartArea"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#C98A3B"
                          stopOpacity="0.38"
                        />
                        <stop
                          offset="100%"
                          stopColor="#C98A3B"
                          stopOpacity="0.02"
                        />
                      </linearGradient>
                    </defs>

                    {/* Soft vertical financial grid lines */}
                    {[76, 152, 228, 304].map((x) => (
                      <line
                        key={x}
                        x1={x}
                        y1="8"
                        x2={x}
                        y2={chart.h}
                        stroke="var(--hairline)"
                        strokeWidth="1"
                      />
                    ))}

                    <motion.path
                      key={`area-${timeframe}`}
                      d={chart.areaPath}
                      fill="url(#heroChartArea)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.55 }}
                    />

                    <motion.path
                      key={`line-${timeframe}`}
                      d={chart.linePath}
                      fill="none"
                      stroke="#C48135"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.95, ease: LUXURY_EASE }}
                    />

                    {/* Interactive hover targets + pulsing live dot */}
                    {chart.coords.map((pt, idx) => {
                      const isLast = idx === chart.coords.length - 1;
                      const isHovered = hoverIdx === idx;
                      return (
                        <g key={pt.label}>
                          {(isLast || isHovered) && (
                            <>
                              <motion.circle
                                cx={pt.x}
                                cy={pt.y}
                                r="7"
                                fill="#C48135"
                                animate={{
                                  scale: [1, 1.7, 1],
                                  opacity: [0.45, 0, 0.45],
                                }}
                                transition={{
                                  duration: 2.2,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                              />
                              <circle
                                cx={pt.x}
                                cy={pt.y}
                                r="3.8"
                                fill="#FFFFFF"
                                stroke="#C48135"
                                strokeWidth="2"
                              />
                            </>
                          )}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="14"
                            fill="transparent"
                            className="cursor-pointer"
                            onMouseEnter={() => setHoverIdx(idx)}
                            onClick={() =>
                              setHoverIdx(hoverIdx === idx ? null : idx)
                            }
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Timeframe Selector Pills matching 1D / 1W / 1M / 1Y */}
                <div className="mt-2.5 flex items-center gap-1.5 sm:mt-3 sm:gap-2">
                  {TIMEFRAMES.map((tf) => {
                    const active = tf === timeframe;
                    return (
                      <button
                        key={tf}
                        type="button"
                        onClick={() => {
                          setTimeframe(tf);
                          setHoverIdx(null);
                        }}
                        className={`relative z-10 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors sm:px-3.5 ${
                          active
                            ? "text-accent-fg"
                            : "bg-canvas-alt/70 text-ink-soft hover:text-ink"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-timeframe-pill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 -z-10 rounded-full bg-accent shadow-sm"
                          />
                        )}
                        {tf}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* LAYER 3 (THREE.JS WEBGL 3D SCENE): Sculpted 24K Gold Ribbon, Ingot & Coins */}
              <GoldRibbonCanvas
                pointerRef={pointerRef}
                cardRef={cardRef}
                isDarkTheme={theme === "obsidian-bronze"}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
