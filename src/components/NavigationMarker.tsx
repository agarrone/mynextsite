"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

/**
 * Flags the document once the visitor has moved to another page, so that
 * pages appear faster than on the first visit (see .reveal in globals.css).
 */
export default function NavigationMarker() {
  const pathname = usePathname();
  const firstPathname = useRef(pathname);

  useLayoutEffect(() => {
    if (pathname !== firstPathname.current) {
      document.documentElement.dataset.navigated = "";
    }
  }, [pathname]);

  return null;
}
