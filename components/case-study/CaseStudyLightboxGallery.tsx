'use client';

import * as React from 'react';
import Image from 'next/image';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BrowserFrame, ProjectThemeKey } from '@/components/ui/BrowserFrame';
import {
  Image as ImageIcon,
  Maximize2,
  X,
  AlertCircle,
  ZoomIn,
  ZoomOut,
  ExternalLink,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';

export interface CaseStudyGallerySlot {
  id: string;
  title: string;
  category: string;
  description: string;
  src?: string;
  images?: string[];
}

export interface CaseStudyLightboxGalleryProps {
  index?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  projectTitle: string;
  projectTheme?: ProjectThemeKey;
  slots: CaseStudyGallerySlot[];
}

interface FlatSlide {
  slotId: string;
  slotIndex: number;
  imageIndexInSlot: number;
  totalImagesInSlot: number;
  src: string;
  title: string;
  category: string;
  description: string;
}

export function CaseStudyLightboxGallery({
  index = '07',
  eyebrow = 'Screenshots & Gallery',
  title = 'System Interface Gallery',
  description = 'Sanitized application screenshots demonstrating key operational workflows and user interfaces.',
  projectTitle,
  projectTheme = 'default',
  slots,
}: CaseStudyLightboxGalleryProps) {
  // Build flat list of all navigable screenshot slides across all slots
  const slides = React.useMemo<FlatSlide[]>(() => {
    const list: FlatSlide[] = [];
    slots.forEach((slot, sIdx) => {
      const imgs = slot.images && slot.images.length > 0 ? slot.images : slot.src ? [slot.src] : [];
      imgs.forEach((imgSrc, iIdx) => {
        list.push({
          slotId: slot.id,
          slotIndex: sIdx,
          imageIndexInSlot: iIdx,
          totalImagesInSlot: imgs.length,
          src: imgSrc,
          title: slot.title,
          category: slot.category,
          description: slot.description,
        });
      });
    });
    return list;
  }, [slots]);

  const [activeSlideIndex, setActiveSlideIndex] = React.useState<number | null>(null);
  const [zoomScale, setZoomScale] = React.useState<number>(1);

  const triggerRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const lastOpenedSlotIdRef = React.useRef<string | null>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const dialogRef = React.useRef<HTMLDivElement | null>(null);

  const isOpen = activeSlideIndex !== null && Boolean(slides[activeSlideIndex]);
  const currentSlide = activeSlideIndex !== null ? slides[activeSlideIndex] : null;

  const openSlot = (slotId: string) => {
    const firstSlideIdx = slides.findIndex((s) => s.slotId === slotId);
    if (firstSlideIdx !== -1) {
      lastOpenedSlotIdRef.current = slotId;
      setActiveSlideIndex(firstSlideIdx);
      setZoomScale(1);
    }
  };

  const closeLightbox = React.useCallback(() => {
    setActiveSlideIndex(null);
    setZoomScale(1);
    const slotId = lastOpenedSlotIdRef.current;
    if (slotId && triggerRefs.current[slotId]) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[slotId]?.focus();
      });
    }
  }, []);

  const goPrev = React.useCallback(() => {
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + slides.length) % slides.length;
    });
    setZoomScale(1);
  }, [slides.length]);

  const goNext = React.useCallback(() => {
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % slides.length;
    });
    setZoomScale(1);
  }, [slides.length]);

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.35, 2.75));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => Math.max(prev - 0.35, 0.75));
  };

  const handleResetZoom = () => {
    setZoomScale(1);
  };

  // Focus management & Keyboard handling (ESC, ArrowLeft, ArrowRight, Tab trap)
  React.useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeLightbox, goPrev, goNext]);

  return (
    <section
      id="gallery"
      data-project-theme={projectTheme !== 'default' ? projectTheme : undefined}
      className="py-16 md:py-24 border-b border-border/60 bg-muted/25"
    >
      <div className="portfolio-container">
        <SectionHeading
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-8">
          {slots.map((slot) => {
            const imageCount = slot.images?.length || (slot.src ? 1 : 0);
            const hasImage = Boolean(slot.src || (slot.images && slot.images.length > 0));
            const previewSrc = slot.src || slot.images?.[0];

            return (
              <button
                key={slot.id}
                ref={(el) => {
                  triggerRefs.current[slot.id] = el;
                }}
                type="button"
                onClick={() => hasImage && openSlot(slot.id)}
                disabled={!hasImage}
                aria-label={`Open ${slot.title} screenshot in lightbox (${imageCount} ${
                  imageCount === 1 ? 'image' : 'images'
                })`}
                className="group text-left rounded-2xl border border-border/90 bg-card overflow-hidden shadow-xs transition-all duration-300 hover:border-accent/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 flex flex-col justify-between cursor-pointer disabled:cursor-default"
              >
                {/* Browser-Framed Thumbnail Stage */}
                <div className="w-full p-3 sm:p-4 bg-muted/35 border-b border-border/70">
                  <BrowserFrame
                    title={slot.title}
                    category={slot.category}
                    domainLabel={`${projectTitle.toLowerCase().replace(/\s+/g, '-')} / ${slot.id}`}
                    projectTheme={projectTheme}
                    actionLabel={
                      imageCount > 1 ? `View ${imageCount} Screens` : 'Inspect Fullscreen'
                    }
                    className="min-h-0!"
                  >
                    {previewSrc ? (
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border/80 bg-card shadow-2xs">
                        <Image
                          src={previewSrc}
                          alt={`${projectTitle} — ${slot.title} (${slot.category})`}
                          width={1280}
                          height={720}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        />

                        {/* Multi-image count pill */}
                        {imageCount > 1 && (
                          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-card/90 backdrop-blur-xs border border-border text-[11px] font-mono font-semibold text-foreground shadow-xs">
                            <Layers className="w-3 h-3 text-accent" aria-hidden="true" />
                            <span>{imageCount} Screens</span>
                          </span>
                        )}

                        {/* Hover inspection prompt */}
                        <div className="absolute inset-0 bg-background/45 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-card text-foreground text-xs font-semibold border border-border shadow-md">
                            <Maximize2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                            <span>Open Interactive Lightbox</span>
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-video w-full rounded-xl bg-muted/50 border border-border flex flex-col items-center justify-center p-6 text-center">
                        <ImageIcon className="w-8 h-8 text-accent mb-2" aria-hidden="true" />
                        <span className="text-xs font-semibold text-foreground block">
                          {slot.title}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-500 mt-1">
                          <AlertCircle className="w-3 h-3" aria-hidden="true" />
                          <span>Screenshot Slot</span>
                        </span>
                      </div>
                    )}
                  </BrowserFrame>
                </div>

                {/* Readable Caption & Description Footer */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-semibold text-accent uppercase tracking-wider">
                        {slot.category}
                      </span>
                      {imageCount > 0 && (
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {imageCount} {imageCount === 1 ? 'view' : 'views'}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight group-hover:text-accent transition-colors">
                      {slot.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {slot.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox Dialog */}
      {isOpen && currentSlide && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-slide-title"
          aria-describedby="lightbox-slide-description"
          className="fixed inset-0 z-70 flex flex-col justify-between p-3 sm:p-6 bg-black/92 backdrop-blur-md animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Top Bar: Title, Counter, Zoom & Close Controls */}
          <div
            className="w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 py-3 px-4 sm:px-5 rounded-2xl bg-neutral-900/95 border border-neutral-800 text-white z-20 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex-1 pr-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                  {currentSlide.category}
                </span>
                <span className="text-neutral-600" aria-hidden="true">
                  &bull;
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  Slide {(activeSlideIndex ?? 0) + 1} of {slides.length}
                  {currentSlide.totalImagesInSlot > 1
                    ? ` (Screen ${currentSlide.imageIndexInSlot + 1}/${currentSlide.totalImagesInSlot})`
                    : ''}
                </span>
              </div>
              <h3 id="lightbox-slide-title" className="text-sm sm:text-base font-bold truncate mt-0.5">
                {currentSlide.title}
              </h3>
            </div>

            {/* Action & Zoom Controls */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Prev / Next Buttons */}
              {slides.length > 1 && (
                <div className="flex items-center gap-1 bg-neutral-800 p-1 rounded-xl border border-neutral-700">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="p-1.5 rounded-lg hover:bg-neutral-700 text-neutral-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    aria-label="Previous screenshot (Left Arrow)"
                    title="Previous screenshot (←)"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="p-1.5 rounded-lg hover:bg-neutral-700 text-neutral-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    aria-label="Next screenshot (Right Arrow)"
                    title="Next screenshot (→)"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Zoom Controls */}
              <div className="hidden sm:flex items-center gap-1 bg-neutral-800 p-1 rounded-xl border border-neutral-700">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoomScale <= 0.75}
                  className="p-1.5 rounded-lg hover:bg-neutral-700 disabled:opacity-40 text-neutral-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  aria-label="Zoom out"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono px-2 text-neutral-300 min-w-[3.5rem] text-center">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoomScale >= 2.75}
                  className="p-1.5 rounded-lg hover:bg-neutral-700 disabled:opacity-40 text-neutral-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  aria-label="Zoom in"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                {zoomScale !== 1 && (
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    className="p-1.5 rounded-lg hover:bg-neutral-700 text-neutral-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    aria-label="Reset zoom"
                    title="Reset Zoom"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Open Original */}
              <a
                href={currentSlide.src}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white border border-neutral-700 transition-colors inline-flex items-center gap-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                aria-label="Open original image in new tab"
                title="Open original image in new tab"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden md:inline">Original</span>
              </a>

              {/* Visible Close Button */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                aria-label="Close lightbox (Escape)"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Center Image Stage with Side Prev/Next Arrows */}
          <div
            className="relative flex-1 w-full max-w-6xl mx-auto flex items-center justify-center my-2 overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {slides.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                className="hidden lg:inline-flex absolute left-2 z-20 p-3 rounded-full bg-neutral-900/85 hover:bg-neutral-800 text-white border border-neutral-700 shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentSlide.src}
              alt={`${projectTitle} — ${currentSlide.title} (${currentSlide.category})`}
              style={{ transform: `scale(${zoomScale})` }}
              className="max-h-[72vh] max-w-[92vw] object-contain rounded-xl shadow-2xl transition-transform duration-200 cursor-zoom-in"
              onClick={handleZoomIn}
            />

            {slides.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                className="hidden lg:inline-flex absolute right-2 z-20 p-3 rounded-full bg-neutral-900/85 hover:bg-neutral-800 text-white border border-neutral-700 shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Bottom Caption & Thumbnail Strip */}
          <div
            className="w-full max-w-6xl mx-auto py-3 px-4 sm:px-5 rounded-2xl bg-neutral-900/95 border border-neutral-800 text-neutral-300 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p id="lightbox-slide-description" className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                {currentSlide.description}
              </p>
              <span className="font-mono text-[11px] text-neutral-400 shrink-0">
                Use &larr; / &rarr; arrows to navigate &bull; Esc to close
              </span>
            </div>

            {/* Quick Slide Indicator Pills */}
            {slides.length > 1 && (
              <div className="mt-3 pt-2.5 border-t border-neutral-800 flex items-center gap-1.5 overflow-x-auto pb-1">
                {slides.map((slide, sIdx) => {
                  const isCurrent = sIdx === activeSlideIndex;
                  return (
                    <button
                      key={`${slide.slotId}-${slide.imageIndexInSlot}`}
                      type="button"
                      onClick={() => {
                        setActiveSlideIndex(sIdx);
                        setZoomScale(1);
                      }}
                      className={`px-2.5 py-1 rounded-lg font-mono text-[11px] shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        isCurrent
                          ? 'bg-blue-600 text-white font-semibold'
                          : 'bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700'
                      }`}
                      aria-label={`Go to slide ${sIdx + 1}: ${slide.title}`}
                      aria-current={isCurrent ? 'true' : undefined}
                    >
                      {sIdx + 1}. {slide.title.replace(/^\d+\.\s*/, '')}
                      {slide.totalImagesInSlot > 1 ? ` (${slide.imageIndexInSlot + 1})` : ''}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

