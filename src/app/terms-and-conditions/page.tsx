"use client";

import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";

const TERMS_SECTIONS = [
  {
    title: "1. Ownership of Gold",
    body: "By offering gold to S Gold, you represent and warrant that you are the legal and rightful owner of the gold and that it is free from all encumbrances and claims. You agree to indemnify S Gold against any third-party claims regarding ownership.",
  },
  {
    title: "2. Identification Requirements",
    body: "In compliance with Indian anti-money laundering regulations and local laws, sellers must provide valid government-issued photo identification (Aadhaar/PAN) and address proof. S Gold reserves the right to refuse service if documentation is insufficient or suspicious.",
  },
  {
    title: "3. Valuation & Testing",
    body: "All gold is tested using non-destructive XRF technology. You agree that the valuation provided by S Gold is based on current live market rates minus deductions for impurities, stones, and administrative costs. The final offer provided is based on these objective technical findings.",
  },
  {
    title: "4. Payment Terms",
    body: "Payments are made via Cash (within statutory limits), IMPS, RTGS, or UPI. Once payment is accepted and processed, the transaction is considered final and irreversible. S Gold is not responsible for delays caused by banking system failures.",
  },
  {
    title: "5. Intellectual Property",
    body: "All content on this website, including text, graphics, logos, and software, is the property of S Gold and is protected by copyright and intellectual property laws. Unauthorized use or reproduction is strictly prohibited.",
  },
  {
    title: "6. Limitation of Liability",
    body: "S Gold shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use or inability to use our services or website, even if S Gold has been advised of the possibility of such damages.",
  },
  {
    title: "7. Termination",
    body: "We reserve the right to terminate or suspend access to our service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.",
  },
  {
    title: "8. Governing Law",
    body: "These Terms shall be governed and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts located in Hyderabad, Telangana.",
  },
  {
    title: "9. Changes to Terms",
    body: "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <SiteShell>
      <PageHeroBanner
        kicker="Legal"
        title="Terms &"
        highlight="Conditions"
        subtitle="Please read these terms carefully before transacting with S Gold."
      />
      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-5 px-5 sm:space-y-6 sm:px-8">
          {TERMS_SECTIONS.map((s, idx) => (
            <Reveal key={s.title} delay={idx * 0.03}>
              <div className="rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
                <h2 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                  {s.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
