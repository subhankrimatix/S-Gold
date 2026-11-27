"use client";

import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";
import { CONTACT_DETAILS } from "@/data/sgoldContent";

const PRIVACY_SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "We collect information that you provide directly to us, including contact information (name, phone number, email) and documentation required for gold valuation and legal compliance (Aadhaar, PAN, Bank Details). We may also collect technical data such as your IP address, browser type, and device identifiers when you interact with our website.",
  },
  {
    title: "2. How We Use Your Information",
    body: "Your information is used to process transactions, comply with government regulations for gold buying, provide you with a transparent valuation of your assets, improve our website performance, and occasionally send you service-related updates.",
  },
  {
    title: "3. Data Retention",
    body: "We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, including for the purposes of satisfying any legal, accounting, or reporting requirements as mandated by Indian financial regulations.",
  },
  {
    title: "4. Cookies and Tracking",
    body: "We use cookies and similar tracking technologies to track the activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.",
  },
  {
    title: "5. Information Sharing & Disclosure",
    body: "We do not sell your personal data. We only share information with government authorities when legally required or with trusted service providers who assist in our operations (e.g., bank transfer processing and identity verification services).",
  },
  {
    title: "6. Third-party Links",
    body: "Our website may contain links to other sites that are not operated by us. If you click on a third party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit.",
  },
  {
    title: "7. Children's Privacy",
    body: "Our services are not intended for use by children under the age of 18. We do not knowingly collect personally identifiable information from anyone under the age of 18.",
  },
  {
    title: "8. Security",
    body: "The security of your data is important to us. We implement robust security measures to protect your data. All physical documentation is stored securely, and digital data is encrypted. However, no method of transmission over the Internet or method of electronic storage is 100% secure.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <PageHeroBanner
        kicker="Legal"
        title="Privacy"
        highlight="Policy"
        subtitle="Your privacy is important to us. This policy explains how S Gold collects, uses, and protects your information."
      />
      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-5 px-5 sm:space-y-6 sm:px-8">
          {PRIVACY_SECTIONS.map((s, idx) => (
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
          <p className="pt-4 text-sm text-ink-muted">
            Questions about our privacy practices? Contact us at{" "}
            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              className="font-semibold text-accent underline"
            >
              {CONTACT_DETAILS.email}
            </a>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
