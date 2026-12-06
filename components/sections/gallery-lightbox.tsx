"use client";

import ChevronLeftIcon from "@/components/Icons/ChevronLeftIcon";
import ChevronRightIcon from "@/components/Icons/ChevronRightIcon";
import CloseIcon from "@/components/Icons/CloseIcon";
import { Button } from "@/components/ui/button";
import { cn } from "@/libs/utils";
import Image from "next/image";
import { useEffect, useRef, type ReactNode, type TouchEvent } from "react";

export type GalleryLightboxPhoto = {
  alt: string;
  caption?: string;
  height: number;
  src: string;
  width: number;
};

export type GalleryLightboxLabels = {
  close: string;
  counterOf: string;
  label: string;
  next: string;
  previous: string;
};

const SWIPE_THRESHOLD = 40;

const lightboxButtonClassName =
  "absolute grid size-[52px] place-items-center rounded-full border-[1.5px] border-white/40 bg-white/6 text-white transition-colors hover:bg-white/16";

export const GalleryLightbox = ({
  children,
  index,
  isOpen,
  isUnoptimized = false,
  labels,
  onClose,
  onIndexChange,
  photos,
}: {
  children?: ReactNode;
  index: number;
  isOpen: boolean;
  isUnoptimized?: boolean;
  labels: GalleryLightboxLabels;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  photos: GalleryLightboxPhoto[];
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartRef = useRef<number | null>(null);
  const total = photos.length;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        onIndexChange((index - 1 + total) % total);
      }

      if (event.key === "ArrowRight") {
        onIndexChange((index + 1) % total);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [index, isOpen, onIndexChange, total]);

  const handleTouchStart = (event: TouchEvent<HTMLDialogElement>) => {
    touchStartRef.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDialogElement>) => {
    if (touchStartRef.current === null) {
      return;
    }

    const delta = event.changedTouches[0].clientX - touchStartRef.current;

    if (Math.abs(delta) > SWIPE_THRESHOLD) {
      onIndexChange((index + (delta < 0 ? 1 : -1) + total) % total);
    }

    touchStartRef.current = null;
  };

  const current = photos[index];

  return (
    <dialog
      aria-label={labels.label}
      className="fixed inset-0 m-0 hidden h-dvh max-h-none w-screen max-w-none items-center justify-center border-0 bg-[rgba(8,20,14,.96)] p-0 backdrop:bg-transparent open:flex"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onClose={onClose}
      onTouchEnd={handleTouchEnd}
      onTouchStart={handleTouchStart}
      ref={dialogRef}
    >
      <Button
        aria-label={labels.close}
        className={cn(lightboxButtonClassName, "top-5 right-5")}
        onClick={onClose}
      >
        <CloseIcon className="size-[22px]" />
      </Button>
      <Button
        aria-label={labels.previous}
        className={cn(
          lightboxButtonClassName,
          "bottom-3 left-5 min-[641px]:top-1/2 min-[641px]:bottom-auto min-[641px]:-translate-y-1/2",
        )}
        onClick={() => onIndexChange((index - 1 + total) % total)}
      >
        <ChevronLeftIcon className="size-[22px]" />
      </Button>
      {isOpen && current && (
        <Image
          alt={current.alt}
          className="h-auto max-h-[84dvh] w-auto max-w-[min(92vw,1600px)] rounded-xl object-contain"
          height={current.height}
          key={current.src}
          src={current.src}
          unoptimized={isUnoptimized}
          width={current.width}
        />
      )}
      <Button
        aria-label={labels.next}
        className={cn(
          lightboxButtonClassName,
          "right-5 bottom-3 min-[641px]:top-1/2 min-[641px]:bottom-auto min-[641px]:-translate-y-1/2",
        )}
        onClick={() => onIndexChange((index + 1) % total)}
      >
        <ChevronRightIcon className="size-[22px]" />
      </Button>
      {children}
      {isOpen && current?.caption && (
        <p className="absolute inset-x-0 top-5 mx-auto max-w-[min(70vw,720px)] text-center text-sm leading-snug text-white/85">
          {current.caption}
        </p>
      )}
      <p className="pointer-events-none absolute inset-x-0 bottom-7 text-center text-sm tracking-[.08em] text-white/70 min-[641px]:bottom-[22px]">
        {index + 1} {labels.counterOf} {total}
      </p>
    </dialog>
  );
};
