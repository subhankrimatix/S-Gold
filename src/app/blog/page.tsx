"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, X } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";
import { BLOG_POSTS } from "@/data/sgoldContent";

function BlogContent() {
  const [selectedPost, setSelectedPost] = useState<(typeof BLOG_POSTS)[number] | null>(null);

  return (
    <>
      <PageHeroBanner
        kicker="Resources"
        title="S Gold"
        highlight="Journal"
        subtitle="Insights, guides, and transparency reports from the gold buying industry."
      />

      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-3">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.title} delay={idx * 0.08}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                        {post.category}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-5 font-serif text-2xl font-semibold text-ink">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-hairline pt-4">
                    <span className="font-mono text-xs text-ink-muted">
                      {post.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold text-accent uppercase hover:underline"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 rounded-3xl border border-hairline bg-canvas-alt p-8">
            <h3 className="font-serif text-2xl font-semibold text-ink">
              Journal FAQ
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <p className="font-semibold text-ink">
                  How do I know if my gold is pure?
                </p>
                <p className="mt-2 text-sm text-ink-soft">
                  You can check hallmark stamps or perform non-destructive checks
                  at an S Gold branch with live XRF spectroscopy.
                </p>
              </div>
              <div>
                <p className="font-semibold text-ink">What is XRF technology?</p>
                <p className="mt-2 text-sm text-ink-soft">
                  X-Ray Fluorescence measures exact metal composition across
                  gold, silver, and copper without melting or scratching.
                </p>
              </div>
              <div>
                <p className="font-semibold text-ink">
                  Can I sell pledged gold?
                </p>
                <p className="mt-2 text-sm text-ink-soft">
                  Yes, S Gold accompanies you to clear your bank or pawnbroker
                  loan and pays you the remaining market balance immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Article Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-hairline bg-surface p-5 shadow-2xl sm:p-9"
            >
              <div className="flex items-center justify-between gap-3 border-b border-hairline pb-4">
                <div className="flex items-center gap-2 text-accent">
                  <BookOpen className="h-4 w-4 shrink-0" />
                  <span className="font-mono text-[11px] font-semibold uppercase sm:text-xs">
                    {selectedPost.category} · {selectedPost.date}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Close article"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                {selectedPost.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {selectedPost.excerpt}
              </p>
              <ul className="mt-6 space-y-3">
                {selectedPost.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function BlogPage() {
  return (
    <SiteShell>
      <BlogContent />
    </SiteShell>
  );
}
