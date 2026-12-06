import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  FileText,
  Download,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Globe,
  ExternalLink,
} from 'lucide-react';
import { Badge, Button, Card, SectionHeader } from './ui';

const BROCHURES_DATA = [
  {
    id: 'brochure-2025-26',
    title: '2025-26 Brochure - DevOps Club',
    subtitle: 'Annual club brochure featuring tech roadmaps, upcoming events & initiatives',
    edition: '2025-26',
    totalPages: 40,
    fileSize: '9.6 MB',
    pdfUrl: '/brochures/2025-26_Brouchure_Devops_Club.pdf',
    downloadFilename: '2025-26_Brouchure_Devops_Club.pdf',
    thumbnailUrl: '/brochures/covers/thumb_2025_26.webp',
    pagesBaseUrl: '/brochures/pages/2025-26/page_',
  },
  {
    id: 'brochure-2024-25',
    title: 'DevOps Club 2024-25 Annual Magazine',
    subtitle: 'Annual magazine highlighting hackathons, workshops & milestones',
    edition: '2024-25',
    totalPages: 22,
    fileSize: '5.9 MB',
    pdfUrl: '/brochures/DevOps Club 2024-25 annual magazine.pdf',
    downloadFilename: 'DevOps Club 2024-25 annual magazine.pdf',
    thumbnailUrl: '/brochures/covers/thumb_2024_25.webp',
    pagesBaseUrl: '/brochures/pages/2024-25/page_',
  },
];

export const BrochureCard = ({ brochure, onOpen, index = 0 }) => {
  return (
    <Card number={index + 1} className="p-5 sm:p-6 flex flex-col">
      <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start flex-1">
        <button
          type="button"
          onClick={() => onOpen(brochure)}
          className="w-36 sm:w-32 aspect-[1/1.414] bg-surface rounded-control overflow-hidden border border-line cursor-pointer flex-shrink-0 group relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          title={`Click to view ${brochure.title}`}
        >
          <img
            src={brochure.thumbnailUrl}
            alt={brochure.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-ink/10 group-hover:bg-ink/20 transition-colors" />
        </button>

        <div className="text-left w-full flex flex-col justify-between flex-1">
          <div className="pr-8">
            <Badge variant="soft" className="mb-2.5">
              {brochure.edition}
            </Badge>
            <h3
              className="text-display text-lg sm:text-xl text-ink mb-2 line-clamp-2"
              title={brochure.title}
            >
              {brochure.title}
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted mb-3 line-clamp-2 leading-relaxed">
              {brochure.subtitle}
            </p>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-4">
              <span>{brochure.totalPages} Pages</span>
              <span aria-hidden="true">•</span>
              <span>PDF ({brochure.fileSize})</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mt-auto pt-2">
            <Button
              onClick={() => onOpen(brochure)}
              variant="primary"
              size="sm"
              className="w-full"
            >
              <span className="inline-flex items-center gap-1.5">
                <Globe size={14} aria-hidden="true" />
                View
              </span>
            </Button>
            <Button
              href={brochure.pdfUrl}
              download={brochure.downloadFilename}
              variant="outline"
              size="sm"
              className="w-full"
            >
              <span className="inline-flex items-center gap-1.5">
                <Download size={14} aria-hidden="true" />
                Download
              </span>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export const BrochureViewerModal = ({ brochure, onClose }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [loading, setLoading] = useState(true);
  const totalPages = brochure.totalPages || 1;
  const touchStartX = useRef(null);

  useEffect(() => {
    document.body.classList.add('brochure-modal-open');
    const navbar = document.getElementById('main-navbar') || document.querySelector('.sticky.top-0');
    const originalNavbarDisplay = navbar ? navbar.style.display : '';
    if (navbar) {
      navbar.style.display = 'none';
    }
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.classList.remove('brochure-modal-open');
      if (navbar) {
        navbar.style.display = originalNavbarDisplay;
      }
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const nextPage = useCallback(() => {
    if (currentPage < totalPages) {
      setLoading(true);
      setCurrentPage((prev) => prev + 1);
    }
  }, [currentPage, totalPages]);

  const prevPage = useCallback(() => {
    if (currentPage > 1) {
      setLoading(true);
      setCurrentPage((prev) => prev - 1);
    }
  }, [currentPage]);

  const goToPage = useCallback(
    (num) => {
      const valid = Math.max(1, Math.min(num, totalPages));
      if (valid !== currentPage) {
        setLoading(true);
        setCurrentPage(valid);
      }
    },
    [currentPage, totalPages]
  );

  useEffect(() => {
    if (currentPage < totalPages) {
      const nextImg = new Image();
      nextImg.src = `${brochure.pagesBaseUrl}${currentPage + 1}.webp`;
    }
    if (currentPage > 1) {
      const prevImg = new Image();
      prevImg.src = `${brochure.pagesBaseUrl}${currentPage - 1}.webp`;
    }
  }, [currentPage, totalPages, brochure]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevPage();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextPage, prevPage, onClose]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX < -50) nextPage();
    else if (deltaX > 50) prevPage();
    touchStartX.current = null;
  };

  const zoomIn = () => setZoom((z) => Math.min(z + 20, 160));
  const zoomOut = () => setZoom((z) => Math.max(z - 20, 80));
  const resetZoom = () => setZoom(100);

  const currentPageUrl = `${brochure.pagesBaseUrl}${currentPage}.webp`;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={brochure.title}
      className="fixed inset-0 bg-ink/75 backdrop-blur-sm flex justify-center items-center z-[99999] p-2 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-bg rounded-card-lg border border-line shadow-navy-lg w-full h-full max-w-5xl max-h-[95vh] flex flex-col relative overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b border-line bg-bg">
          <div className="flex items-center gap-2.5 truncate pr-2">
            <FileText className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
            <h3 className="text-display text-sm sm:text-base text-ink truncate">
              {brochure.title}
            </h3>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 bg-surface px-3 py-1 rounded-full border border-line">
            <button
              type="button"
              onClick={prevPage}
              disabled={currentPage === 1}
              className="p-1 rounded-full text-ink-muted hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Previous Page (Left Arrow)"
              aria-label="Previous Page"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="font-mono text-xs font-semibold text-ink px-2 tabular-nums">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={nextPage}
              disabled={currentPage === totalPages}
              className="p-1 rounded-full text-ink-muted hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Next Page (Right Arrow)"
              aria-label="Next Page"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden md:flex items-center gap-1 text-ink-muted">
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= 80}
                className="p-1.5 hover:bg-surface rounded-full disabled:opacity-30 cursor-pointer"
                title="Zoom Out"
                aria-label="Zoom Out"
              >
                <ZoomOut size={16} />
              </button>
              <span className="font-mono text-xs font-medium min-w-[3rem] text-center text-ink">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= 160}
                className="p-1.5 hover:bg-surface rounded-full disabled:opacity-30 cursor-pointer"
                title="Zoom In"
                aria-label="Zoom In"
              >
                <ZoomIn size={16} />
              </button>
              {zoom !== 100 && (
                <button
                  type="button"
                  onClick={resetZoom}
                  className="p-1.5 hover:bg-surface rounded-full text-accent cursor-pointer"
                  title="Reset Zoom"
                  aria-label="Reset Zoom"
                >
                  <RotateCcw size={14} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-accent hover:text-on-accent transition-colors cursor-pointer ml-1"
              title="Close Viewer"
              aria-label="Close Viewer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div
          className="flex-1 relative bg-surface overflow-auto flex items-center justify-center p-2 sm:p-4 select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-surface/85 z-10">
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                <p className="text-tagline text-xs text-ink-muted">
                  Loading page {currentPage}...
                </p>
              </div>
            </div>
          )}

          <div
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'center center',
              transition: 'transform 0.2s ease-out',
            }}
            className="relative flex items-center justify-center max-w-full max-h-full"
          >
            <img
              key={currentPageUrl}
              src={currentPageUrl}
              alt={`Page ${currentPage} of ${brochure.title}`}
              onLoad={() => setLoading(false)}
              className="max-h-[calc(90vh-8rem)] max-w-[92vw] sm:max-w-[80vw] object-contain rounded-control shadow-navy-md bg-bg border border-line"
            />
          </div>

          <button
            type="button"
            onClick={prevPage}
            disabled={currentPage === 1}
            aria-label="Previous Page"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg/95 hover:bg-accent hover:text-on-accent text-ink items-center justify-center shadow-navy-md border border-line transition-all disabled:opacity-0 disabled:pointer-events-none cursor-pointer z-20"
            title="Previous Page (Left Arrow)"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={nextPage}
            disabled={currentPage === totalPages}
            aria-label="Next Page"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg/95 hover:bg-accent hover:text-on-accent text-ink items-center justify-center shadow-navy-md border border-line transition-all disabled:opacity-0 disabled:pointer-events-none cursor-pointer z-20"
            title="Next Page (Right Arrow)"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 sm:p-4 border-t border-line bg-bg">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-1 sm:hidden">
              <button
                type="button"
                onClick={prevPage}
                disabled={currentPage === 1}
                aria-label="Previous Page"
                className="p-1.5 rounded-full bg-surface border border-line text-ink disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="font-mono text-xs font-semibold text-ink px-1">
                {currentPage}/{totalPages}
              </span>
              <button
                type="button"
                onClick={nextPage}
                disabled={currentPage === totalPages}
                aria-label="Next Page"
                className="p-1.5 rounded-full bg-surface border border-line text-ink disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2 flex-1 sm:w-44">
              <input
                type="range"
                min={1}
                max={totalPages}
                value={currentPage}
                onChange={(e) => goToPage(parseInt(e.target.value, 10))}
                className="w-full accent-accent cursor-pointer h-1.5 bg-surface-2 rounded-lg appearance-none"
                title="Slide to jump pages"
                aria-label="Jump to page"
              />
            </div>
            <p className="text-tagline text-xs text-ink-muted hidden md:block">
              * Optimized reader loads each page instantly
            </p>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              onClick={() => window.open(brochure.pdfUrl, '_blank')}
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
              title="Open full PDF in new tab"
            >
              <span className="inline-flex items-center gap-1.5">
                <ExternalLink size={14} aria-hidden="true" />
                Open in Tab
              </span>
            </Button>

            <Button
              href={brochure.pdfUrl}
              download={brochure.downloadFilename}
              variant="primary"
              size="sm"
              className="flex-1 sm:flex-none"
            >
              <span className="inline-flex items-center gap-1.5">
                <Download size={14} aria-hidden="true" />
                Download PDF
              </span>
            </Button>

            <Button
              onClick={onClose}
              variant="subtle"
              size="sm"
              className="flex-1 sm:flex-none"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export const BrochuresSection = ({ onOpenBrochure }) => {
  const [selectedBrochure, setSelectedBrochure] = useState(null);

  const handleOpen = (brochure) => {
    if (onOpenBrochure) {
      onOpenBrochure(brochure);
    } else {
      setSelectedBrochure(brochure);
    }
  };

  return (
    <section className="mb-20">
      <SectionHeader
        eyebrow="PUBLICATIONS · 01"
        title={
          <>
            Annual <em className="text-emphasis">Brochure</em>
          </>
        }
        align="center"
      />
      <div className="max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BROCHURES_DATA.map((brochure, index) => (
            <BrochureCard
              key={brochure.id}
              brochure={brochure}
              index={index}
              onOpen={handleOpen}
            />
          ))}
        </div>
        <p className="text-tagline text-xs text-ink-muted mt-4 text-center">
          * Large PDFs load on demand for optimal performance
        </p>
      </div>

      {selectedBrochure && (
        <BrochureViewerModal
          brochure={selectedBrochure}
          onClose={() => setSelectedBrochure(null)}
        />
      )}
    </section>
  );
};

export default BrochuresSection;
