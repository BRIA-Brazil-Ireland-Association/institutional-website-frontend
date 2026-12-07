import ArrowRightIcon from "@/components/Icons/ArrowRightIcon";
import CameraIcon from "@/components/Icons/CameraIcon";
import { ReportContainer } from "@/components/sections/report-container";
import { montserrat } from "@/components/sections/report-fonts";
import { ReportPill } from "@/components/sections/report-pill";
import { DefaultCard } from "@/components/ui/default-card";
import { Link } from "@/i18n/navigation";
import { cn } from "@/libs/utils";
import {
  GALLERY_ASSETS,
  getEventGalleriesContent,
  getGalleriesPageContent,
  getGalleryCardPath,
  getGalleryPhotoCount,
  getGalleryThemeStyle,
} from "@/services/galleries";
import Image from "next/image";

export const GalleriesHub = ({ locale }: { locale: string }) => {
  const content = getGalleriesPageContent(locale);
  const { photosLabel } = getEventGalleriesContent(locale);

  return (
    <div
      className={cn(
        montserrat.variable,
        "text-report-text bg-white pb-[110px] [font-family:var(--font-montserrat)] text-base leading-[1.6]",
      )}
    >
      <section
        aria-labelledby="galleries-title"
        className="bg-report-green relative overflow-hidden pt-[90px] pb-[200px] text-center text-white max-[600px]:pt-16 max-[600px]:pb-[150px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="animate-report-float-a bg-report-green-bright absolute top-20 -right-[230px] size-[440px] rounded-full opacity-90 motion-reduce:animate-none max-md:-right-[170px] max-md:size-[260px] max-md:opacity-55" />
          <div className="animate-report-float-c border-report-yellow absolute top-[110px] right-[12%] size-16 rounded-full border-10 motion-reduce:animate-none max-md:hidden" />
        </div>
        <ReportContainer className="relative">
          <ReportPill tone="light">{content.pill}</ReportPill>
          <h1
            className="mt-[26px] text-[clamp(34px,5vw,62px)] leading-[1.08] font-light tracking-[-.02em] text-balance"
            id="galleries-title"
          >
            {content.titleLight}{" "}
            <span className="font-bold">{content.titleBold}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[600px] text-[19px] leading-[1.6] font-light text-pretty text-white/90">
            {content.lede}
          </p>
        </ReportContainer>
      </section>

      <ReportContainer className="relative z-2 -mt-[130px] max-[600px]:-mt-[90px]">
        <ul className="grid list-none gap-7 min-[601px]:grid-cols-2 min-[901px]:grid-cols-3">
          {content.cards.map((card) => (
            <li key={card.slug} style={getGalleryThemeStyle(card.slug)}>
              <DefaultCard className="h-full overflow-hidden rounded-3xl! border-0! p-0! shadow-[0_24px_50px_-24px_rgba(0,0,0,.35)]! transition-transform hover:-translate-y-1">
                <Link
                  className="flex h-full flex-col text-inherit no-underline"
                  href={getGalleryCardPath(card.slug, locale)}
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-[var(--gallery-bg)]">
                    <Image
                      alt=""
                      className="object-cover"
                      fill
                      loading="lazy"
                      sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 380px"
                      src={`${GALLERY_ASSETS}/hub/${card.image}`}
                      unoptimized
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-[34px] -bottom-[34px] size-[110px] rounded-full border-16 border-[var(--gallery-ring)]"
                    />
                    {card.mark && (
                      <Image
                        alt=""
                        className={cn(
                          "absolute left-[18px] size-12 object-contain",
                          card.markPosition === "bl"
                            ? "bottom-[18px]"
                            : "top-[18px]",
                        )}
                        height={48}
                        src={`${GALLERY_ASSETS}/logos/${card.mark}`}
                        unoptimized
                        width={48}
                      />
                    )}
                  </div>
                  <div className="flex-1 bg-[var(--gallery-bg)] px-6 pt-[22px] pb-6 text-white">
                    <p className="text-xs font-semibold tracking-[.12em] text-[var(--gallery-accent)] uppercase">
                      {card.kicker}
                    </p>
                    <h2 className="mt-2 text-[22px] leading-[1.2] font-semibold tracking-[-.01em]">
                      {card.title}
                    </h2>
                    <p className="mt-3.5 flex items-center gap-2 text-sm text-white/80">
                      <CameraIcon className="size-4" />
                      {getGalleryPhotoCount(card.slug, locale)} {photosLabel}
                      <ArrowRightIcon className="ml-auto size-5 text-[var(--gallery-accent)]" />
                    </p>
                  </div>
                </Link>
              </DefaultCard>
            </li>
          ))}
        </ul>
      </ReportContainer>
    </div>
  );
};
