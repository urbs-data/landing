import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/features/landing/lib/seo";
import { toAppLocale } from "#/i18n";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";
import { MetisPage } from "../components/metis-page";

export const Route = createFileRoute("/metis")({
  head: () => ({
    meta: pageHead({
      locale: toAppLocale(getLocale()),
      path: "/metis",
      title: m.metis_meta_title(),
      description: m.metis_meta_description(),
    }).meta,
  }),
  component: MetisPage,
});
