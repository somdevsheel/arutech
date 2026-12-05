"use client";

import { useEffect } from "react";
import { trackProductClick } from "@/lib/analytics";

/** One document-level listener that reports clicks on any <a data-track-product=...>. */
export default function ProductLinkTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[data-track-product]") as HTMLAnchorElement | null;
      if (!a) return;
      trackProductClick(
        a.dataset.trackProduct || "unknown",
        a.dataset.trackLink || "link",
        a.dataset.trackLocation || "unknown",
        a.href
      );
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
