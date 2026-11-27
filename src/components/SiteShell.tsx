"use client";

import React, { createContext, useContext, useState } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ConciergeDrawer } from "./ConciergeDrawer";

interface BookingContextValue {
  openQuote: (presetService?: string, presetBranch?: string) => void;
}

const BookingContext = createContext<BookingContextValue>({
  openQuote: () => {},
});

export function useBooking() {
  return useContext(BookingContext);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [presetService, setPresetService] = useState<string | undefined>();
  const [presetBranch, setPresetBranch] = useState<string | undefined>();

  const openQuote = (service?: string, branch?: string) => {
    setPresetService(service);
    setPresetBranch(branch);
    setOpen(true);
  };

  return (
    <BookingContext.Provider value={{ openQuote }}>
      <div className="flex min-h-screen flex-col bg-canvas text-ink">
        <SiteHeader onOpenQuote={(svc) => openQuote(svc)} />
        <main className="flex-1">{children}</main>
        <SiteFooter onOpenQuote={() => openQuote()} />
        <ConciergeDrawer
          open={open}
          onClose={() => setOpen(false)}
          presetService={presetService}
          presetSalon={presetBranch}
        />
      </div>
    </BookingContext.Provider>
  );
}
