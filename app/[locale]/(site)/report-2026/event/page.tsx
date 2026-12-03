import { ReportEvent } from "@/components/sections/report-event";
import {
  getReportEventPageContent,
  getReportMetadata,
} from "@/services/report";
import type { Metadata } from "next";

type ReportEventPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ReportEventPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { meta } = getReportEventPageContent(locale).rsvp;

  return getReportMetadata({
    description: meta.description,
    locale,
    page: "event",
    title: meta.title,
  });
}

export default async function ReportEventPage({
  params,
}: ReportEventPageProps) {
  const { locale } = await params;

  return <ReportEvent locale={locale} variant="rsvp" />;
}
