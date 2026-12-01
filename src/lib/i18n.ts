export type Locale = "en" | "de" | "ar";

export const locales: Locale[] = ["en", "de", "ar"];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, { short: string; long: string }> = {
  en: { short: "EN", long: "English" },
  de: { short: "DE", long: "Deutsch" },
  ar: { short: "AR", long: "العربية" },
};

/** "/" for the default locale, "/de/" etc. otherwise. */
export const localeBase = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}/`);

/** Build a locale-aware path, e.g. localePath("de", "work/foo") → "/de/work/foo/". */
export const localePath = (locale: Locale, path = "") => {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `${localeBase(locale)}${clean}/` : localeBase(locale);
};

/** Same-page link to a homepage section that also works from sub-pages. */
export const sectionHref = (locale: Locale, id: string, onHome: boolean) =>
  onHome ? `#${id}` : `${localeBase(locale)}#${id}`;
