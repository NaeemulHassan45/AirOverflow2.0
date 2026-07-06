import type { Metadata } from "next";
import { VORTEX_PAGE } from "@/content/pages/vortex";
import { VortexProductPage } from "@/components/templates/VortexProductPage";

export const metadata: Metadata = {
  title: VORTEX_PAGE.metadata.title,
  description: VORTEX_PAGE.metadata.description,
};

export default function VortexPage() {
  return <VortexProductPage />;
}
