"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import { FiArrowUpRight, FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Container from "@/components/layout/Container";
import { OptimizedImage } from "@/components/ui/image";
import { Animate } from "@/components/animations";
import type { FacilitiesGridData, FacilityItem } from "@/template/facilities/types";

export interface FacilitiesGridSectionProps {
  data: FacilitiesGridData;
  className?: string;
  hasIntroAbove?: boolean;
}

export default function FacilitiesGridSection({
  data,
  className = "",
  hasIntroAbove = true,
}: FacilitiesGridSectionProps) {
  const items = data?.items || [];
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openModal = (item: FacilityItem) => {
    setSelectedFacility(item);
    setCurrentImageIndex(0);
  };

  const closeModal = useCallback(() => {
    setSelectedFacility(null);
    setCurrentImageIndex(0);
  }, []);

  // Compute gallery images for the currently selected facility
  const currentImages = useMemo(() => {
    if (!selectedFacility) return [];
    if (selectedFacility.gallery && selectedFacility.gallery.length > 0) {
      return selectedFacility.gallery;
    }
    if (selectedFacility.image) {
      return [selectedFacility.image, "/assets/facilities/facility-hero.jpg"];
    }
    return ["/assets/facilities/facility-hero.jpg"];
  }, [selectedFacility]);

  const handlePrevImage = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setCurrentImageIndex((prev) =>
        prev > 0 ? prev - 1 : currentImages.length - 1
      );
    },
    [currentImages.length]
  );

  const handleNextImage = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setCurrentImageIndex((prev) =>
        prev < currentImages.length - 1 ? prev + 1 : 0
      );
    },
    [currentImages.length]
  );

  // Handle keyboard events (ESC to close, Left/Right arrows to navigate)
  useEffect(() => {
    if (!selectedFacility) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft") {
        handlePrevImage();
      } else if (e.key === "ArrowRight") {
        handleNextImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedFacility, handlePrevImage, handleNextImage, closeModal]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedFacility) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedFacility]);

  if (!items || items.length === 0) {
    return null;
  }

  const spacingClass = className
    ? className
    : hasIntroAbove
      ? "pb-16 sm:pb-20 md:pb-24 pt-0"
      : "py-16 sm:py-20 md:py-24";

  return (
    <section id="facilities-grid" className={`w-full bg-white ${spacingClass} ${className}`}>
      <Container>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8 xl:gap-9">
          {items.map((item, index) => {
            return (
              <Animate
                key={item.id || `facility-${index}`}
                variant="fadeUp"
                delay={0.08 * (index % 3)}
              >
                <div
                  onClick={() => openModal(item)}
                  className="group block h-full cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openModal(item);
                    }
                  }}
                >
                  {/* Facility Image Container */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[10px] sm:rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100/60">
                    <OptimizedImage
                      src={item.image || "/assets/facilities/facility-hero.jpg"}
                      alt={item.imageAlt || item.title || `Facility ${index + 1}`}
                      fill
                      priority={index < 3}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Facility Details */}
                  <div className="mt-4 sm:mt-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-base sm:text-lg font-bold text-dark tracking-tight transition-colors duration-200 group-hover:text-primary">
                        {item.title}
                      </h3>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openModal(item);
                        }}
                        aria-label={`Open modal for ${item.title}`}
                        className="flex items-center justify-center text-dark/70 transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary shrink-0"
                      >
                        <FiArrowUpRight className="h-5 w-5" />
                      </button>
                    </div>

                    {item.description && (
                      <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-muted line-clamp-3">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </Animate>
            );
          })}
        </div>
      </Container>

      {/* Facilities Preview Modal */}
      {mounted &&
        selectedFacility &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 backdrop-blur-xs p-3.5 sm:p-5 md:p-6 animate-in fade-in duration-200"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="relative w-full max-w-2xl sm:max-w-3xl max-h-[90dvh] flex flex-col overflow-y-auto rounded-[16px] sm:rounded-[20px] bg-white p-4 sm:p-6 md:p-7 shadow-2xl transition-all animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 sm:gap-4 sticky top-0 bg-white z-20 pb-2 sm:pb-3 border-b border-gray-100/80 -mx-1 px-1">
                <div className="flex-1 pr-2">
                  <h3 className="text-base sm:text-xl md:text-2xl font-bold text-dark tracking-tight">
                    {selectedFacility.title}
                  </h3>
                  {selectedFacility.description && (
                    <p className="mt-1 text-xs sm:text-[13px] text-muted leading-relaxed max-w-xl">
                      {selectedFacility.description}
                    </p>
                  )}
                </div>

                <button
                  onClick={closeModal}
                  type="button"
                  aria-label="Close modal"
                  className="rounded-full w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-dark transition-colors shrink-0 cursor-pointer"
                >
                  <FiX className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>

              {/* Modal Main Image Display */}
              <div className="relative my-3.5 sm:my-5 w-full aspect-[16/10] overflow-hidden rounded-[12px] sm:rounded-[14px] bg-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-gray-100/60 shrink-0">
                <OptimizedImage
                  key={`${selectedFacility.id || "fac"}-${currentImageIndex}`}
                  src={
                    currentImages[currentImageIndex] ||
                    selectedFacility.image ||
                    "/assets/facilities/facility-hero.jpg"
                  }
                  alt={`${selectedFacility.title} - Photo ${currentImageIndex + 1}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 850px"
                  className="object-cover object-center transition-all duration-300"
                />

                {/* Title overlay on bottom-left of image matching reference design */}
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-5 z-10 pointer-events-none">
                  <span className="font-bold text-white text-sm sm:text-base md:text-lg drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                    {selectedFacility.title}
                  </span>
                </div>
              </div>

              {/* Modal Footer Navigation */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={handlePrevImage}
                  type="button"
                  aria-label="Previous photo"
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[8px] sm:rounded-[10px] border border-gray-200/90 text-dark/70 hover:bg-gray-50 hover:border-gray-300 transition-colors cursor-pointer"
                >
                  <FiChevronLeft className="h-5 w-5" />
                </button>

                <span className="text-xs sm:text-sm font-medium text-muted tracking-widest">
                  {currentImageIndex + 1} / {currentImages.length}
                </span>

                <button
                  onClick={handleNextImage}
                  type="button"
                  aria-label="Next photo"
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[8px] sm:rounded-[10px] border border-gray-200/90 text-dark/70 hover:bg-gray-50 hover:border-gray-300 transition-colors cursor-pointer"
                >
                  <FiChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
