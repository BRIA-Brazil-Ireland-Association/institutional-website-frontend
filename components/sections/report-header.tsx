"use client";

import { ReportContainer } from "@/components/sections/report-container";
import { Link } from "@/i18n/navigation";
import { cn } from "@/libs/utils";
import {
  getReportPath,
  type ReportChromeContent,
  type ReportPageKey,
} from "@/services/report";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Fragment, Suspense } from "react";

const languages = [
  { code: "EN", locale: "en", title: "English" },
  { code: "PT", locale: "pt-BR", title: "Português" },
];

const ReportLanguageSwitch = ({
  label,
  locale,
  page,
  paths,
  search,
}: {
  label: string;
  locale: string;
  page?: ReportPageKey;
  paths?: Record<string, string>;
  search: string;
}) => (
  <div
    aria-label={label}
    className="flex items-center text-[13px] leading-none font-semibold tracking-[.12em] text-white/70"
    role="group"
  >
    {languages.map((language, index) => (
      <Fragment key={language.locale}>
        {index > 0 && (
          <span aria-hidden="true" className="text-white/35">
            |
          </span>
        )}
        {language.locale === locale ? (
          <span
            aria-current="page"
            className="decoration-report-yellow inline-flex min-h-11 items-center px-2 text-white underline decoration-2 underline-offset-[7px]"
            lang={language.locale}
            title={language.title}
          >
            {language.code}
          </span>
        ) : (
          <Link
            aria-label={language.title}
            className="inline-flex min-h-11 items-center px-2 text-white/70 transition-colors hover:text-white"
            href={`${paths?.[language.locale] ?? (page ? getReportPath(page, language.locale) : "/")}${search}`}
            hrefLang={language.locale}
            lang={language.locale}
            locale={language.locale}
            title={language.title}
          >
            {language.code}
          </Link>
        )}
      </Fragment>
    ))}
  </div>
);

const ReportLanguageSwitchWithSearch = (
  props: Omit<Parameters<typeof ReportLanguageSwitch>[0], "search">,
) => {
  const query = useSearchParams().toString();

  return <ReportLanguageSwitch {...props} search={query ? `?${query}` : ""} />;
};

export const ReportHeader = ({
  className,
  content,
  locale,
  page,
  paths,
}: {
  className?: string;
  content: ReportChromeContent["header"];
  locale: string;
  page?: ReportPageKey;
  paths?: Record<string, string>;
}) => (
  <header className={cn("absolute inset-x-0 top-0 z-5", className)}>
    <ReportContainer className="flex h-[76px] items-center justify-between gap-4">
      <Link
        aria-label={content.logoAlt}
        className="flex shrink-0 items-center"
        href="/"
      >
        <Image
          alt={content.logoAlt}
          className="h-9 w-auto md:h-11"
          height={44}
          priority
          src="/assets/report-2026/BRIA-LOGO-white.svg"
          width={116}
        />
      </Link>
      <Suspense
        fallback={
          <ReportLanguageSwitch
            label={content.languageLabel}
            locale={locale}
            page={page}
            paths={paths}
            search=""
          />
        }
      >
        <ReportLanguageSwitchWithSearch
          label={content.languageLabel}
          locale={locale}
          page={page}
          paths={paths}
        />
      </Suspense>
    </ReportContainer>
  </header>
);
