import ReportHeroRingsIcon from "@/components/Icons/ReportHeroRingsIcon";
import { cn } from "@/libs/utils";
import type { ReactNode } from "react";

export const ReportHero = ({
  children,
  className,
  hideSmallDot = false,
}: {
  children: ReactNode;
  className?: string;
  hideSmallDot?: boolean;
}) => (
  <section
    aria-labelledby="hero-title"
    className={cn(
      "bg-report-green relative overflow-hidden text-white",
      className,
    )}
  >
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <ReportHeroRingsIcon className="absolute inset-0 size-full" />
      <div className="animate-report-float-a bg-report-green-bright absolute top-[200px] -right-[230px] size-[440px] rounded-full opacity-90 motion-reduce:animate-none max-md:hidden" />
      <div className="animate-report-float-b border-report-yellow absolute -bottom-[170px] left-[38%] size-[260px] rounded-full border-[34px] motion-reduce:animate-none max-md:right-[-60px] max-md:bottom-[-110px] max-md:left-auto max-md:size-[180px] max-md:border-[24px]" />
      <div className="animate-report-float-c border-report-yellow absolute top-[104px] right-[7%] size-16 rounded-full border-[10px] motion-reduce:animate-none max-md:hidden" />
      {!hideSmallDot && (
        <div className="animate-report-float-d bg-report-green-light absolute bottom-16 left-[9%] size-[22px] rounded-full opacity-70 motion-reduce:animate-none" />
      )}
      <div className="animate-report-float-v absolute top-[38%] -left-[120px] size-[180px] rounded-full border-2 border-white/[.18] motion-reduce:animate-none max-[1300px]:hidden" />
    </div>
    {children}
  </section>
);
