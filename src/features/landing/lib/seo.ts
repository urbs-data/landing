import type { Image, Path } from "@anyseo/core";
import { raw } from "@anyseo/core";
import { defineSite } from "@anyseo/tanstack";
import type { BlogArticleMetadata } from "#/features/blog/lib/blog";
import type { CareerPostMetadata } from "#/features/careers/lib/careers";
import {
  type AppLocale,
  baseLocale,
  type LocalizedPaths,
  locales,
  localizedUrl,
  SITE_URL,
  toAppLocale,
} from "#/i18n";
import { m } from "#/paraglide/messages";
import { deLocalizeUrl, getLocale } from "#/paraglide/runtime";
import { CONTACT_EMAIL } from "./contact-email";

export const SITE_NAME = "Urbs Data";

const ORGANIZATION = { "@id": `${SITE_URL}/#organization` } as const;
const WEBSITE = { "@id": `${SITE_URL}/#website` } as const;

const ogLocaleByLocale = {
  es: "es_AR",
  en: "en_US",
} as const satisfies Record<AppLocale, string>;

export function getSeoTitle(title: string) {
  return title.startsWith(`${SITE_NAME} |`) ? title : `${SITE_NAME} | ${title}`;
}

/**
 * Every page is defined once below: its head, its translations and its place
 * in the sitemap (`src/lib/seo-app.ts`) come from that definition.
 */
export const site = defineSite({
  url: SITE_URL,
  name: SITE_NAME,
  title: getSeoTitle,
  locales,
  defaultLocale: baseLocale,
  locale: () => toAppLocale(getLocale()),
  localize: (url, locale) => localizedUrl(locale, new URL(url).pathname),
  ogLocale: ogLocaleByLocale,
  preview: { image: "large", snippet: -1, video: -1 },
});

/** Generated 1200×630 PNG share card, optionally captioned. */
function shareCard(
  locale: AppLocale,
  alt: string,
  caption?: { title: string; description: string },
) {
  const url = new URL(localizedUrl(locale, "/og-image"));

  if (caption) {
    url.searchParams.set("title", caption.title);
    url.searchParams.set("description", caption.description);
  }

  return {
    url: url.href as `https://${string}`,
    alt,
    width: 1200,
    height: 630,
  } satisfies Image;
}

function captioned(locale: AppLocale, title: string, description: string) {
  return {
    title,
    description,
    image: shareCard(locale, title, { title, description }),
  };
}

/**
 * Translations of a page whose slug differs per locale. A locale the content
 * is not published in is `false`: advertising it would point Google at a URL
 * that does not exist.
 */
function translations(paths: LocalizedPaths) {
  const routePath = (locale: AppLocale): Path | false => {
    const path = paths[locale];
    return path
      ? (deLocalizeUrl(new URL(path, SITE_URL)).pathname as Path)
      : false;
  };

  return { es: routePath("es"), en: routePath("en") };
}

export const homePage = site.page("/", {
  meta: (_: undefined, { url, locale }) => {
    const title = m.seo_home_title({}, { locale });
    const description = m.seo_home_description({}, { locale });
    const image = shareCard(locale, m.seo_og_image_alt({}, { locale }));

    return {
      title,
      description,
      image,
      schema: [
        raw({
          "@type": "Organization",
          ...ORGANIZATION,
          name: SITE_NAME,
          url: SITE_URL,
          logo: `${SITE_URL}/web-app-manifest-512x512.png`,
          email: CONTACT_EMAIL,
          foundingLocation: { "@type": "Country", name: "Argentina" },
          areaServed: [
            { "@type": "Country", name: "Argentina" },
            {
              "@type": "Place",
              name: m.seo_json_ld_region_name({}, { locale }),
            },
          ],
          knowsAbout: [
            "Data Engineering",
            "Business Intelligence",
            "Artificial Intelligence",
            "Software Development",
            "Automation",
            "ETL",
            "BigQuery",
            "Metabase",
            "dbt",
          ],
          contactPoint: {
            "@type": "ContactPoint",
            email: CONTACT_EMAIL,
            contactType: "sales",
            availableLanguage: ["Spanish", "English"],
          },
        }),
        raw({
          "@type": "WebSite",
          ...WEBSITE,
          url: SITE_URL,
          name: SITE_NAME,
          inLanguage: locales.map((value) => ogLocaleByLocale[value]),
          publisher: ORGANIZATION,
        }),
        raw({
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: title,
          description,
          isPartOf: WEBSITE,
          about: ORGANIZATION,
          primaryImageOfPage: { "@type": "ImageObject", url: image.url },
          inLanguage: ogLocaleByLocale[locale],
        }),
        raw({
          "@type": "Service",
          "@id": `${SITE_URL}/#services`,
          name: m.seo_json_ld_service_name({}, { locale }),
          provider: ORGANIZATION,
          serviceType: [
            "Data Engineering",
            "Artificial Intelligence",
            "Software Development",
            "Automation",
            "Business Intelligence",
          ],
          areaServed: {
            "@type": "Place",
            name: m.seo_json_ld_area_served({}, { locale }),
          },
        }),
      ],
    };
  },
});

export const metisPage = site.page("/metis", {
  meta: (_: undefined, { locale }) =>
    captioned(
      locale,
      m.metis_meta_title({}, { locale }),
      m.metis_meta_description({}, { locale }),
    ),
});

export const blogIndexPage = site.page("/blog", {
  meta: (_: undefined, { locale }) =>
    captioned(
      locale,
      m.blog_title({}, { locale }),
      m.blog_description({}, { locale }),
    ),
});

export const blogArticlePage = site.page("/blog/$slug", {
  alternates: (article: BlogArticleMetadata) =>
    translations(article.localizedPaths),
  meta: (article: BlogArticleMetadata, { url, locale }) => {
    const page = captioned(locale, article.title, article.description);

    return {
      ...page,
      type: "article",
      other: {
        "article:published_time": article.date,
        "article:author": article.author,
      },
      schema: [
        raw({
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          url,
          image: page.image.url,
          datePublished: article.date,
          author: { "@type": "Person", name: article.author },
          keywords: article.tags,
          inLanguage: ogLocaleByLocale[locale],
          publisher: ORGANIZATION,
        }),
      ],
    };
  },
});

export const careersIndexPage = site.page("/careers", {
  // A locale without open roles is `noindex`, so it is not a translation.
  alternates: (posts: readonly CareerPostMetadata[]) => {
    const inLocale = (locale: AppLocale): Path | false =>
      posts.some((post) => post.localizedPaths[locale]) ? "/careers" : false;

    return { es: inLocale("es"), en: inLocale("en") };
  },
  meta: (posts: readonly CareerPostMetadata[], { locale }) => {
    const page = captioned(
      locale,
      m.careers_title({}, { locale }),
      m.careers_description({}, { locale }),
    );

    // Without open roles there is nothing to find here.
    return posts.length > 0 ? page : { ...page, index: false };
  },
});

export const careerPostPage = site.page("/careers/$slug", {
  alternates: (post: CareerPostMetadata) => translations(post.localizedPaths),
  meta: (post: CareerPostMetadata, { locale }) =>
    captioned(locale, post.title, post.description),
});

/*
 * Internal pages. They render an access gate to a crawler, which Google reads
 * as soft 404s and clusters as duplicates, so they stay out of the index.
 */

export const presentationsPage = site.page("/presentations", {
  meta: (_: undefined, { locale }) => ({
    index: false,
    title: m.presentations_title({}, { locale }),
    description: m.presentations_description({}, { locale }),
  }),
});

export const signaturesPage = site.page("/signatures", {
  meta: (_: undefined, { locale }) => ({
    index: false,
    title: m.signatures_title({}, { locale }),
    description: m.signatures_description({}, { locale }),
  }),
});

export const socialPage = site.page("/social", {
  meta: (_: undefined, { locale }) => ({
    index: false,
    title: m.social_title({}, { locale }),
    description: m.social_description({}, { locale }),
  }),
});
