import { cn } from "@/libs/utils";
import type { ReactNode } from "react";

export const ReportContainer = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "mx-auto w-full max-w-[1240px] px-[clamp(16px,4vw,40px)]",
      className,
    )}
  >
    {children}
  </div>
);
