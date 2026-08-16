"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { OpeningExperience } from "@/components/OpeningExperience";
import { GoldenThread } from "@/components/GoldenThread";
import { AmbientPlayer } from "@/components/signature/AmbientPlayer";
import { Archivist } from "@/components/signature/Archivist";
import { PageTransition } from "@/components/PageTransition";

const OPENING_SEEN_KEY = "ghion-opening-seen";

export function AppChrome({ children }: { children: ReactNode }) {
  const [openingComplete, setOpeningComplete] = useState(false);
  const [showOpening, setShowOpening] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem(OPENING_SEEN_KEY) === "1") {
      setOpeningComplete(true);
      setShowOpening(false);
    }
  }, []);

  const completeOpening = useCallback(() => {
    setOpeningComplete(true);
    sessionStorage.setItem(OPENING_SEEN_KEY, "1");
  }, []);

  return (
    <>
      {showOpening && <OpeningExperience onComplete={completeOpening} />}
      <div
        aria-hidden={!openingComplete}
        className={
          openingComplete
            ? "visible"
            : "invisible fixed inset-0 overflow-hidden"
        }
      >
        <GoldenThread />
        <AmbientPlayer />
        <Archivist />
        <SiteNav />
        <main className="min-h-screen bg-paper text-ink">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
