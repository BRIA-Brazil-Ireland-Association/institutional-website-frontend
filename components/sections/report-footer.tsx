import { Link } from "@/i18n/navigation";
import { cn } from "@/libs/utils";
import type { ReportChromeContent } from "@/services/report";

export const ReportFooter = ({
  className,
  content,
  tone,
}: {
  className?: string;
  content: ReportChromeContent["footer"];
  tone: "dark" | "light";
}) => {
  const linkClassName = cn(
    "hover:underline",
    tone === "dark" ? "text-white" : "font-semibold text-report-green",
  );

  return (
    <footer
      className={cn(
        "text-center text-[13px] tracking-[.06em]",
        tone === "dark"
          ? "bg-report-green pt-4 pb-6 text-white/60"
          : "bg-report-page text-report-muted pb-10",
        className,
      )}
    >
      <p>
        2026 &bull;{" "}
        <Link
          aria-label={content.homeAriaLabel}
          className={linkClassName}
          href="/"
        >
          BRIA
        </Link>{" "}
        &bull;{" "}
        <a className={linkClassName} href="#cookie-settings">
          {content.cookieSettings}
        </a>
      </p>
    </footer>
  );
};
