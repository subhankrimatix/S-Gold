"use client";

import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { CityLocationView } from "@/components/CityLocationView";
import { REGIONAL_CITIES } from "@/data/sgoldContent";

export default function KarimnagarPage() {
  return (
    <SiteShell>
      <CityLocationView cityInfo={REGIONAL_CITIES.karimnagar} />
    </SiteShell>
  );
}
