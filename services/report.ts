import reportChromeEn from "@/content/en/report-chrome.json";
import reportEventPageEn from "@/content/en/report-event-page.json";
import reportPageEn from "@/content/en/report-page.json";
import reportChromePt from "@/content/pt-BR/report-chrome.json";
import reportEventPagePt from "@/content/pt-BR/report-event-page.json";
import reportPagePt from "@/content/pt-BR/report-page.json";
import { getPageMetadata } from "@/services/seo";
import type { Metadata } from "next";

export type ReportChromeContent = typeof reportChromeEn;
export type ReportPageContent = typeof reportPageEn;
export type ReportEventPageContent = typeof reportEventPageEn;
export type ReportEventVariant = "interest" | "rsvp";
export type ReportPageKey = "event" | "eventInterest" | "landing";

const reportChromeByLocale: Record<string, ReportChromeContent> = {
  en: reportChromeEn,
  "pt-BR": reportChromePt,
};

const reportPageByLocale: Record<string, ReportPageContent> = {
  en: reportPageEn,
  "pt-BR": reportPagePt,
};

const reportEventPageByLocale: Record<string, ReportEventPageContent> = {
  en: reportEventPageEn,
  "pt-BR": reportEventPagePt,
};

const reportPaths: Record<ReportPageKey, Record<string, string>> = {
  event: { en: "/report-2026/event", "pt-BR": "/relatorio-2026/evento" },
  eventInterest: {
    en: "/report-2026/event-interest",
    "pt-BR": "/relatorio-2026/evento-interesse",
  },
  landing: { en: "/report-2026", "pt-BR": "/relatorio-2026" },
};

export const getReportChromeContent = (locale: string) =>
  reportChromeByLocale[locale] ?? reportChromeEn;

export const getReportPageContent = (locale: string) =>
  reportPageByLocale[locale] ?? reportPageEn;

export const getReportEventPageContent = (locale: string) =>
  reportEventPageByLocale[locale] ?? reportEventPageEn;

export const getReportPath = (page: ReportPageKey, locale: string) =>
  reportPaths[page][locale] ?? reportPaths[page].en;

export const getReportMetadata = ({
  description,
  locale,
  page,
  title,
}: {
  description: string;
  locale: string;
  page: ReportPageKey;
  title: string;
}): Metadata => {
  const metadata = getPageMetadata({
    description,
    locale,
    path: getReportPath(page, locale),
    title,
  });
  const languages = Object.fromEntries(
    Object.keys(reportPaths[page]).map((language) => [
      language,
      `/${language}${getReportPath(page, language)}`,
    ]),
  );

  languages["x-default"] = languages.en;

  return {
    ...metadata,
    title: { absolute: title },
    alternates: { canonical: metadata.alternates?.canonical, languages },
  };
};
