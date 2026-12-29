import HomePage from "@/components/pages/HomePage";
import { pageMetadata } from "@/content/i18n";

export const metadata = pageMetadata("home", "en");

export default function Page() {
  return <HomePage lang="en" />;
}
