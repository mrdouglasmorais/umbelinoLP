"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/Magnetic";

const storageKey = "umbelino-privacy";

export function PrivacyNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      setOpen(localStorage.getItem(storageKey) !== "1");
    } catch {
      setOpen(true);
    }
  }, []);

  if (!open) return null;

  return (
    <div className="privacy-notice fixed bottom-4 left-4 right-4 z-40 flex flex-col gap-3 rounded-2xl border border-white/15 bg-ink/90 p-4 text-sm text-sand shadow-2xl backdrop-blur md:left-auto md:max-w-sm">
      <p>
        Esta página mede o resultado dos anúncios. Os detalhes estão nas{" "}
        <Link href="/politicas" className="text-teal underline">
          políticas
        </Link>
        .
      </p>
      <Magnetic
        zoneClassName="self-start"
        wiggle
        onClick={() => {
          try {
            localStorage.setItem(storageKey, "1");
          } catch {
            /* ignore private mode */
          }
          setOpen(false);
        }}
      >
        Entendi
      </Magnetic>
    </div>
  );
}
