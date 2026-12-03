import { cn } from "@/libs/utils";
import Image from "next/image";
import type { ReactNode } from "react";

export const GalleryPhotoCard = ({
  alt,
  children,
  className,
  height,
  href,
  imageClassName,
  isUnoptimized = false,
  onOpen,
  sizes,
  src,
  width,
}: {
  alt: string;
  children?: ReactNode;
  className?: string;
  height: number;
  href: string;
  imageClassName?: string;
  isUnoptimized?: boolean;
  onOpen: () => void;
  sizes: string;
  src: string;
  width: number;
}) => (
  <div className={cn("group relative", className)}>
    <a
      className="bg-report-page block cursor-zoom-in overflow-hidden rounded-2xl max-[640px]:rounded-xl"
      href={href}
      onClick={(event) => {
        event.preventDefault();
        onOpen();
      }}
    >
      <Image
        alt={alt}
        className={cn(
          "h-auto w-full transition-transform duration-400 group-hover:scale-[1.03]",
          imageClassName,
        )}
        decoding="async"
        height={height}
        loading="lazy"
        sizes={sizes}
        src={src}
        unoptimized={isUnoptimized}
        width={width}
      />
    </a>
    {children}
  </div>
);
