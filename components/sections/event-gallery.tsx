import ArrowDownIcon from "@/components/Icons/ArrowDownIcon";
import CameraIcon from "@/components/Icons/CameraIcon";
import ImagesIcon from "@/components/Icons/ImagesIcon";
import { ReportContainer } from "@/components/sections/report-container";
import { montserrat } from "@/components/sections/report-fonts";
import { ReportFooter } from "@/components/sections/report-footer";
import { ReportGalleryViewer } from "@/components/sections/report-gallery-viewer";
import { ReportHeader } from "@/components/sections/report-header";
import { ReportPill } from "@/components/sections/report-pill";
import { Link } from "@/i18n/navigation";
import { cn } from "@/libs/utils";
import {
  GALLERY_ASSETS,
  getEventGalleriesContent,
  getGalleryPath,
  getGalleryPaths,
  getGalleryThemeStyle,
  type EventGalleryContent,
  type EventGallerySlug,
} from "@/services/galleries";
import { getReportChromeContent } from "@/services/report";
import Image from "next/image";

type AboutBlock = EventGalleryContent["about"]["blocks"][number];
type PartnerLogo = EventGalleryContent["partners"][number]["logos"][number];

const partnersLabelClassName =
  "mt-10 flex items-center gap-5 text-[13px] font-bold tracking-[.16em] text-[var(--gallery-bg)] uppercase after:h-px after:flex-1 after:bg-report-rule after:content-['']";

const EventGalleryParagraph = ({ block }: { block: AboutBlock }) => {
  if (!block.emphasis) {
    return <p>{block.text}</p>;
  }

  const [before, ...after] = block.text.split(block.emphasis);

  return (
    <p>
      {before}
      <em>{block.emphasis}</em>
      {after.join(block.emphasis)}
    </p>
  );
};

const EventGalleryLogo = ({ logo }: { logo: PartnerLogo }) =>
  logo.file ? (
    <Image
      alt={logo.alt}
      className="h-auto max-h-16 w-auto max-w-full object-contain"
      height={0}
      loading="lazy"
      sizes="240px"
      src={`${GALLERY_ASSETS}/logos/${logo.file}`}
      style={logo.maxHeight ? { maxHeight: logo.maxHeight } : undefined}
      unoptimized
      width={0}
    />
  ) : (
    <span className="text-[30px] font-bold tracking-[-.01em] text-[var(--gallery-bg)]">
      {logo.alt}
    </span>
  );

export const EventGallery = ({
  locale,
  slug,
}: {
  locale: string;
  slug: EventGallerySlug;
}) => {
  const content = getEventGalleriesContent(locale);
  const chrome = getReportChromeContent(locale);
  const gallery: EventGalleryContent = content.events[slug];
  const imageBase = `${GALLERY_ASSETS}/${slug}`;

  return (
    <div
      className={cn(
        montserrat.variable,
        "text-report-text bg-white [font-family:var(--font-montserrat)] text-base leading-[1.6] md:text-[17px]",
      )}
      style={getGalleryThemeStyle(slug)}
    >
      <ReportHeader
        content={chrome.header}
        locale={locale}
        paths={getGalleryPaths(slug)}
      />
      <section
        aria-labelledby="hero-title"
        className="relative overflow-hidden bg-[var(--gallery-bg)] bg-[image:var(--gallery-glow)] pt-[120px] pb-[130px] text-white md:pt-[150px] md:pb-[220px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="animate-report-float-a absolute top-[90px] -right-[170px] size-[260px] rounded-full bg-[var(--gallery-disc)] opacity-55 motion-reduce:animate-none md:top-20 md:-right-[230px] md:size-[440px] md:opacity-90" />
          <div className="animate-report-float-b absolute -bottom-[60px] left-[40%] size-[260px] rounded-full border-[34px] border-[var(--gallery-ring)] motion-reduce:animate-none max-md:hidden" />
          <div className="animate-report-float-c absolute top-[110px] right-[12%] size-16 rounded-full border-10 border-[var(--gallery-ring)] motion-reduce:animate-none max-md:hidden" />
          <div className="absolute right-[46%] bottom-[120px] size-[22px] rounded-full bg-[var(--gallery-dot)] opacity-70 max-md:hidden" />
        </div>
        <ReportContainer className="relative grid items-center gap-10 min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] min-[901px]:gap-16">
          <div>
            <div className="mb-4 flex items-center gap-3.5 md:mb-[22px]">
              {gallery.brand.mark && (
                <Image
                  alt=""
                  className="size-[58px]"
                  height={58}
                  loading="eager"
                  src={`${GALLERY_ASSETS}/logos/${gallery.brand.mark}`}
                  unoptimized
                  width={58}
                />
              )}
              <span className="text-[22px] leading-[1.02] font-bold tracking-[.01em] uppercase">
                {gallery.brand.lines.map((line, index) => (
                  <span className="block" key={`${line}-${index}`}>
                    {line}
                  </span>
                ))}
                <small className="mt-1.5 block text-[10px] font-medium tracking-[.5em]">
                  {gallery.brand.small}
                </small>
              </span>
            </div>
            <ReportPill tone="light">{gallery.pill}</ReportPill>
            <h1
              className="mt-[18px] text-[clamp(34px,5vw,62px)] leading-[1.08] font-light tracking-[-.02em] text-balance md:mt-[26px]"
              id="hero-title"
            >
              {gallery.titleLight}{" "}
              <span className="font-bold">{gallery.titleBold}</span>
            </h1>
            <p className="mt-4 max-w-[600px] text-[19px] leading-[1.6] font-light text-pretty text-white/90 md:mt-6">
              {gallery.lede}
            </p>
            <div className="mt-[22px] flex flex-wrap gap-3.5 md:mt-[34px]">
              <a
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--gallery-accent)] px-8 py-[18px] text-base leading-none font-semibold text-[var(--gallery-ink)] transition-all hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(0,0,0,.25)]"
                href="#about"
              >
                <ArrowDownIcon className="size-4" />
                {content.learnMore}
              </a>
            </div>
            <p className="mt-3.5 flex items-center gap-2 text-sm leading-[1.6] text-white/70 md:mt-[22px]">
              <CameraIcon className="size-4" />
              {gallery.photos.length} {content.photosLabel}
            </p>
          </div>
          <figure className="relative after:absolute after:-right-4 after:-bottom-6 after:box-content after:size-[84px] after:rounded-full after:border-[14px] after:border-[var(--gallery-ring)] after:content-[''] max-md:mb-6 min-[901px]:after:-right-10 min-[901px]:after:-bottom-10 min-[901px]:after:size-[120px] min-[901px]:after:border-[18px]">
            <Image
              alt={gallery.cover.alt}
              className="h-auto w-full rounded-3xl object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,.5)]"
              fetchPriority="high"
              height={gallery.cover.height}
              loading="eager"
              sizes="(max-width: 900px) 92vw, 600px"
              src={`${imageBase}/cover.webp`}
              unoptimized
              width={gallery.cover.width}
            />
          </figure>
        </ReportContainer>
      </section>

      <section className="relative z-2 -mt-20 md:-mt-[140px]">
        <ReportContainer>
          <ReportGalleryViewer
            downloadPrefix={`BRIA-${slug}-`}
            imageBase={imageBase}
            lightbox={content.lightbox}
            photos={gallery.photos}
            thanksCard={{ ...content.thanksCard, shareText: gallery.shareText }}
            tileDownload={content.tileDownload}
          />
        </ReportContainer>
      </section>

      <section className="pt-20 min-[901px]:pt-[110px]">
        <ReportContainer className="grid justify-center gap-7 min-[901px]:grid-cols-[minmax(0,300px)_minmax(0,720px)] min-[901px]:gap-16">
          <h2
            className="scroll-mt-10 text-[clamp(28px,3.2vw,40px)] leading-[1.1] font-light tracking-[-.02em] text-[var(--gallery-bg)] after:mt-[22px] after:block after:h-1.5 after:w-14 after:rounded-full after:bg-[var(--gallery-mid)] after:content-['']"
            id="about"
          >
            {gallery.about.titleLight}{" "}
            <span className="font-bold">{gallery.about.titleBold}</span>
          </h2>
          <div className="space-y-[18px] text-base leading-[1.7] text-pretty md:text-[17px]">
            {gallery.about.blocks.map((block) => (
              <div className="space-y-3.5" key={block.text}>
                <EventGalleryParagraph block={block} />
                {block.speakers && (
                  <ul className="border-report-rule grid list-none gap-x-7 gap-y-2.5 border-y py-5 min-[521px]:grid-cols-2">
                    {block.speakers.map((speaker) => (
                      <li
                        className="flex flex-col border-l-[3px] border-[var(--gallery-mid)] pl-4 leading-[1.35]"
                        key={speaker.name}
                      >
                        <b className="text-report-ink text-base font-semibold">
                          {speaker.name}
                        </b>
                        <span className="text-report-muted text-sm">
                          {speaker.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </ReportContainer>
      </section>

      <section className="pt-[90px] pb-[90px] text-center">
        <ReportContainer>
          <p className="text-report-ink text-[clamp(22px,2.6vw,30px)] leading-[1.6] font-light tracking-[-.01em] text-balance">
            {gallery.thanks}
          </p>
          <div className="mx-auto mt-12 max-w-[980px]">
            {gallery.partners.map((group) => (
              <div key={group.label}>
                <p className={partnersLabelClassName}>{group.label}</p>
                <ul className="mt-6 flex list-none flex-wrap items-center justify-center gap-x-12 gap-y-6">
                  {group.logos.map((logo) => (
                    <li
                      className="flex h-24 w-[240px] max-w-full items-center justify-center"
                      key={logo.alt}
                    >
                      <EventGalleryLogo logo={logo} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-9">
            <Link
              className="inline-flex items-center gap-2 font-semibold text-[var(--gallery-bg)] underline underline-offset-4"
              href={getGalleryPath("hub", locale)}
            >
              <ImagesIcon className="size-5" />
              {content.allGalleries}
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
