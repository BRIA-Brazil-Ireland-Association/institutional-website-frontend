"use client";

import CheckIcon from "@/components/Icons/CheckIcon";
import CloseIcon from "@/components/Icons/CloseIcon";
import CopyIcon from "@/components/Icons/CopyIcon";
import DownloadSimpleIcon from "@/components/Icons/DownloadSimpleIcon";
import EnvelopeIcon from "@/components/Icons/EnvelopeIcon";
import FacebookIcon from "@/components/Icons/FacebookIcon";
import LinkSimpleIcon from "@/components/Icons/LinkSimpleIcon";
import LinkedinIcon from "@/components/Icons/LinkedinIcon";
import WhatsappIcon from "@/components/Icons/WhatsappIcon";
import { GalleryLightbox } from "@/components/sections/gallery-lightbox";
import { GalleryPhotoCard } from "@/components/sections/gallery-photo-card";
import { cn } from "@/libs/utils";
import type { ReportGalleryPageContent } from "@/services/report";
import Image from "next/image";
import { useState } from "react";

type ReportGalleryViewerPhoto = {
  alt: string;
  download?: string;
  file: string;
  height: number;
  width: number;
};

type ReportGalleryViewerProps = {
  downloadPrefix?: string;
  imageBase?: string;
  lightbox: ReportGalleryPageContent["lightbox"];
  photos: ReportGalleryViewerPhoto[];
  thanksCard: ReportGalleryPageContent["thanksCard"];
  tileDownload: string;
};

type ThanksState = {
  index: number;
  isInDialog: boolean;
  url: string;
};

const IMAGE_BASE = "/assets/report-2026/gallery/img";
const INSTAGRAM_URL = "https://www.instagram.com/brazil.ireland.association";

const shareClassName =
  "border-report-rule text-[var(--gallery-bg,#084727)] hover:border-[var(--gallery-mid,#009a54)] hover:bg-report-page grid size-9 cursor-pointer place-items-center rounded-full border-[1.5px] bg-white transition-colors";

const ReportGalleryThanks = ({
  content,
  imageBase,
  onClose,
  photo,
  state,
}: {
  content: ReportGalleryPageContent["thanksCard"];
  imageBase: string;
  onClose: () => void;
  photo: ReportGalleryViewerPhoto;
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
        src={`${imageBase}/thumb/${photo.file}`}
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
            className="font-semibold text-[var(--gallery-bg,#084727)] underline"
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
                "border-[var(--gallery-mid,#009a54)] text-[var(--gallery-mid,#009a54)]",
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
              "grid size-8 flex-none cursor-pointer place-items-center rounded-lg text-[var(--gallery-bg,#084727)]",
              copied === "credit" && "text-[var(--gallery-mid,#009a54)]",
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
  downloadPrefix,
  imageBase = IMAGE_BASE,
  lightbox,
  photos,
  thanksCard,
  tileDownload,
}: ReportGalleryViewerProps) => {
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [thanks, setThanks] = useState<ThanksState | null>(null);

  const lightboxPhotos = photos.map((photo) => ({
    alt: photo.alt,
    height: photo.height,
    src: `${imageBase}/full/${photo.file}`,
    width: photo.width,
  }));

  const getDownloadProps = (photo: ReportGalleryViewerPhoto) =>
    downloadPrefix
      ? {
          download: `${downloadPrefix}${photo.file}`,
          href: `${imageBase}/full/${photo.file}`,
        }
      : { href: photo.download };

  const openPhoto = (next: number) => {
    setIndex(next);
    setIsOpen(true);
  };

  const closePhoto = () => {
    setIsOpen(false);
    setThanks((state) => (state?.isInDialog ? null : state));
  };

  const showThanks = (next: number, isInDialog: boolean) => {
    setThanks({
      index: next,
      isInDialog,
      url: window.location.href.split("#")[0],
    });
  };

  const current = photos[index];

  return (
    <>
      <div className="[columns:3_300px] [column-gap:16px] max-[640px]:[columns:2] max-[640px]:[column-gap:10px]">
        {photos.map((photo, photoIndex) => (
          <GalleryPhotoCard
            alt={photo.alt}
            className="mb-4 inline-block w-full break-inside-avoid align-top max-[640px]:mb-2.5"
            height={photo.height}
            href={`${imageBase}/full/${photo.file}`}
            isUnoptimized
            key={photo.file}
            onOpen={() => openPhoto(photoIndex)}
            sizes="(max-width: 640px) 50vw, 380px"
            src={`${imageBase}/thumb/${photo.file}`}
            width={photo.width}
          >
            <a
              aria-label={tileDownload}
              className="absolute right-3 bottom-3 grid size-11 translate-y-1 place-items-center rounded-full bg-white/92 text-[var(--gallery-bg,#084727)] opacity-0 shadow-[0_6px_16px_rgba(0,0,0,.25)] transition-[opacity,transform] group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 [@media(hover:none)]:right-2 [@media(hover:none)]:bottom-2 [@media(hover:none)]:size-[38px] [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
              {...getDownloadProps(photo)}
              onClick={() => showThanks(photoIndex, false)}
            >
              <DownloadSimpleIcon className="size-5" />
            </a>
          </GalleryPhotoCard>
        ))}
      </div>

      <GalleryLightbox
        index={index}
        isOpen={isOpen}
        isUnoptimized
        labels={{
          close: lightbox.close,
          counterOf: lightbox.counterOf,
          label: lightbox.label,
          next: lightbox.next,
          previous: lightbox.previous,
        }}
        onClose={closePhoto}
        onIndexChange={setIndex}
        photos={lightboxPhotos}
      >
        <a
          className="absolute right-5 bottom-4 inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--gallery-accent,#ffbb40)] px-[22px] py-3.5 text-[15px] leading-none font-semibold text-[var(--gallery-ink,#084727)] transition-all hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(255,187,64,.35)]"
          {...getDownloadProps(current)}
          onClick={() => showThanks(index, true)}
        >
          <DownloadSimpleIcon className="size-4" />
          {lightbox.download}
        </a>
        {thanks?.isInDialog && (
          <ReportGalleryThanks
            content={thanksCard}
            imageBase={imageBase}
            onClose={() => setThanks(null)}
            photo={photos[thanks.index]}
            state={thanks}
          />
        )}
      </GalleryLightbox>

      {thanks && !thanks.isInDialog && (
        <ReportGalleryThanks
          content={thanksCard}
          imageBase={imageBase}
          onClose={() => setThanks(null)}
          photo={photos[thanks.index]}
          state={thanks}
        />
      )}
    </>
  );
};
