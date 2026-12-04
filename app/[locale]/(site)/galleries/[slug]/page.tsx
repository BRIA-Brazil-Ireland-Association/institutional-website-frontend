import { EventGallery } from "@/components/sections/event-gallery";
import { routing } from "@/i18n/routing";
import {
  GALLERY_ASSETS,
  eventGallerySlugs,
  getEventGalleriesContent,
  getGalleryJsonLd,
  getGalleryMetadata,
  getGalleryPath,
  isEventGallerySlug,
  serializeJsonLd,
} from "@/services/galleries";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type EventGalleryPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    eventGallerySlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: EventGalleryPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isEventGallerySlug(slug)) {
    return {};
  }

  const gallery = getEventGalleriesContent(locale).events[slug];

  return getGalleryMetadata({
    description: gallery.description,
    image: `${GALLERY_ASSETS}/${slug}/og.jpg`,
    imageAlt: gallery.cover.alt,
    locale,
    page: slug,
    title: gallery.title,
  });
}

export default async function EventGalleryPage({
  params,
}: EventGalleryPageProps) {
  const { locale, slug } = await params;

  if (!isEventGallerySlug(slug)) {
    notFound();
  }

  const gallery = getEventGalleriesContent(locale).events[slug];
  const jsonLd = getGalleryJsonLd({
    description: gallery.description,
    event: gallery.event,
    image: `${GALLERY_ASSETS}/${slug}/og.jpg`,
    locale,
    name: gallery.title.split(" | ")[0],
    numberOfItems: gallery.photos.length,
    path: getGalleryPath(slug, locale),
    trailName: gallery.breadcrumb,
  });

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        type="application/ld+json"
      />
      <EventGallery locale={locale} slug={slug} />
    </>
  );
}
