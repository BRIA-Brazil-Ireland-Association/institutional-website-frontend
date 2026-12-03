import { ReportEvent } from "@/components/sections/report-event";
import {
  getReportEventPageContent,
  getReportMetadata,
} from "@/services/report";
import type { Metadata } from "next";

type ReportEventInterestPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ReportEventInterestPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { meta } = getReportEventPageContent(locale).interest;

  return getReportMetadata({
    description: meta.description,
    locale,
    page: "eventInterest",
    title: meta.title,
  });
}

export default async function ReportEventInterestPage({
  params,
}: ReportEventInterestPageProps) {
  const { locale } = await params;

  return <ReportEvent locale={locale} variant="interest" />;
}
