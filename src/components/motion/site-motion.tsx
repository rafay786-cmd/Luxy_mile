"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    let disposed = false;
    let stop: (() => void) | undefined;

    void import("@/lib/site-motion").then(
      ({ startSiteMotion }) => {
        if (!disposed) stop = startSiteMotion(document.body);
      },
      () => {
        // The page is usable if the optional motion chunk fails to load.
      },
    );

    return () => {
      disposed = true;
      stop?.();
    };
  }, [pathname]);

  return null;
}
