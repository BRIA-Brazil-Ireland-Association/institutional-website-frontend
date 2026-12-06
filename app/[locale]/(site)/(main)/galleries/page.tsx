import { GalleriesHub } from "@/components/sections/galleries-hub";
import {
  GALLERY_ASSETS,
  getGalleriesHubJsonLd,
  getGalleriesPageContent,
  getGalleryMetadata,
  serializeJsonLd,
} from "@/services/galleries";
import type { Metadata } from "next";

type GalleriesPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: GalleriesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = getGalleriesPageContent(locale);

  return getGalleryMetadata({
    description: content.description,
    image: `${GALLERY_ASSETS}/hub/og.jpg`,
    imageAlt: content.ogImageAlt,
    locale,
    page: "hub",
    title: content.title,
  });
}

export default async function GalleriesPage({ params }: GalleriesPageProps) {
  const { locale } = await params;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getGalleriesHubJsonLd(locale)),
        }}
        type="application/ld+json"
      />
      <GalleriesHub locale={locale} />
    </>
  );
}
