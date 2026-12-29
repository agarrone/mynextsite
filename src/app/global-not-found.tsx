import type { Metadata } from "next";
import "./globals.css";
import NotFoundPage from "@/components/pages/NotFoundPage";
import RootDocument from "@/components/RootDocument";
import { siteMetadata } from "@/content/i18n";

export const metadata: Metadata = {
  ...siteMetadata,
  title: "404 | Antonin Garrone",
};

// One page serves every unknown address: the language comes from the address,
// before first paint, and globals.css hides the other one.
const langScript = `if (/^\\/en(\\/|$)/.test(location.pathname)) document.documentElement.lang = "en";`;

export default function GlobalNotFound() {
  return (
    <RootDocument lang="fr" showNavigation={false}>
      <script dangerouslySetInnerHTML={{ __html: langScript }} />
      <NotFoundPage lang="fr" />
      <NotFoundPage lang="en" />
    </RootDocument>
  );
}
