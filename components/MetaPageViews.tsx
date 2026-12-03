"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { whenFbq } from "@/lib/meta";

export function MetaPageViews() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    void whenFbq(() => window.fbq?.("track", "PageView"));
  }, [pathname]);

  return null;
}
