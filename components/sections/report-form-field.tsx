import { cn } from "@/libs/utils";
import type { ReactNode } from "react";

export const ReportFormField = ({
  children,
  className,
  hasError = false,
  htmlFor,
  label,
  optionalLabel,
}: {
  children: ReactNode;
  className?: string;
  hasError?: boolean;
  htmlFor: string;
  label: string;
  optionalLabel?: string;
}) => (
  <div
    className={cn(
      "bg-report-page mt-3.5 rounded-[14px] border-[1.5px] px-4 py-2.5 transition-colors focus-within:bg-white",
      hasError
        ? "border-report-error focus-within:border-report-error"
        : "border-report-rule focus-within:border-report-green-mid",
      className,
    )}
  >
    <label
      className="text-report-green block text-[11px] font-bold tracking-[.1em] uppercase"
      htmlFor={htmlFor}
    >
      {label}
      {optionalLabel && (
        <>
          {" "}
          <small className="text-report-muted text-[11px] font-medium tracking-normal normal-case">
            {optionalLabel}
          </small>
        </>
      )}
    </label>
    {children}
  </div>
);
