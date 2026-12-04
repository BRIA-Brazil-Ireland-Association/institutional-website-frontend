import eventGalleriesEn from "@/content/en/event-galleries.json";
import galleriesPageEn from "@/content/en/galleries-page.json";
import eventGalleriesPt from "@/content/pt-BR/event-galleries.json";
import galleriesPagePt from "@/content/pt-BR/galleries-page.json";
import { getReportGalleryPageContent, getReportPath } from "@/services/report";
import { getPageMetadata, SITE_URL } from "@/services/seo";
import type { Metadata } from "next";
import type { CSSProperties } from "react";

export type GalleriesPageContent = typeof galleriesPageEn;
export type EventGalleriesContent = typeof eventGalleriesEn;
export type EventGallerySlug = keyof EventGalleriesContent["events"];
export type EventGalleryContent =
  EventGalleriesContent["events"][EventGallerySlug];
export type GalleryPageKey = "hub" | EventGallerySlug;
export type GalleryThemeKey = EventGallerySlug | "launch-2026";

type GalleryTheme = {
  accent: string;
  accentInk: string;
  bg: string;
  deep: string;
  disc: string;
  dot: string;
  glow: string;
  mid: string;
  ring: string;
};

export const GALLERY_ASSETS = "/assets/galleries";

export const eventGallerySlugs = Object.keys(
  eventGalleriesEn.events,
) as EventGallerySlug[];

const SITE_NAME = "Brazil-Ireland Association";
const ORGANIZATION = {
  "@id": `${SITE_URL}/#organization`,
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
};
const ogLocales: Record<string, string> = { en: "en_IE", "pt-BR": "pt_BR" };

const galleriesPageByLocale: Record<string, GalleriesPageContent> = {
  en: galleriesPageEn,
  "pt-BR": galleriesPagePt,
};

const eventGalleriesByLocale: Record<string, EventGalleriesContent> = {
  en: eventGalleriesEn,
  "pt-BR": eventGalleriesPt,
};

const galleryPaths: Record<GalleryPageKey, Record<string, string>> = {
  hub: { en: "/galleries", "pt-BR": "/galerias" },
  "career-readiness-2026": {
    en: "/galleries/career-readiness-2026",
    "pt-BR": "/galerias/career-readiness-2026",
  },
  "linkedin-coach-2026": {
    en: "/galleries/linkedin-coach-2026",
    "pt-BR": "/galerias/linkedin-coach-2026",
  },
};

const galleryThemes: Record<GalleryThemeKey, GalleryTheme> = {
  "launch-2026": {
    accent: "#ffbb40",
    accentInk: "#084727",
    bg: "#084727",
    deep: "#06371e",
    disc: "#3eb763",
    dot: "#70f1af",
    glow: "none",
    mid: "#009a54",
    ring: "#ffbb40",
  },
  "career-readiness-2026": {
    accent: "#65def3",
    accentInk: "#1d2b67",
    bg: "#233b7e",
    deep: "#1d2b67",
    disc: "#abe2ea",
    dot: "#2db078",
    glow: "radial-gradient(circle at 0% 100%,rgba(6,181,90,.55) 0,rgba(6,181,90,0) 42%)",
    mid: "#3d86ec",
    ring: "#3d86ec",
  },
  "linkedin-coach-2026": {
    accent: "#ade0fb",
    accentInk: "#060a48",
    bg: "#112e6a",
    deep: "#060a48",
    disc: "#c2e8fb",
    dot: "#7aaef4",
    glow: "radial-gradient(circle at 0% 100%,rgba(61,137,240,.45) 0,rgba(61,137,240,0) 42%)",
    mid: "#3779e3",
    ring: "#3d89f0",
  },
};

export const isEventGallerySlug = (slug: string): slug is EventGallerySlug =>
  eventGallerySlugs.includes(slug as EventGallerySlug);

export const getGalleriesPageContent = (locale: string) =>
  galleriesPageByLocale[locale] ?? galleriesPageEn;

export const getEventGalleriesContent = (locale: string) =>
  eventGalleriesByLocale[locale] ?? eventGalleriesEn;

export const getGalleryPath = (page: GalleryPageKey, locale: string) =>
  galleryPaths[page][locale] ?? galleryPaths[page].en;

export const getGalleryPaths = (page: GalleryPageKey) => galleryPaths[page];

export const getGalleryCardPath = (slug: string, locale: string) =>
  isEventGallerySlug(slug)
    ? getGalleryPath(slug, locale)
    : getReportPath("gallery", locale);

export const getGalleryPhotoCount = (slug: string, locale: string) =>
  isEventGallerySlug(slug)
    ? getEventGalleriesContent(locale).events[slug].photos.length
    : getReportGalleryPageContent(locale).photos.length;

export const getGalleryThemeStyle = (key: string): CSSProperties => {
  const theme =
    galleryThemes[key as GalleryThemeKey] ?? galleryThemes["launch-2026"];

  return {
    "--gallery-accent": theme.accent,
    "--gallery-bg": theme.bg,
    "--gallery-deep": theme.deep,
    "--gallery-disc": theme.disc,
    "--gallery-dot": theme.dot,
    "--gallery-glow": theme.glow,
    "--gallery-ink": theme.accentInk,
    "--gallery-mid": theme.mid,
    "--gallery-ring": theme.ring,
  } as CSSProperties;
};

export const withGallerySocial = (
  metadata: Metadata,
  {
    image,
    imageAlt,
    locale,
  }: { image: string; imageAlt: string; locale: string },
): Metadata => ({
  ...metadata,
  openGraph: {
    ...metadata.openGraph,
    alternateLocale: Object.entries(ogLocales)
      .filter(([language]) => language !== locale)
      .map(([, ogLocale]) => ogLocale),
    images: [{ alt: imageAlt, height: 630, url: image, width: 1200 }],
    locale: ogLocales[locale] ?? ogLocales.en,
    siteName: SITE_NAME,
  },
  twitter: {
    ...metadata.twitter,
    card: "summary_large_image",
    images: [{ alt: imageAlt, url: image }],
  },
});

export const getGalleryMetadata = ({
  description,
  image,
  imageAlt,
  locale,
  page,
  title,
}: {
  description: string;
  image: string;
  imageAlt: string;
  locale: string;
  page: GalleryPageKey;
  title: string;
}): Metadata => {
  const metadata = getPageMetadata({
    description,
    image,
    locale,
    path: getGalleryPath(page, locale),
    title,
  });
  const languages = Object.fromEntries(
    Object.keys(galleryPaths[page]).map((language) => [
      language,
      `/${language}${getGalleryPath(page, language)}`,
    ]),
  );

  languages["x-default"] = languages.en;

  return withGallerySocial(
    {
      ...metadata,
      title: { absolute: title },
      alternates: { canonical: metadata.alternates?.canonical, languages },
    },
    { image, imageAlt, locale },
  );
};

const getBreadcrumbJsonLd = (
  locale: string,
  items: { name: string; path: string }[],
) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    item: `${SITE_URL}/${locale}${item.path}`,
    name: item.name,
    position: index + 1,
  })),
});

const getGalleryTrail = (locale: string) => {
  const { breadcrumbs } = getEventGalleriesContent(locale);

  return [
    { name: breadcrumbs.home, path: "" },
    { name: breadcrumbs.events, path: "/events" },
    { name: breadcrumbs.galleries, path: getGalleryPath("hub", locale) },
  ];
};

export const getGalleryJsonLd = ({
  description,
  event,
  image,
  locale,
  name,
  numberOfItems,
  path,
  trailName,
}: {
  description: string;
  event: {
    endDate?: string | null;
    name: string;
    places: { locality: string; name: string }[];
    startDate: string;
  };
  image: string;
  locale: string;
  name: string;
  numberOfItems: number;
  path: string;
  trailName: string;
}) => {
  const url = `${SITE_URL}/${locale}${path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": url,
        "@type": "ImageGallery",
        about: { "@id": `${url}#event` },
        description,
        image: `${SITE_URL}${image}`,
        inLanguage: locale,
        name,
        numberOfItems,
        publisher: ORGANIZATION,
        url,
      },
      {
        "@id": `${url}#event`,
        "@type": "Event",
        description,
        ...(event.endDate ? { endDate: event.endDate } : {}),
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: event.places.map((place) => ({
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressCountry: "IE",
            addressLocality: place.locality,
          },
          name: place.name,
        })),
        name: event.name,
        organizer: ORGANIZATION,
        startDate: event.startDate,
      },
      getBreadcrumbJsonLd(locale, [
        ...getGalleryTrail(locale),
        { name: trailName, path },
      ]),
    ],
  };
};

export const getGalleriesHubJsonLd = (locale: string) => {
  const content = getGalleriesPageContent(locale);
  const url = `${SITE_URL}/${locale}${getGalleryPath("hub", locale)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": url,
        "@type": "CollectionPage",
        description: content.description,
        inLanguage: locale,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: content.cards.map((card, index) => ({
            "@type": "ListItem",
            name: card.title,
            position: index + 1,
            url: `${SITE_URL}/${locale}${getGalleryCardPath(card.slug, locale)}`,
          })),
        },
        name: content.name,
        publisher: ORGANIZATION,
        url,
      },
      getBreadcrumbJsonLd(locale, getGalleryTrail(locale)),
    ],
  };
};

export const serializeJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
