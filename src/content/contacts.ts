import type { Localized } from "./i18n";

const same = (text: string): Localized => ({ fr: text, en: text });

export const contacts: { name: Localized; href: string }[] = [
  {
    name: { fr: "E-mail", en: "Email" },
    href: "mailto:antoningarrone@gmail.com",
  },
  {
    name: same("LinkedIn"),
    href: "https://www.linkedin.com/in/antonin-garrone-8272bb154/",
  },
  { name: same("GitHub"), href: "https://github.com/agarrone" },
  { name: same("X"), href: "https://x.com/antonin_garrone" },
  {
    name: same("Bluesky"),
    href: "https://bsky.app/profile/agarrone.bsky.social",
  },
  { name: same("Mastodon"), href: "https://mastodon.social/@agarrone" },
];
