import { expect, it } from "vitest";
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

it("keeps the careers index in search even without open roles", async () => {
  const urls = (await seoApp.entries()).map(({ loc }) => loc);

  expect(urls).toContain("https://urbsdata.com/careers");
  expect(urls).toContain("https://urbsdata.com/en/careers");
});
