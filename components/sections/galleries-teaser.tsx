import { Button } from "@/components/ui/button";
import { DefaultCard } from "@/components/ui/default-card";
import { Link } from "@/i18n/navigation";
import {
  GALLERY_ASSETS,
  getGalleriesPageContent,
  getGalleryCardPath,
  getGalleryPath,
} from "@/services/galleries";
import Image from "next/image";

export const GalleriesTeaser = ({ locale }: { locale: string }) => {
  const { cards, teaser } = getGalleriesPageContent(locale);

  return (
    <section
      aria-labelledby="galleries-teaser-title"
      className="relative overflow-hidden bg-white text-black"
      id="galleries"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-1/4 bg-[#0b461b] lg:block"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-lg font-bold tracking-wide text-[#1e3a8a] uppercase">
          {teaser.eyebrow}
        </p>
        <h2
          className="mt-1 text-4xl font-medium text-[#1a1a1a] sm:text-5xl"
          id="galleries-teaser-title"
        >
          {teaser.title}
        </h2>
        <p className="mt-5 text-base leading-relaxed text-[#3d3d3d] sm:text-lg">
          {teaser.description}
        </p>
        <ul className="mt-8 grid list-none grid-cols-1 gap-6 sm:grid-cols-3">
          {cards.slice(0, 3).map((card) => (
            <li key={card.slug}>
              <DefaultCard className="h-full overflow-hidden p-0!" hoverable>
                <Link
                  className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169b62]"
                  href={getGalleryCardPath(card.slug, locale)}
                >
                  <div className="relative aspect-4/3 overflow-hidden">
                    <Image
                      alt=""
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fill
                      sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 100vw"
                      src={`${GALLERY_ASSETS}/hub/${card.image}`}
                      unoptimized
                    />
                  </div>
                  <div className="flex-1 p-5">
                    <p className="text-xs font-semibold tracking-wide text-[#1e3a8a] uppercase">
                      {card.kicker}
                    </p>
                    <h3 className="mt-1.5 text-lg leading-snug font-semibold text-[#1a1a1a] group-hover:text-[#0F7A4D]">
                      {card.title}
                    </h3>
                  </div>
                </Link>
              </DefaultCard>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href={getGalleryPath("hub", locale)}>{teaser.cta}</Button>
        </div>
      </div>
    </section>
  );
};
