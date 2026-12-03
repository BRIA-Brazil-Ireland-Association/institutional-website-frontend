"use client";

import {
  GalleryLightbox,
  type GalleryLightboxLabels,
} from "@/components/sections/gallery-lightbox";
import { GalleryPhotoCard } from "@/components/sections/gallery-photo-card";
import { getMediaUrl, getObject, getText } from "@/services/content";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useState } from "react";

const FALLBACK_SIZE = 800;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const processLightboxPhotos = (photos: any[]) =>
  photos.flatMap((photo) => {
    const image = getObject(photo, "image");
    const src = getMediaUrl(image);

    if (!src) {
      return [];
    }

    const caption = getText(photo, "description");

    return [
      {
        alt: getText(image, "alternativeText") ?? caption ?? "",
        caption,
        height: Number(image?.height) || FALLBACK_SIZE,
        src,
        width: Number(image?.width) || FALLBACK_SIZE,
      },
    ];
  });

export const GalleryCarousel = ({
  labels,
  photos,
  slides,
}: {
  labels: GalleryLightboxLabels;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  photos: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  slides: any[];
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 3000, stopOnInteraction: true })],
  );
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const lightboxPhotos = processLightboxPhotos(photos);

  const openPhoto = (slideIndex: number) => {
    emblaApi?.plugins().autoplay?.stop();
    setLightboxIndex(slideIndex % photos.length);
    setIsLightboxOpen(true);
  };

  return (
    <div className="relative mt-8">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex cursor-grab active:cursor-grabbing">
          {slides.map((photo, photoIndex) => {
            const image = getObject(photo, "image");
            const imageUrl = getMediaUrl(image);
            const description = getText(photo, "description");
            const imageAlt =
              getText(image, "alternativeText") ?? description ?? "";

            if (!imageUrl) {
              return null;
            }

            return (
              <div
                className="w-52 flex-none pl-4 sm:w-64 md:w-72"
                key={photoIndex}
              >
                <GalleryPhotoCard
                  alt={imageAlt}
                  className="shadow-md"
                  height={Number(image?.height) || FALLBACK_SIZE}
                  href={imageUrl}
                  imageClassName="aspect-square object-cover"
                  onOpen={() => openPhoto(photoIndex)}
                  sizes="(min-width: 768px) 18rem, 13rem"
                  src={imageUrl}
                  width={Number(image?.width) || FALLBACK_SIZE}
                >
                  {description && (
                    <div className="pointer-events-none absolute inset-0 flex items-end rounded-2xl bg-linear-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="text-sm font-medium text-white">
                        {description}
                      </span>
                    </div>
                  )}
                </GalleryPhotoCard>
              </div>
            );
          })}
        </div>
      </div>

      <button
        aria-label="Previous photo"
        className="absolute top-1/2 left-0 z-10 flex h-10 w-10 -translate-x-4 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg transition-colors hover:bg-[#169b62] hover:text-white"
        onClick={scrollPrev}
        type="button"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        aria-label="Next photo"
        className="absolute top-1/2 right-0 z-10 flex h-10 w-10 translate-x-4 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg transition-colors hover:bg-[#169b62] hover:text-white"
        onClick={scrollNext}
        type="button"
      >
        <ChevronRight size={20} />
      </button>

      <GalleryLightbox
        index={lightboxIndex}
        isOpen={isLightboxOpen}
        labels={labels}
        onClose={() => setIsLightboxOpen(false)}
        onIndexChange={setLightboxIndex}
        photos={lightboxPhotos}
      />
    </div>
  );
};
