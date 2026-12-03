import ArrowUpRightIcon from "@/components/Icons/ArrowUpRightIcon";
import CalendarBlankIcon from "@/components/Icons/CalendarBlankIcon";
import ClockIcon from "@/components/Icons/ClockIcon";
import MapPinIcon from "@/components/Icons/MapPinIcon";
import TranslateIcon from "@/components/Icons/TranslateIcon";
import { ReportContainer } from "@/components/sections/report-container";
import { ReportEventForm } from "@/components/sections/report-event-form";
import { kalam, montserrat } from "@/components/sections/report-fonts";
import { ReportFooter } from "@/components/sections/report-footer";
import { ReportHeader } from "@/components/sections/report-header";
import { ReportHero } from "@/components/sections/report-hero";
import { ReportPill } from "@/components/sections/report-pill";
import { ReportSponsors } from "@/components/sections/report-sponsors";
import { getLocalizedPhoneCountries } from "@/helpers/get-localized-phone-countries";
import { cn } from "@/libs/utils";
import {
  getReportChromeContent,
  getReportEventPageContent,
  type ReportEventVariant,
} from "@/services/report";
import type { ReactNode } from "react";

const MAPS_URL = "https://maps.app.goo.gl/XoJ5z3Ar2cy3xT7X9";

const DetailItem = ({
  children,
  icon,
  isTop = false,
}: {
  children: ReactNode;
  icon: ReactNode;
  isTop?: boolean;
}) => (
  <li
    className={cn(
      "flex gap-3.5 text-base leading-[1.4] text-white/90",
      isTop ? "items-start" : "items-center",
    )}
  >
    <span className="text-report-yellow grid size-10 flex-none place-items-center rounded-full bg-white/10">
      {icon}
    </span>
    <span>{children}</span>
  </li>
);

export const ReportEvent = ({
  locale,
  variant,
}: {
  locale: string;
  variant: ReportEventVariant;
}) => {
  const content = getReportEventPageContent(locale);
  const chrome = getReportChromeContent(locale);
  const { details } = content;
  const text = variant === "rsvp" ? content.rsvp : content.interest;
  const { all, suggested } = getLocalizedPhoneCountries(locale);

  return (
    <div
      className={cn(
        montserrat.variable,
        kalam.variable,
        "text-report-text [font-family:var(--font-montserrat)] text-base leading-[1.6] md:text-[17px]",
      )}
    >
      <ReportHeader
        content={chrome.header}
        locale={locale}
        page={variant === "rsvp" ? "event" : "eventInterest"}
      />
      <ReportHero
        className="flex items-center pt-28 pb-24 md:min-h-[calc(100svh-56px)] md:pt-[132px] md:pb-[110px]"
        hideSmallDot
      >
        <ReportContainer className="relative grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-[72px]">
          <div>
            <ReportPill tone="light">{details.pill}</ReportPill>
            <h1
              className="mt-7 text-[clamp(34px,4.6vw,58px)] leading-[1.08] font-light tracking-[-.02em] text-balance"
              id="hero-title"
            >
              <span className="font-light">{text.titleLight}</span>{" "}
              <span className="font-bold">{text.titleBold}</span>
            </h1>
            <p className="mt-7 max-w-none text-[19px] leading-[1.6] font-light text-pretty text-white/90 lg:max-w-[540px]">
              {text.lede}
            </p>
            <ul className="mt-7 grid max-w-[540px] list-none gap-3.5 md:mt-9">
              <DetailItem icon={<CalendarBlankIcon className="size-5" />}>
                {details.date}
              </DetailItem>
              <DetailItem icon={<ClockIcon className="size-5" />} isTop>
                <b className="font-semibold text-white">{details.time.title}</b>
                <span className="mt-0.5 block text-sm text-white/75">
                  {details.time.note}
                </span>
                <span className="relative mt-3 grid gap-2 before:absolute before:top-2 before:bottom-2 before:left-1 before:w-[1.5px] before:bg-white/25 before:content-['']">
                  {details.time.rows.map((row) => (
                    <span
                      className={cn(
                        "relative grid grid-cols-[62px_1fr] gap-2.5 pl-[22px] text-[14.5px] leading-[1.4] before:absolute before:top-[5px] before:left-0 before:box-border before:size-2.5 before:rounded-full before:border-[1.5px] before:content-['']",
                        row.isMain
                          ? "before:border-report-yellow before:bg-report-yellow font-semibold text-white"
                          : "before:bg-report-green text-white/80 before:border-white/60",
                      )}
                      key={row.time}
                    >
                      <b
                        className={cn(
                          "font-semibold tabular-nums",
                          row.isMain ? "text-report-yellow" : "text-white",
                        )}
                      >
                        {row.time}
                      </b>
                      <span>{row.label}</span>
                    </span>
                  ))}
                </span>
              </DetailItem>
              <DetailItem icon={<MapPinIcon className="size-5" />} isTop>
                <b className="font-semibold text-white">{details.venue}</b>
                <br />
                <span className="text-white/75">{details.address}</span>
                <br />
                <a
                  className="border-report-yellow/50 text-report-yellow hover:border-report-yellow mt-0.5 inline-flex items-center gap-1 border-b font-medium"
                  href={MAPS_URL}
                  rel="noopener"
                  target="_blank"
                >
                  {details.mapsLabel}
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </DetailItem>
              <DetailItem icon={<TranslateIcon className="size-5" />}>
                {details.language}
              </DetailItem>
            </ul>
          </div>
          <ReportEventForm
            allCountries={all}
            content={content}
            locale={locale}
            suggestedCountries={suggested}
            variant={variant}
          />
        </ReportContainer>
      </ReportHero>

      <ReportSponsors
        className="bg-white pt-16 pb-[72px] max-[560px]:pt-12 max-[560px]:pb-14"
        page="event"
        title={content.sponsors.title}
      />
      <ReportFooter content={chrome.footer} tone="dark" />
    </div>
  );
};
