import WritingPage from "@/components/pages/WritingPage";
import { pageMetadata } from "@/content/i18n";

export const metadata = pageMetadata("writing", "en");

export default function Page() {
  return <WritingPage lang="en" />;
}
