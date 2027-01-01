import { getBlog } from "#/features/blog/lib/blog";
import { getCareers } from "#/features/careers/lib/careers";
import {
  blogArticlePage,
  blogIndexPage,
  careerPostPage,
  careersIndexPage,
  homePage,
  metisPage,
  presentationsPage,
  signaturesPage,
  site,
  socialPage,
} from "#/features/landing/lib/seo";
import { locales } from "#/i18n";
import type { Collection } from "#/lib/content/collection";

function slugEntries<T extends { slug: string; date: string }>(
  collection: Collection<T>,
) {
  return locales.flatMap((locale) =>
    collection.list(locale).map((data) => ({
      params: { slug: data.slug },
      locale,
      data,
      lastmod: data.date,
    })),
  );
}

/**
 * Answers /sitemap.xml. Server only: it reads all the content. A new route
 * that is neither here nor in `ignore` does not compile.
 */
export const seoApp = site.app(
  [
    homePage,
    metisPage,
    blogIndexPage,
    blogArticlePage.list(() => slugEntries(getBlog())),
    careersIndexPage.list(() =>
      locales.map((locale) => ({
        params: {},
        locale,
        data: getCareers().list(locale),
      })),
    ),
    careerPostPage.list(() => slugEntries(getCareers())),
    presentationsPage,
    signaturesPage,
    socialPage,
  ],
  {
    ignore: ["/{-$lang}/og-image"],
    // Share cards are drawn on request.
    images: false,
  },
);
