import { createFileRoute } from "@tanstack/react-router";
import { metisPage } from "#/features/landing/lib/seo";
import { MetisPage } from "../components/metis-page";

export const Route = createFileRoute("/metis")({
  head: () => metisPage.head({ params: {} }),
  component: MetisPage,
});
