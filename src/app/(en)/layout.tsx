import type { Metadata } from "next";
import "../globals.css";
import RootDocument from "@/components/RootDocument";
import { siteMetadata } from "@/content/i18n";

export const metadata: Metadata = siteMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
