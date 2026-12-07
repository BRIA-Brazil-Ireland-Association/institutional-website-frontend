import CameraIcon from "@/components/Icons/CameraIcon";
import DownloadSimpleIcon from "@/components/Icons/DownloadSimpleIcon";
import ImagesIcon from "@/components/Icons/ImagesIcon";
import { ReportContainer } from "@/components/sections/report-container";
import { kalam, montserrat } from "@/components/sections/report-fonts";
import { ReportFooter } from "@/components/sections/report-footer";
import { ReportGalleryViewer } from "@/components/sections/report-gallery-viewer";
import { ReportHeader } from "@/components/sections/report-header";
import { ReportPill } from "@/components/sections/report-pill";
import { Link } from "@/i18n/navigation";
import { cn } from "@/libs/utils";
import { getGalleryPath } from "@/services/galleries";
import {
  getReportChromeContent,
  getReportGalleryPageContent,
  getReportPath,
  type ReportGalleryPageContent,
} from "@/services/report";
import Image from "next/image";

const ReportGalleryLogos = ({
  className,
  itemClassName,
  logos,
}: {
  className: string;
  itemClassName: string;
  logos: ReportGalleryPageContent["thanks"]["sponsors"];
}) => (
  <ul
    className={cn(
      "mt-6 grid list-none items-center gap-x-8 gap-y-6",
      className,
    )}
  >
    {logos.map((logo) => (
      <li
        className={cn("flex items-center justify-center", itemClassName)}
        key={logo.file}
      >
        <Image
          alt={logo.alt}
          className="h-auto max-h-full w-auto max-w-full object-contain"
          height={0}
          loading="lazy"
          sizes="200px"
          src={`/assets/report-2026/gallery/assets/${logo.file}`}
          unoptimized
          width={0}
        />
      </li>
    ))}
  </ul>
);

const partnersLabelClassName =
  "text-report-green mt-10 flex items-center gap-5 text-[13px] font-bold tracking-[.16em] uppercase after:h-px after:flex-1 after:bg-report-rule after:content-['']";

export const ReportGallery = ({ locale }: { locale: string }) => {
  const content = getReportGalleryPageContent(locale);
  const chrome = getReportChromeContent(locale);
  const { hero, photoCredit, thanks } = content;

  return (
    <div
      className={cn(
        montserrat.variable,
        kalam.variable,
        "text-report-text bg-white [font-family:var(--font-montserrat)] text-base leading-[1.6] md:text-[17px]",
      )}
    >
      <ReportHeader content={chrome.header} locale={locale} page="gallery" />
      <section
        aria-labelledby="hero-title"
        className="bg-report-green relative overflow-hidden pt-[120px] pb-[130px] text-white md:pt-[150px] md:pb-[220px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="animate-report-float-a bg-report-green-bright absolute top-[90px] -right-[170px] size-[260px] rounded-full opacity-55 motion-reduce:animate-none md:top-20 md:-right-[230px] md:size-[440px] md:opacity-90" />
          <div className="animate-report-float-b border-report-yellow absolute -bottom-[60px] left-[40%] size-[260px] rounded-full border-[34px] motion-reduce:animate-none max-md:hidden" />
          <div className="animate-report-float-c border-report-yellow absolute top-[110px] right-[12%] size-16 rounded-full border-10 motion-reduce:animate-none max-md:hidden" />
          <div className="bg-report-green-light absolute right-[46%] bottom-[120px] size-[22px] rounded-full opacity-70 max-md:hidden" />
        </div>
        <ReportContainer className="relative grid items-center gap-10 min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] min-[901px]:gap-16">
          <div>
            <ReportPill tone="light">{content.pill}</ReportPill>
            <h1
              className="mt-[26px] text-[clamp(34px,5vw,62px)] leading-[1.08] font-light tracking-[-.02em] text-balance"
              id="hero-title"
            >
              {hero.titleLight}{" "}
              <span className="font-bold">{hero.titleBold}</span>
            </h1>
            <p className="mt-6 max-w-[600px] text-[19px] leading-[1.6] font-light text-pretty text-white/90">
              {hero.lede}
            </p>
            <div className="mt-[34px] flex flex-wrap gap-3.5">
              <Link
                className="bg-report-yellow text-report-green inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-[18px] text-base leading-none font-semibold transition-all hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(255,187,64,.35)]"
                href={getReportPath("landing", locale)}
                locale={locale}
                rel="noopener"
                target="_blank"
              >
                <DownloadSimpleIcon className="size-4" />
                {hero.cta}
              </Link>
            </div>
            <p className="mt-[22px] flex items-center gap-2 text-sm leading-[1.6] text-white/70">
              <CameraIcon className="size-4" />
              {hero.photoCount} · {hero.photosBy}{" "}
              <a
                className="text-white underline underline-offset-[3px]"
                href={photoCredit.url}
                rel="noopener"
                target="_blank"
              >
                {photoCredit.name}
              </a>
            </p>
          </div>
          <figure className="after:border-report-yellow relative after:absolute after:-right-4 after:-bottom-6 after:box-content after:size-[84px] after:rounded-full after:border-[14px] after:content-[''] max-md:mb-6 min-[901px]:after:-right-10 min-[901px]:after:-bottom-10 min-[901px]:after:size-[120px] min-[901px]:after:border-[18px]">
            <div className="relative aspect-4/3 w-full">
              <Image
                alt={hero.coverAlt}
                className="rounded-3xl object-cover object-[52%_40%] shadow-[0_30px_60px_-20px_rgba(0,0,0,.5)]"
                fill
                priority
                sizes="(max-width: 900px) 92vw, 560px"
                src="/assets/report-2026/gallery/img/cover-DSC04189-2.webp"
                unoptimized
              />
            </div>
          </figure>
        </ReportContainer>
      </section>

      <section className="relative z-2 -mt-20 md:-mt-[140px]">
        <ReportContainer>
          <ReportGalleryViewer
            downloadPrefix="BRIA-launch-2026-"
            lightbox={content.lightbox}
            photos={content.photos}
            thanksCard={content.thanksCard}
            tileDownload={content.tileDownload}
          />
        </ReportContainer>
      </section>

      <section className="pt-[110px] pb-[90px] text-center">
        <ReportContainer>
          <p className="text-report-ink text-[clamp(22px,2.6vw,30px)] leading-[1.6] font-light tracking-[-.01em] text-balance">
            {thanks.line}
          </p>
          <div className="mx-auto mt-12 max-w-[980px]">
            <p className={partnersLabelClassName}>{thanks.sponsorsLabel}</p>
            <ReportGalleryLogos
              className="grid-cols-2 min-[761px]:grid-cols-5"
              itemClassName="h-20 min-[761px]:h-24 min-[761px]:[&_img]:max-h-16"
              logos={thanks.sponsors}
            />
            <p className={partnersLabelClassName}>{thanks.supportersLabel}</p>
            <ReportGalleryLogos
              className="grid-cols-2 min-[761px]:grid-cols-4"
              itemClassName="h-[110px] min-[761px]:h-[104px] min-[761px]:[&_img]:max-h-24 min-[761px]:first:[&_img]:max-h-[72px] min-[761px]:last:[&_img]:max-h-[72px]"
              logos={thanks.supporters}
            />
          </div>
          <p className="text-report-muted mt-6 text-sm leading-[1.6]">
            {thanks.credit}{" "}
            <a
              className="underline"
              href={photoCredit.url}
              rel="noopener"
              target="_blank"
            >
              {photoCredit.name}
            </a>
          </p>
          <p className="mt-9">
            <Link
              className="text-report-green inline-flex items-center gap-2 font-semibold underline underline-offset-4"
              href={getGalleryPath("hub", locale)}
              locale={locale}
            >
              <ImagesIcon className="size-5" />
              {thanks.allGalleries}
            </Link>
          </p>
        </ReportContainer>
      </section>

      <ReportFooter
        className="bg-white!"
        content={chrome.footer}
        tone="light"
      />
    </div>
  );
};
