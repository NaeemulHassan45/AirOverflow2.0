import type { Metadata } from "next";
import { DFIR_PAGE } from "@/content/pages/dfir";
import { ServiceDetailPage } from "@/components/templates/ServiceDetailPage";

export const metadata: Metadata = {
  title: DFIR_PAGE.metadata.title,
  description: DFIR_PAGE.metadata.description,
};

export default function DfirPage() {
  return <ServiceDetailPage content={DFIR_PAGE} />;
}
