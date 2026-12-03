import { cn } from "@/libs/utils";
import type { ReactNode } from "react";

export const ReportFormCheckbox = ({
  children,
  hasError = false,
  name,
}: {
  children: ReactNode;
  hasError?: boolean;
  name: string;
}) => (
  <label className="text-report-muted mt-4 flex items-start gap-3 text-[13px] leading-normal">
    <input
      className="accent-report-green-mid mt-px size-5 flex-none"
      name={name}
      type="checkbox"
    />
    <span className={cn(hasError && "text-report-error")}>{children}</span>
  </label>
);
