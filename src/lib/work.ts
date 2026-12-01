import { getCollection, type CollectionEntry } from "astro:content";
import { localePath, type Locale } from "./i18n";

export type CaseStudy = CollectionEntry<"work"> & { slug: string; locale: Locale };

const split = (id: string) => {
  const [locale, ...rest] = id.split("/");
  return { locale: locale as Locale, slug: rest.join("/") };
};

/** All case studies for a locale, sorted by `order`. */
export const getCaseStudies = async (locale: Locale): Promise<CaseStudy[]> => {
  const entries = await getCollection("work", (entry) => split(entry.id).locale === locale);
  return entries
    .map((entry) => ({ ...entry, ...split(entry.id) }))
    .sort((a, b) => a.data.order - b.data.order);
};

/** Locales in which a given case study exists — used for hreflang + the language switcher. */
export const getCaseStudyLocales = async (slug: string): Promise<Locale[]> => {
  const entries = await getCollection("work");
  return entries.map((e) => split(e.id)).filter((e) => e.slug === slug).map((e) => e.locale);
};

export const caseStudyPath = (locale: Locale, slug: string) => localePath(locale, `work/${slug}`);

/** getStaticPaths helper for src/pages/[locale]/work/[slug].astro */
export const getCaseStudyPaths = async (locale: Locale) =>
  (await getCaseStudies(locale)).map((entry) => ({ params: { slug: entry.slug }, props: { entry } }));
