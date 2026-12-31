"use client";

import { usePathname } from "next/navigation";

/**
 * The address of the current page. When Vercel regenerates the French home
 * page, it renders it as "/index" instead of "/": without this correction,
 * the page is sent with a wrong language link and no current menu item.
 */
export function usePagePath() {
  const pathname = usePathname();
  return pathname === "/index" ? "/" : pathname;
}
