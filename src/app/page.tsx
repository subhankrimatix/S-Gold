"use client";

import React from "react";
import { SiteShell, useBooking } from "@/components/SiteShell";
import { HeroShowcase } from "@/components/HeroShowcase";
import { LandingSections } from "@/components/LandingSections";

function HomeContent() {
  const { openQuote } = useBooking();
  return (
    <>
      <HeroShowcase onOpenQuote={(svc) => openQuote(svc)} />
      <LandingSections onOpenQuote={(svc, br) => openQuote(svc, br)} />
    </>
  );
}

export default function HomePage() {
  return (
    <SiteShell>
      <HomeContent />
    </SiteShell>
  );
}
