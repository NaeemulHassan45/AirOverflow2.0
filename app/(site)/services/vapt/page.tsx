import type { Metadata } from "next";
import { VAPT_PAGE } from "@/content/pages/vapt";
import { ServiceDetailPage } from "@/components/templates/ServiceDetailPage";

export const metadata: Metadata = {
  title: VAPT_PAGE.metadata.title,
  description: VAPT_PAGE.metadata.description,
};

export default function VaptPage() {
  return <ServiceDetailPage content={VAPT_PAGE} />;
}
