import type { ReactNode } from "react";
import LanguageSwitch from "@/components/LanguageSwitch";
import MobileMenu from "@/components/MobileMenu";
import NavigationMarker from "@/components/NavigationMarker";
import NavLinks from "@/components/NavLinks";
import SoundToggle from "@/components/SoundToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { ui, type Lang } from "@/content/i18n";

// Applied before first paint so dark mode doesn't flash white on load.
const themeScript = `(function () {
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}
  var dark = stored
    ? stored === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try {
    if (sessionStorage.getItem("flipped")) {
      document.documentElement.dataset.flipped = "";
      document.documentElement.dataset.greeting = "arriving";
    }
  } catch (e) {}
})();`;

// After a change of language, the page stays at the same height.
const scrollScript = `try {
  var y = sessionStorage.getItem("flipped");
  sessionStorage.removeItem("flipped");
  if (y) scrollTo(0, Number(y));
} catch (e) {}`;

type Props = {
  lang: Lang;
  /** Off on the 404 page, which has its own links in both languages. */
  showNavigation?: boolean;
  children: ReactNode;
};

export default function RootDocument({
  lang,
  showNavigation = true,
  children,
}: Props) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          async
          src="https://cdn.seline.com/seline.js"
          data-token="29a7745505096dc"
        />
      </head>
      <body className="antialiased" data-cuelume-emphasis="subtle">
        <NavigationMarker />
        <header className="site-header fixed inset-x-0 top-0 z-40 flex items-center justify-between p-5 sm:px-8 sm:py-6">
          {showNavigation && <MobileMenu lang={lang} />}
          <div className="-mr-2.5 ml-auto flex items-center">
            {showNavigation && <LanguageSwitch lang={lang} />}
            <SoundToggle label={ui[lang].soundToggle} />
            <ThemeToggle label={ui[lang].themeToggle} />
          </div>
        </header>
        {showNavigation && (
          <aside className="site-nav fixed left-0 top-[204px] z-40 hidden pl-8 lg:block">
            <nav aria-label={ui[lang].nav}>
              <NavLinks lang={lang} />
            </nav>
          </aside>
        )}
        {children}
        <script dangerouslySetInnerHTML={{ __html: scrollScript }} />
      </body>
    </html>
  );
}
