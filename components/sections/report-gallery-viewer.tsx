"use client";

import ChevronLeftIcon from "@/components/Icons/ChevronLeftIcon";
import ChevronRightIcon from "@/components/Icons/ChevronRightIcon";
import CheckIcon from "@/components/Icons/CheckIcon";
import CloseIcon from "@/components/Icons/CloseIcon";
import CopyIcon from "@/components/Icons/CopyIcon";
import DownloadSimpleIcon from "@/components/Icons/DownloadSimpleIcon";
import EnvelopeIcon from "@/components/Icons/EnvelopeIcon";
import FacebookIcon from "@/components/Icons/FacebookIcon";
import LinkSimpleIcon from "@/components/Icons/LinkSimpleIcon";
import LinkedinIcon from "@/components/Icons/LinkedinIcon";
import WhatsappIcon from "@/components/Icons/WhatsappIcon";
import { Button } from "@/components/ui/button";
import { cn } from "@/libs/utils";
import type { ReportGalleryPageContent } from "@/services/report";
import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";

type ReportGalleryViewerProps = {
  lightbox: ReportGalleryPageContent["lightbox"];
  photos: ReportGalleryPageContent["photos"];
  thanksCard: ReportGalleryPageContent["thanksCard"];
  tileDownload: string;
};

type ThanksState = {
  index: number;
  isInDialog: boolean;
  url: string;
};

const IMAGE_BASE = "/assets/report-2026/gallery/img";
const SWIPE_THRESHOLD = 40;
const INSTAGRAM_URL = "https://www.instagram.com/brazil.ireland.association";

const lightboxButtonClassName =
  "absolute grid size-[52px] place-items-center rounded-full border-[1.5px] border-white/40 bg-white/6 text-white transition-colors hover:bg-white/16";

const shareClassName =
  "border-report-rule text-report-green hover:border-report-green-mid hover:bg-report-page grid size-9 cursor-pointer place-items-center rounded-full border-[1.5px] bg-white transition-colors";

const ReportGalleryThanks = ({
  content,
  onClose,
  photo,
  state,
}: {
  content: ReportGalleryPageContent["thanksCard"];
  onClose: () => void;
  photo: ReportGalleryPageContent["photos"][number];
  state: ThanksState;
}) => {
  const [copied, setCopied] = useState<"credit" | "link" | null>(null);
  const encodedUrl = encodeURIComponent(state.url);
  const encodedText = encodeURIComponent(content.shareText);

  const copy = (value: string, key: "credit" | "link") => {
    navigator.clipboard?.writeText(value);
    setCopied(key);
  };

  return (
    <div
      className="animate-report-thanks-in text-report-text fixed bottom-4 left-1/2 z-20 grid w-[min(560px,calc(100vw-32px))] -translate-x-1/2 grid-cols-1 gap-5 rounded-[20px] bg-white p-5 shadow-[0_24px_60px_-12px_rgba(0,0,0,.45)] min-[521px]:bottom-7 min-[521px]:grid-cols-[112px_1fr]"
      role="status"
    >
      <button
        aria-label={content.close}
        className="text-report-muted absolute top-3.5 right-3.5 grid size-8 cursor-pointer place-items-center"
        onClick={onClose}
        type="button"
      >
        <CloseIcon className="size-5" />
      </button>
      <Image
        alt=""
        className="h-[140px] w-[112px] rounded-xl object-cover max-[520px]:hidden"
        height={140}
        src={`${IMAGE_BASE}/thumb/${photo.file}`}
        unoptimized
        width={112}
      />
      <div>
        <p className="text-report-ink pr-9 text-xl leading-[1.6] font-bold">
          {content.title}
        </p>
        <p className="mt-1.5 text-sm leading-normal">
          {content.before}
          <a
            className="text-report-green font-semibold underline"
            href={INSTAGRAM_URL}
            rel="noopener"
            target="_blank"
          >
            {content.handle}
          </a>
          {content.after}
        </p>
        <div aria-label={content.shareLabel} className="mt-3 flex gap-1.5">
          <button
            aria-label={content.copyLink}
            className={cn(
              shareClassName,
              copied === "link" &&
                "text-report-green-mid border-report-green-mid",
            )}
            onClick={() => copy(state.url, "link")}
            title={content.copyLink}
            type="button"
          >
            {copied === "link" ? (
              <CheckIcon className="size-[18px]" />
            ) : (
              <LinkSimpleIcon className="size-[18px]" />
            )}
          </button>
          <a
            aria-label="LinkedIn"
            className={shareClassName}
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            rel="noopener"
            target="_blank"
          >
            <LinkedinIcon className="size-[18px]" />
          </a>
          <a
            aria-label="WhatsApp"
            className={shareClassName}
            href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
            rel="noopener"
            target="_blank"
          >
            <WhatsappIcon className="size-[18px]" />
          </a>
          <a
            aria-label="Facebook"
            className={shareClassName}
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            rel="noopener"
            target="_blank"
          >
            <FacebookIcon className="size-[18px]" />
          </a>
          <a
            aria-label="Email"
            className={shareClassName}
            href={`mailto:?subject=${encodedText}&body=${encodedUrl}`}
          >
            <EnvelopeIcon className="size-[18px]" />
          </a>
        </div>
        <div className="bg-report-page border-report-rule text-report-ink mt-3 flex items-center justify-between gap-2.5 rounded-xl border-[1.5px] px-3 py-2.5 text-[13px] leading-[1.6]">
          <span>{content.creditLine}</span>
          <button
            aria-label={content.copyCredit}
            className={cn(
              "text-report-green grid size-8 flex-none cursor-pointer place-items-center rounded-lg",
              copied === "credit" && "text-report-green-mid",
            )}
            onClick={() => copy(content.creditLine, "credit")}
            title={copied === "credit" ? content.copied : content.copyCredit}
            type="button"
          >
            {copied === "credit" ? (
              <CheckIcon className="size-[18px]" />
            ) : (
              <CopyIcon className="size-[18px]" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export const ReportGalleryViewer = ({
  lightbox,
  photos,
  thanksCard,
  tileDownload,
}: ReportGalleryViewerProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartRef = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [thanks, setThanks] = useState<ThanksState | null>(null);

  const showPhoto = (next: number) => {
    setIndex((next + photos.length) % photos.length);
  };

  const openPhoto = (next: number) => {
    setIndex(next);
    setIsOpen(true);
    dialogRef.current?.showModal();
  };

  const closePhoto = () => {
    dialogRef.current?.close();
  };

  const showThanks = (next: number, isInDialog: boolean) => {
    setThanks({
      index: next,
      isInDialog,
      url: window.location.href.split("#")[0],
    });
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setIndex((current) => (current - 1 + photos.length) % photos.length);
      }

      if (event.key === "ArrowRight") {
        setIndex((current) => (current + 1) % photos.length);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, photos.length]);

  const handleTouchStart = (event: TouchEvent<HTMLDialogElement>) => {
    touchStartRef.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDialogElement>) => {
    if (touchStartRef.current === null) {
      return;
    }

    const delta = event.changedTouches[0].clientX - touchStartRef.current;

    if (Math.abs(delta) > SWIPE_THRESHOLD) {
      showPhoto(index + (delta < 0 ? 1 : -1));
    }

    touchStartRef.current = null;
  };

  const current = photos[index];

  return (
    <>
      <div className="[columns:3_300px] [column-gap:16px] max-[640px]:[columns:2] max-[640px]:[column-gap:10px]">
        {photos.map((photo, photoIndex) => (
          <div
            className="group relative mb-4 inline-block w-full break-inside-avoid align-top max-[640px]:mb-2.5"
            key={photo.file}
          >
            <a
              className="bg-report-page block cursor-zoom-in overflow-hidden rounded-2xl max-[640px]:rounded-xl"
              href={`${IMAGE_BASE}/full/${photo.file}`}
              onClick={(event) => {
                event.preventDefault();
                openPhoto(photoIndex);
              }}
            >
              <Image
                alt={photo.alt}
                className="h-auto w-full transition-transform duration-400 group-hover:scale-[1.03]"
                decoding="async"
                height={photo.height}
                loading="lazy"
                sizes="(max-width: 640px) 50vw, 380px"
                src={`${IMAGE_BASE}/thumb/${photo.file}`}
                unoptimized
                width={photo.width}
              />
            </a>
            <a
              aria-label={tileDownload}
              className="text-report-green absolute right-3 bottom-3 grid size-11 translate-y-1 place-items-center rounded-full bg-white/92 opacity-0 shadow-[0_6px_16px_rgba(0,0,0,.25)] transition-[opacity,transform] group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 [@media(hover:none)]:right-2 [@media(hover:none)]:bottom-2 [@media(hover:none)]:size-[38px] [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
              href={photo.download}
              onClick={() => showThanks(photoIndex, false)}
            >
              <DownloadSimpleIcon className="size-5" />
            </a>
          </div>
        ))}
      </div>

      <dialog
        aria-label={lightbox.label}
        className="fixed inset-0 m-0 hidden h-dvh max-h-none w-screen max-w-none items-center justify-center border-0 bg-[rgba(8,20,14,.96)] p-0 backdrop:bg-transparent open:flex"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePhoto();
          }
        }}
        onClose={() => {
          setIsOpen(false);
          setThanks((state) => (state?.isInDialog ? null : state));
        }}
        onTouchEnd={handleTouchEnd}
        onTouchStart={handleTouchStart}
        ref={dialogRef}
      >
        <Button
          aria-label={lightbox.close}
          className={cn(lightboxButtonClassName, "top-5 right-5")}
          onClick={closePhoto}
        >
          <CloseIcon className="size-[22px]" />
        </Button>
        <Button
          aria-label={lightbox.previous}
          className={cn(
            lightboxButtonClassName,
            "bottom-3 left-5 min-[641px]:top-1/2 min-[641px]:bottom-auto min-[641px]:-translate-y-1/2",
          )}
          onClick={() => showPhoto(index - 1)}
        >
          <ChevronLeftIcon className="size-[22px]" />
        </Button>
        {isOpen && (
          <Image
            alt={current.alt}
            className="h-auto max-h-[84dvh] w-auto max-w-[min(92vw,1600px)] rounded-xl object-contain"
            height={current.height}
            key={current.file}
            src={`${IMAGE_BASE}/full/${current.file}`}
            unoptimized
            width={current.width}
          />
        )}
        <Button
          aria-label={lightbox.next}
          className={cn(
            lightboxButtonClassName,
            "right-5 bottom-3 min-[641px]:top-1/2 min-[641px]:bottom-auto min-[641px]:-translate-y-1/2",
          )}
          onClick={() => showPhoto(index + 1)}
        >
          <ChevronRightIcon className="size-[22px]" />
        </Button>
        <a
          className="bg-report-yellow text-report-green absolute right-5 bottom-4 inline-flex items-center justify-center gap-2.5 rounded-full px-[22px] py-3.5 text-[15px] leading-none font-semibold transition-all hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(255,187,64,.35)]"
          href={current.download}
          onClick={() => showThanks(index, true)}
        >
          <DownloadSimpleIcon className="size-4" />
          {lightbox.download}
        </a>
        <p className="absolute inset-x-0 bottom-7 text-center text-sm tracking-[.08em] text-white/70 min-[641px]:bottom-[22px]">
          {index + 1} {lightbox.counterOf} {photos.length}
        </p>
        {thanks?.isInDialog && (
          <ReportGalleryThanks
            content={thanksCard}
            onClose={() => setThanks(null)}
            photo={photos[thanks.index]}
            state={thanks}
          />
        )}
      </dialog>

      {thanks && !thanks.isInDialog && (
        <ReportGalleryThanks
          content={thanksCard}
          onClose={() => setThanks(null)}
          photo={photos[thanks.index]}
          state={thanks}
        />
      )}
    </>
  );
};
