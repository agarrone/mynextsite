import SpeakingPage from "@/components/pages/SpeakingPage";
import { pageMetadata } from "@/content/i18n";

export const metadata = pageMetadata("speaking", "fr");

export default function Page() {
  return <SpeakingPage lang="fr" />;
}
