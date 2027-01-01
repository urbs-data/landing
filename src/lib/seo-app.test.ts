import { expect, it } from "vitest";
import { careersIndexPage } from "#/features/landing/lib/seo";
import { seoApp } from "./seo-app";

it("lists public pages in both languages and leaves internal ones out", async () => {
  const entries = await seoApp.entries();
  const urls = entries.map(({ loc }) => loc);

  expect(urls).toContain("https://urbsdata.com/");
  expect(urls).toContain("https://urbsdata.com/en/");
  expect(urls.join("\n")).not.toMatch(/presentations|signatures|social/);
});

it("pairs the translations of an article whose slug differs", async () => {
  const entries = await seoApp.entries();
  const article = entries.find(({ loc }) =>
    loc.endsWith("/blog/entender-antes-de-automatizar"),
  );

  expect(article?.languages).toEqual({
    es: "https://urbsdata.com/blog/entender-antes-de-automatizar",
    en: "https://urbsdata.com/en/blog/understand-before-you-automate",
    "x-default": "https://urbsdata.com/blog/entender-antes-de-automatizar",
  });
});

it("keeps the careers index out of search only while it has no open roles", async () => {
  const pages = await seoApp.pages();
  const indexes = pages.filter(({ route }) => route === "/careers");
  const roles = pages.filter(({ route }) => route === "/careers/$slug");

  for (const { head } of indexes)
    expect(head?.indexable).toBe(
      roles.some((role) => role.head?.locale === head?.locale),
    );
});

it("only pairs the careers index with languages that have open roles", () => {
  const role = {
    id: "role",
    slug: "rol",
    title: "Rol",
    description: "Descripción",
    date: "2026-01-01",
    team: "Datos",
    location: "Remoto",
    type: "Full time",
    applyUrl: "",
  };
  const languages = (localizedPaths: { es: string; en?: string }) =>
    Object.keys(
      careersIndexPage.resolve({
        data: [{ ...role, localizedPaths }],
        locale: "es",
      }).languages,
    );

  expect(languages({ es: "/careers/rol" })).toEqual([]);
  expect(languages({ es: "/careers/rol", en: "/en/careers/role" })).toEqual([
    "es",
    "en",
    "x-default",
  ]);
});
