import type { AppLocale } from "#/i18n";

/** Public Metis app, where people sign up and start the trial. */
export const METIS_URL = "https://metis.urbsdata.com";

/** Mirrors `TRIAL_DAYS` in the Metis billing plans; update both together. */
export const METIS_TRIAL_DAYS = 14;

/** Product demo rendered by the Metis video project, one cut per locale. */
export function getMetisDemoVideo(locale: AppLocale) {
  return {
    src: `/assets/metis/demo-${locale}.mp4`,
    poster: `/assets/metis/demo-${locale}.webp`,
    width: 1920,
    height: 1080,
  };
}
