import type { ReactNode } from "react";
import HomeSection from "@/components/HomeSection";
import InteractiveFrog from "@/components/InteractiveFrog";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { contacts } from "@/content/contacts";
import { current, currentTitle, proud, proudTitle } from "@/content/home";
import { ui, type Lang } from "@/content/i18n";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Antonin Garrone",
  url: "https://agarrone.fr",
  image: "https://agarrone.fr/og.png",
  jobTitle: ["Product Manager", "Product Designer"],
  worksFor: {
    "@type": "Organization",
    name: "data.gouv.fr",
    url: "https://www.data.gouv.fr",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Paris",
    addressCountry: "FR",
  },
  sameAs: [
    "https://www.linkedin.com/in/antonin-garrone-8272bb154/",
    "https://github.com/agarrone",
    "https://x.com/antonin_garrone",
    "https://bsky.app/profile/agarrone.bsky.social",
    "https://mastodon.social/@agarrone",
  ],
};

const dataGouv = (
  <a href="https://www.data.gouv.fr" className="hover:underline">
    data.gouv.fr
  </a>
);

const intro: Record<Lang, ReactNode> = {
  fr: (
    <>
      Product manager et product designer chez {dataGouv}, curieux,
      touche-à-tout, avec un faible pour l’open data et l’open source.
    </>
  ),
  en: (
    <>
      Product manager and product designer at {dataGouv}, curious about most
      things, with a soft spot for open data and open source.
    </>
  ),
};

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <div>
        {/* Above the text, for the tongue of the frog. */}
        <Reveal order={0} className="relative z-10 flex flex-col gap-3">
          <InteractiveFrog label={ui[lang].frog} />
          <h1 className="text-base font-medium">Antonin Garrone</h1>
        </Reveal>
        <Reveal order={1} className="mt-3 text-[var(--text-muted)]">
          <p>{intro[lang]}</p>
        </Reveal>
        <Reveal order={2} className="mt-3">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {contacts.map(({ name, href }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(href.startsWith("http") && {
                    target: "_blank",
                    rel: "noreferrer",
                  })}
                  className="hover:underline"
                >
                  {name[lang]}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal order={3} className="mt-10 flex flex-col gap-8">
          <HomeSection title={currentTitle[lang]} items={current} lang={lang} />
          <HomeSection title={proudTitle[lang]} items={proud} lang={lang} />
        </Reveal>
      </div>
    </PageShell>
  );
}
