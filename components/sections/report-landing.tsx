import BriefcaseIcon from "@/components/Icons/BriefcaseIcon";
import HandshakeIcon from "@/components/Icons/HandshakeIcon";
import SignpostIcon from "@/components/Icons/SignpostIcon";
import { ReportClosingAction } from "@/components/sections/report-closing-action";
import { ReportContainer } from "@/components/sections/report-container";
import { kalam, montserrat } from "@/components/sections/report-fonts";
import { ReportFooter } from "@/components/sections/report-footer";
import { ReportHeader } from "@/components/sections/report-header";
import { ReportHero } from "@/components/sections/report-hero";
import { ReportLeadForm } from "@/components/sections/report-lead-form";
import { ReportPill } from "@/components/sections/report-pill";
import { ReportSponsors } from "@/components/sections/report-sponsors";
import { DefaultCard } from "@/components/ui/default-card";
import { renderEmphasizedText } from "@/helpers/render-emphasized-text";
import { cn } from "@/libs/utils";
import {
  getReportChromeContent,
  getReportPageContent,
} from "@/services/report";
import Image from "next/image";

const PHOTO_URL =
  "https://unsplash.com/photos/samuel-beckett-bridge-and-dublin-cityscape-reflected-in-the-liffey-bjROiiuUXwA?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText";
const PHOTOGRAPHER_URL =
  "https://unsplash.com/@alamanga?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText";

const stepStyles = [
  { Icon: BriefcaseIcon, className: "bg-report-navy" },
  {
    Icon: SignpostIcon,
    className:
      "bg-report-green shadow-[0_0_0_7px_var(--color-report-yellow)] lg:shadow-[0_0_0_9px_var(--color-report-yellow)]",
  },
  { Icon: HandshakeIcon, className: "bg-report-green-bright" },
];

const sectionTitleClassName =
  "mt-5 text-[clamp(28px,3.4vw,42px)] leading-[1.15] tracking-[-.02em] text-report-ink text-balance";

export const ReportLanding = ({ locale }: { locale: string }) => {
  const content = getReportPageContent(locale);
  const chrome = getReportChromeContent(locale);
  const { closing, hero, journey, source } = content;

  return (
    <div
      className={cn(
        montserrat.variable,
        kalam.variable,
        "text-report-text [font-family:var(--font-montserrat)] text-base leading-[1.6] md:text-[17px]",
      )}
    >
      <ReportHeader content={chrome.header} locale={locale} page="landing" />
      <ReportHero className="pt-[118px] pb-24 md:pt-[150px] md:pb-[120px]">
        <ReportContainer className="relative grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-[72px]">
          <div>
            <ReportPill tone="light">{content.pill}</ReportPill>
            <h1
              className="mt-7 text-[clamp(34px,4.6vw,58px)] leading-[1.08] font-light tracking-[-.02em] text-balance"
              id="hero-title"
            >
              <span className="font-light">{hero.titleLight}</span>{" "}
              <span className="font-bold">{hero.titleBold}</span>
            </h1>
            <p className="mt-7 max-w-none text-[19px] leading-[1.6] font-light text-pretty text-white/90 lg:max-w-[540px]">
              <em>{hero.ledeTitle}</em>
              {hero.ledeRest}
            </p>
          </div>
          <ReportLeadForm content={content.form} locale={locale} />
        </ReportContainer>
      </ReportHero>

      <section
        aria-labelledby="data-title"
        className="bg-white pt-20 pb-[110px] md:pt-[120px]"
        id="data"
      >
        <ReportContainer className="grid items-center gap-[72px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <figure className="after:border-report-yellow relative aspect-square w-full max-w-[360px] justify-self-center after:absolute after:right-[-4%] after:bottom-[-2%] after:aspect-square after:w-[34%] after:rounded-full after:border-[22px] after:content-[''] lg:max-w-[460px]">
            <Image
              alt={source.imageAlt}
              className="rounded-full object-cover object-[60%_50%]"
              fill
              sizes="(max-width: 1024px) 360px, 460px"
              src="/assets/report-2026/dublin-bridge.jpg"
            />
            <figcaption className="text-report-muted absolute bottom-[-34px] left-0 text-[11px]">
              {source.photoBy}
              <a
                className="underline"
                href={PHOTOGRAPHER_URL}
                rel="noopener"
                target="_blank"
              >
                {source.photoAuthor}
              </a>
              {source.photoOn}
              <a
                className="underline"
                href={PHOTO_URL}
                rel="noopener"
                target="_blank"
              >
                {source.photoSite}
              </a>
            </figcaption>
          </figure>
          <div>
            <ReportPill tone="green">{source.pill}</ReportPill>
            <h2 className={sectionTitleClassName} id="data-title">
              <span className="font-light">{source.titleLight}</span>{" "}
              <span className="font-bold">{source.titleBold}</span>
            </h2>
            <p className="mt-5 text-lg leading-[1.6] text-pretty">
              {source.text}
            </p>
            <p className="text-report-muted mt-3.5 text-sm leading-[1.6] text-pretty">
              {source.note}
            </p>
            <div className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {source.stats.map((stat) => (
                <DefaultCard
                  className="border-report-rule! rounded-[20px]! border-[1.5px]! p-[18px]! shadow-none!"
                  key={stat.label}
                >
                  <b className="text-report-green block text-[28px] leading-[1.1] font-bold tracking-[-.02em] md:text-[32px]">
                    {stat.value}
                  </b>
                  <span className="text-report-muted mt-1.5 block text-[13px] leading-[1.4]">
                    {stat.label}
                  </span>
                </DefaultCard>
              ))}
            </div>
          </div>
        </ReportContainer>
      </section>

      <section
        aria-labelledby="journey-title"
        className="bg-report-page relative overflow-hidden pt-[110px] pb-10"
        id="inside"
      >
        <ReportContainer>
          <div className="mx-auto max-w-[760px] text-center">
            <ReportPill tone="green">{journey.pill}</ReportPill>
            <h2
              className="text-report-ink mt-5 text-[clamp(28px,3.6vw,44px)] leading-[1.15] tracking-[-.02em] text-balance"
              id="journey-title"
            >
              <span className="font-light">{journey.titleLight}</span>{" "}
              <span className="font-bold">{journey.titleBold}</span>
            </h2>
            <p className="text-report-muted mt-4 text-lg leading-[1.6]">
              {journey.subtitle}
            </p>
          </div>

          <ol className="mx-auto mt-16 grid max-w-[560px] list-none grid-cols-1 gap-8 lg:max-w-[1040px] lg:grid-cols-3 lg:gap-12">
            {journey.steps.map((step, index) => {
              const { Icon, className } = stepStyles[index];

              return (
                <li
                  className="flex gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                  key={step.title}
                >
                  <div
                    className={cn(
                      "grid aspect-square w-[72px] flex-none place-items-center rounded-full text-white lg:w-24",
                      className,
                    )}
                  >
                    <Icon className="size-[30px] lg:size-10" />
                  </div>
                  <div className="mt-1 flex flex-col items-start lg:mt-7 lg:items-center">
                    <h3 className="text-report-ink text-[22px] leading-[1.2] font-bold tracking-[-.01em]">
                      {step.title}
                    </h3>
                    <span className="text-report-text mt-2.5 max-w-none text-base leading-[1.55] text-pretty lg:max-w-[300px]">
                      {step.description}
                    </span>
                    <span className="text-report-teal mt-3.5 text-[11px] font-semibold tracking-[.16em] uppercase">
                      {step.chapters}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>

          <div
            aria-hidden="true"
            className="pointer-events-none mt-10 flex items-start justify-center gap-2.5 lg:mt-16"
          >
            <p className="-rotate-5 [font-family:var(--font-kalam),cursive] text-[26px] leading-[1.15] font-bold whitespace-pre-line text-[#e8a52a]">
              {journey.note}
            </p>
            <Image
              alt=""
              className="mt-[30px] h-[72px] w-auto -rotate-24 lg:h-[92px]"
              height={92}
              src="/assets/report-2026/arrow.svg"
              width={38}
            />
          </div>
        </ReportContainer>
      </section>

      <section
        aria-labelledby="closing-title"
        className="bg-report-page pt-6 pb-[72px]"
      >
        <ReportContainer>
          <DefaultCard className="bg-report-navy! relative overflow-hidden rounded-3xl! border-0! px-[22px]! pt-[72px]! pb-24! text-center text-white shadow-none! md:rounded-[32px]! md:px-10! md:py-[88px]!">
            <span
              aria-hidden="true"
              className="bg-report-green-bright absolute -bottom-[110px] -left-20 size-40 rounded-full opacity-90 md:-bottom-[140px] md:-left-[120px] md:size-[260px]"
            />
            <span
              aria-hidden="true"
              className="border-report-yellow absolute -top-[60px] -right-[60px] size-[130px] rounded-full border-[20px] md:-top-20 md:-right-[70px] md:size-[200px] md:border-[28px]"
            />
            <ReportPill className="relative" tone="light">
              {content.pill}
            </ReportPill>
            <h2
              className="relative mx-auto mt-6 max-w-[760px] text-[clamp(30px,4vw,48px)] leading-[1.12] font-light tracking-[-.02em] text-balance"
              id="closing-title"
            >
              {closing.titleLight}
              <span className="block font-bold">
                {renderEmphasizedText(closing.titleBold, "whitespace-nowrap")}
              </span>
            </h2>
            <ReportClosingAction cta={closing.cta} text={closing.text} />
          </DefaultCard>
        </ReportContainer>
      </section>

      <ReportSponsors
        className="bg-report-page pt-6 pb-16 max-[560px]:pt-4 max-[560px]:pb-12"
        page="report"
        title={content.sponsors.title}
      />
      <ReportFooter content={chrome.footer} tone="light" />
    </div>
  );
};
