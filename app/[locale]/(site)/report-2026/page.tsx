import { ReportLanding } from "@/components/sections/report-landing";
import { getReportMetadata, getReportPageContent } from "@/services/report";
import type { Metadata } from "next";

type ReportPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ReportPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { meta } = getReportPageContent(locale);

  return getReportMetadata({
    description: meta.description,
    locale,
    page: "landing",
    title: meta.title,
  });
}

export default async function ReportPage({ params }: ReportPageProps) {
  const { locale } = await params;

  return <ReportLanding locale={locale} />;
}
