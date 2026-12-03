import { ReportGallery } from "@/components/sections/report-gallery";
import {
  getReportGalleryPageContent,
  getReportMetadata,
} from "@/services/report";
import type { Metadata } from "next";

type ReportGalleryPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ReportGalleryPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { description, title } = getReportGalleryPageContent(locale);

  return getReportMetadata({
    description,
    image: "/assets/report-2026/gallery/img/cover-DSC04189-2.jpg",
    locale,
    page: "gallery",
    title,
  });
}

export default async function ReportGalleryPage({
  params,
}: ReportGalleryPageProps) {
  const { locale } = await params;

  return <ReportGallery locale={locale} />;
}
