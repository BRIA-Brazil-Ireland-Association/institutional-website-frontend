import { cn } from "@/libs/utils";
import type { ElementType, ReactNode } from "react";

export const ReportPill = ({
  as: Component = "span",
  children,
  className,
  id,
  tone,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  tone: "green" | "light";
}) => (
  <Component
    className={cn(
      "inline-flex items-center gap-2 rounded-full border-[1.5px] border-current px-4 py-1.5 text-xs leading-[1.2] font-semibold tracking-[.14em] uppercase",
      tone === "light" ? "text-white/85" : "text-report-green",
      className,
    )}
    id={id}
  >
    {children}
  </Component>
);
