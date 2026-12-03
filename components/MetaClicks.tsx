"use client";

import { useEffect } from "react";
import { trackLink } from "@/lib/meta";

export function MetaClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.dataset.tracked === "1") return;
      void trackLink(anchor);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
