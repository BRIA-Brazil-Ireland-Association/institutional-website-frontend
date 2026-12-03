"use client";

import { ReportContainer } from "@/components/sections/report-container";
import { ReportPill } from "@/components/sections/report-pill";
import { cn } from "@/libs/utils";
import {
  useEventSponsors,
  type EventSponsor,
  type EventSponsorsPage,
} from "@/services/api/report";
import Image from "next/image";
import type { CSSProperties } from "react";

const STATIC_MAX = 6;
const SAFE_URL = /^https?:\/\//i;
const SAFE_LOGO =
  /^(data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,|https:\/\/|\.\.?\/)/i;

const processSponsors = (sponsors: EventSponsor[] | undefined) =>
  (sponsors ?? []).filter(
    (sponsor) =>
      sponsor &&
      sponsor.name &&
      SAFE_LOGO.test(sponsor.logo || "") &&
      (!sponsor.url || SAFE_URL.test(sponsor.url)),
  );

const logoClassName =
  "flex aspect-video items-center justify-center rounded-[14px] border-[1.5px] border-report-rule bg-white px-7 py-3.5 max-[560px]:px-[18px] max-[560px]:py-3";

const SponsorLogo = ({
  isCopy,
  sponsor,
}: {
  isCopy: boolean;
  sponsor: EventSponsor;
}) => {
  const image = (
    <Image
      alt={isCopy ? "" : sponsor.name}
      className="h-auto max-h-full w-auto max-w-full object-contain"
      height={0}
      sizes="190px"
      src={sponsor.logo}
      unoptimized
      width={0}
    />
  );

  if (sponsor.url) {
    return (
      <a
        aria-label={isCopy ? undefined : sponsor.name}
        className={logoClassName}
        href={sponsor.url}
        rel="noopener"
        tabIndex={isCopy ? -1 : undefined}
        target="_blank"
      >
        {image}
      </a>
    );
  }

  return <span className={logoClassName}>{image}</span>;
};

const SponsorList = ({
  isCopy = false,
  isMarquee = false,
  sponsors,
}: {
  isCopy?: boolean;
  isMarquee?: boolean;
  sponsors: EventSponsor[];
}) => {
  const isFew = !isMarquee && sponsors.length <= 3;

  return (
    <ul
      aria-hidden={isCopy || undefined}
      className={cn(
        "flex list-none flex-wrap justify-center gap-(--gap) [--gap:20px] max-[560px]:[--gap:12px]",
        isMarquee &&
          "flex-nowrap justify-start pr-(--gap) motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0",
        isCopy && "motion-reduce:hidden",
      )}
    >
      {sponsors.map((sponsor, index) => (
        <li
          className={cn(
            "flex-none",
            isMarquee
              ? "basis-[190px] motion-reduce:basis-[calc((100%-5*var(--gap))/6)] max-[560px]:basis-[150px]"
              : cn(
                  isFew
                    ? "basis-[calc((100%-3*var(--gap))/4)]"
                    : "basis-[calc((100%-5*var(--gap))/6)]",
                  "max-[960px]:basis-[calc((100%-2*var(--gap))/3)] max-[560px]:basis-[calc((100%-var(--gap))/2)]",
                ),
          )}
          key={`${sponsor.name}-${index}`}
        >
          <SponsorLogo isCopy={isCopy} sponsor={sponsor} />
        </li>
      ))}
    </ul>
  );
};

const SponsorsSkeleton = () => (
  <ul
    aria-hidden="true"
    className="flex list-none flex-wrap justify-center gap-(--gap) [--gap:20px] max-[560px]:[--gap:12px]"
  >
    {[0, 1, 2].map((item) => (
      <li
        className="flex-none basis-[calc((100%-3*var(--gap))/4)] max-[960px]:basis-[calc((100%-2*var(--gap))/3)] max-[560px]:basis-[calc((100%-var(--gap))/2)] max-[560px]:last:hidden"
        key={item}
      >
        <span className="bg-report-page border-report-rule block aspect-video animate-pulse rounded-[14px] border-[1.5px]" />
      </li>
    ))}
  </ul>
);

export const ReportSponsors = ({
  className,
  page,
  title,
}: {
  className?: string;
  page: EventSponsorsPage;
  title: string;
}) => {
  const { data, isPending } = useEventSponsors(page);
  const sponsors = processSponsors(data);

  if (!isPending && !sponsors.length) {
    return null;
  }

  return (
    <section
      aria-busy={isPending || undefined}
      aria-labelledby="sponsors-title"
      className={cn("text-center", className)}
    >
      <ReportContainer>
        <ReportPill as="h2" id="sponsors-title" tone="green">
          {title}
        </ReportPill>
        <div className="mt-8">
          {isPending ? (
            <SponsorsSkeleton />
          ) : sponsors.length <= STATIC_MAX ? (
            <SponsorList sponsors={sponsors} />
          ) : (
            <div className="group overflow-hidden mask-[linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:mask-none">
              <div
                className="flex w-max animate-[report-sponsors-scroll_var(--sp-dur)_linear_infinite] group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none"
                style={
                  {
                    "--sp-dur": `${sponsors.length * 4}s`,
                  } as CSSProperties
                }
              >
                <SponsorList isMarquee sponsors={sponsors} />
                <SponsorList isCopy isMarquee sponsors={sponsors} />
              </div>
            </div>
          )}
        </div>
      </ReportContainer>
    </section>
  );
};
