import WorkPage from "@/components/pages/WorkPage";
import { pageMetadata } from "@/content/i18n";

export const metadata = pageMetadata("work", "en");

export default function Page() {
  return <WorkPage lang="en" />;
}
