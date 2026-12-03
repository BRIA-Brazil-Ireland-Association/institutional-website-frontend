"use client";

import ArrowUpIcon from "@/components/Icons/ArrowUpIcon";
import { reportCtaButtonClassName } from "@/components/sections/report-styles";
import { Button } from "@/components/ui/button";
import { cn } from "@/libs/utils";
import { useReportRelease } from "@/services/api/report";

export const ReportClosingAction = ({
  cta,
  text,
}: {
  cta: string;
  text: string;
}) => {
  const { data: isReleased } = useReportRelease();

  if (isReleased === false) {
    return null;
  }

  return (
    <>
      <p className="relative mx-auto mt-[18px] max-w-[560px] text-lg leading-[1.6] font-light text-white/85">
        {text}
      </p>
      <Button
        className={cn("relative", reportCtaButtonClassName)}
        href="#get-report"
      >
        {cta}
        <ArrowUpIcon className="size-4" />
      </Button>
    </>
  );
};
