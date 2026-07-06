import type { Metadata } from "next";
import { RED_TEAMING_PAGE } from "@/content/pages/red-teaming";
import { ServiceDetailPage } from "@/components/templates/ServiceDetailPage";

export const metadata: Metadata = {
  title: RED_TEAMING_PAGE.metadata.title,
  description: RED_TEAMING_PAGE.metadata.description,
};

export default function RedTeamingPage() {
  return <ServiceDetailPage content={RED_TEAMING_PAGE} />;
}
