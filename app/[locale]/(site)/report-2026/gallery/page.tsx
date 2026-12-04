import { ReportGallery } from "@/components/sections/report-gallery";
import {
  getGalleryJsonLd,
  serializeJsonLd,
  withGallerySocial,
} from "@/services/galleries";
import {
  getReportGalleryPageContent,
  getReportMetadata,
  getReportPath,
} from "@/services/report";
import type { Metadata } from "next";

type ReportGalleryPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ReportGalleryPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { description, hero, title } = getReportGalleryPageContent(locale);
  const image = "/assets/report-2026/gallery/img/og.jpg";

  return withGallerySocial(
    getReportMetadata({
      description,
      image,
      locale,
      page: "gallery",
      title,
    }),
    { image, imageAlt: hero.coverAlt, locale },
  );
}

export default async function ReportGalleryPage({
  params,
}: ReportGalleryPageProps) {
  const { locale } = await params;
  const content = getReportGalleryPageContent(locale);
  const jsonLd = getGalleryJsonLd({
    description: content.description,
    event: content.event,
    image: "/assets/report-2026/gallery/img/og.jpg",
    locale,
    name: content.title.split(" | ")[0],
    numberOfItems: content.photos.length,
    path: getReportPath("gallery", locale),
    trailName: content.breadcrumb,
  });

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        type="application/ld+json"
      />
      <ReportGallery locale={locale} />
    </>
  );
}
