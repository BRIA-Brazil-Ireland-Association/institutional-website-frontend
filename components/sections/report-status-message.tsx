import { cn } from "@/libs/utils";
import type { CSSProperties, ReactNode } from "react";

export const ReportStatusMessage = ({
  children,
  className,
  icon,
  style,
  title,
}: {
  children: ReactNode;
  className?: string;
  icon: ReactNode;
  style?: CSSProperties;
  title: string;
}) => (
  <div className={cn("px-1 pt-6 pb-2 text-center", className)} style={style}>
    <div className="border-report-yellow text-report-green mx-auto grid size-[84px] place-items-center rounded-full border-[10px]">
      {icon}
    </div>
    <h3 className="text-report-ink mt-[22px] text-2xl leading-[1.6]">
      {title}
    </h3>
    <p className="text-report-muted mt-2.5 text-[15px]">{children}</p>
  </div>
);
