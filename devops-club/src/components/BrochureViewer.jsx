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
    ExternalLink
} from 'lucide-react';

export const BROCHURES_DATA = [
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
        pagesBaseUrl: '/brochures/pages/2025-26/page_'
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
        pagesBaseUrl: '/brochures/pages/2024-25/page_'
    }
];

// --- Clean Brochure Card Matching Website Theme ---
export const BrochureCard = ({ brochure, onOpen }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl border border-slate-100 flex flex-col">
            <div className="p-4 md:p-5 flex flex-col sm:flex-row gap-4 items-center sm:items-start flex-1">
                {/* Real Brochure Cover Thumbnail */}
                <div 
                    onClick={() => onOpen(brochure)}
                    className="w-36 sm:w-32 aspect-[1/1.414] bg-slate-100 rounded-lg overflow-hidden shadow-sm border border-slate-200 cursor-pointer flex-shrink-0 group relative"
                    title={`Click to view ${brochure.title}`}
                >
                    <img
                        src={brochure.thumbnailUrl}
                        alt={brochure.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                </div>

                {/* Content */}
                <div className="text-left w-full flex flex-col justify-between flex-1">
                    <div>
                        <h3 
                            className="text-sm md:text-base font-bold text-orange-500 mb-1 line-clamp-2" 
                            title={brochure.title}
                        >
                            {brochure.title}
                        </h3>
                        <p className="text-[11px] md:text-xs text-slate-500 mb-2 line-clamp-2 leading-relaxed">
                            {brochure.subtitle}
                        </p>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-3">
                            <span className="font-medium text-slate-500">{brochure.totalPages} Pages</span>
                            <span>•</span>
                            <span>PDF ({brochure.fileSize})</span>
                        </div>
                    </div>

                    {/* Actions matching website's styling */}
                    <div className="flex flex-row gap-2 mt-auto pt-2">
                        <button
                            onClick={() => onOpen(brochure)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-slate-700 text-white font-semibold py-2 px-2.5 rounded-lg hover:bg-slate-800 transition-colors text-xs cursor-pointer shadow-sm"
                        >
                            <Globe size={14} />
                            View
                        </button>
                        <a
                            href={brochure.pdfUrl}
                            download={brochure.downloadFilename}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-blue-500 text-white font-semibold py-2 px-2.5 rounded-lg hover:bg-blue-600 transition-colors text-xs shadow-sm"
                        >
                            <Download size={14} />
                            Download
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Clean Brochure Viewer Modal Matching Website UI ---
export const BrochureViewerModal = ({ brochure, onClose }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [zoom, setZoom] = useState(100);
    const [loading, setLoading] = useState(true);
    const totalPages = brochure.totalPages || 1;
    const touchStartX = useRef(null);

    // Body scroll lock & hide navbar so it never overlaps the brochure viewer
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

    // Page navigation
    const nextPage = useCallback(() => {
        if (currentPage < totalPages) {
            setLoading(true);
            setCurrentPage(prev => prev + 1);
        }
    }, [currentPage, totalPages]);

    const prevPage = useCallback(() => {
        if (currentPage > 1) {
            setLoading(true);
            setCurrentPage(prev => prev - 1);
        }
    }, [currentPage]);

    const goToPage = useCallback((num) => {
        const valid = Math.max(1, Math.min(num, totalPages));
        if (valid !== currentPage) {
            setLoading(true);
            setCurrentPage(valid);
        }
    }, [currentPage, totalPages]);

    // Preload adjacent pages for 0ms page turns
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

    // Keyboard navigation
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

    // Touch swipe for mobile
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

    const zoomIn = () => setZoom(z => Math.min(z + 20, 160));
    const zoomOut = () => setZoom(z => Math.max(z - 20, 80));
    const resetZoom = () => setZoom(100);

    const currentPageUrl = `${brochure.pagesBaseUrl}${currentPage}.webp`;

    return createPortal(
        <div 
            className="fixed inset-0 bg-black/80 flex justify-center items-center z-[99999] p-2 sm:p-4"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full h-full max-w-5xl max-h-[95vh] flex flex-col relative overflow-hidden">
                
                {/* --- Modal Header --- */}
                <div className="flex items-center justify-between p-3 sm:p-4 border-b border-slate-200 bg-white">
                    <div className="flex items-center gap-2 truncate pr-2">
                        <FileText className="w-5 h-5 text-orange-500 shrink-0" />
                        <h3 className="text-sm sm:text-base font-bold text-slate-800 truncate">
                            {brochure.title}
                        </h3>
                    </div>

                    {/* Desktop Center Page Controls */}
                    <div className="hidden sm:flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">
                        <button
                            onClick={prevPage}
                            disabled={currentPage === 1}
                            className="p-1 rounded text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                            title="Previous Page (Left Arrow)"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        <span className="text-xs font-semibold text-slate-700 px-2 tabular-nums">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={nextPage}
                            disabled={currentPage === totalPages}
                            className="p-1 rounded text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                            title="Next Page (Right Arrow)"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>

                    {/* Right Controls */}
                    <div className="flex items-center gap-1 sm:gap-2">
                        <div className="hidden md:flex items-center gap-1 text-slate-600">
                            <button
                                onClick={zoomOut}
                                disabled={zoom <= 80}
                                className="p-1.5 hover:bg-slate-100 rounded disabled:opacity-30 cursor-pointer"
                                title="Zoom Out"
                            >
                                <ZoomOut size={16} />
                            </button>
                            <span className="text-xs font-medium min-w-[3rem] text-center text-slate-600">
                                {zoom}%
                            </span>
                            <button
                                onClick={zoomIn}
                                disabled={zoom >= 160}
                                className="p-1.5 hover:bg-slate-100 rounded disabled:opacity-30 cursor-pointer"
                                title="Zoom In"
                            >
                                <ZoomIn size={16} />
                            </button>
                            {zoom !== 100 && (
                                <button
                                    onClick={resetZoom}
                                    className="p-1.5 hover:bg-slate-100 rounded text-orange-500 cursor-pointer"
                                    title="Reset Zoom"
                                >
                                    <RotateCcw size={14} />
                                </button>
                            )}
                        </div>

                        <button 
                            onClick={onClose} 
                            className="text-slate-500 hover:text-slate-800 transition-colors p-1 cursor-pointer ml-1"
                            title="Close Viewer"
                        >
                            <X size={24} />
                        </button>
                    </div>
                </div>

                {/* --- Modal Body (Page Canvas) --- */}
                <div 
                    className="flex-1 relative bg-slate-100 overflow-auto flex items-center justify-center p-2 sm:p-4 select-none"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    {/* Loading State */}
                    {loading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-100/80 z-10">
                            <div className="flex flex-col items-center gap-2">
                                <div className="w-8 h-8 border-3 border-orange-500 border-t-transparent rounded-full animate-spin" />
                                <p className="text-xs text-slate-600 font-medium">Loading page {currentPage}...</p>
                            </div>
                        </div>
                    )}

                    {/* Page Image */}
                    <div 
                        style={{ 
                            transform: `scale(${zoom / 100})`, 
                            transformOrigin: 'center center',
                            transition: 'transform 0.2s ease-out'
                        }}
                        className="relative flex items-center justify-center max-w-full max-h-full"
                    >
                        <img
                            key={currentPageUrl}
                            src={currentPageUrl}
                            alt={`Page ${currentPage} of ${brochure.title}`}
                            onLoad={() => setLoading(false)}
                            className="max-h-[calc(90vh-8rem)] max-w-[92vw] sm:max-w-[80vw] object-contain rounded shadow-lg bg-white border border-slate-200"
                        />
                    </div>

                    {/* Left/Right Floating Navigation on Desktop */}
                    <button
                        onClick={prevPage}
                        disabled={currentPage === 1}
                        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-700 items-center justify-center shadow-lg border border-slate-200 transition-all disabled:opacity-0 disabled:pointer-events-none hover:scale-105 cursor-pointer z-20"
                        title="Previous Page (Left Arrow)"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <button
                        onClick={nextPage}
                        disabled={currentPage === totalPages}
                        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-700 items-center justify-center shadow-lg border border-slate-200 transition-all disabled:opacity-0 disabled:pointer-events-none hover:scale-105 cursor-pointer z-20"
                        title="Next Page (Right Arrow)"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>

                {/* --- Modal Footer --- */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 p-3 sm:p-4 border-t border-slate-200 bg-slate-50">
                    {/* Mobile Page Controls & Slider */}
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="flex items-center gap-1 sm:hidden">
                            <button
                                onClick={prevPage}
                                disabled={currentPage === 1}
                                className="p-1 rounded bg-white border border-slate-200 text-slate-700 disabled:opacity-30"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <span className="text-xs font-semibold text-slate-700 px-1">
                                {currentPage}/{totalPages}
                            </span>
                            <button
                                onClick={nextPage}
                                disabled={currentPage === totalPages}
                                className="p-1 rounded bg-white border border-slate-200 text-slate-700 disabled:opacity-30"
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
                                className="w-full accent-orange-500 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                                title="Slide to jump pages"
                            />
                        </div>
                        <p className="text-xs text-slate-500 hidden md:block">
                            * Optimized reader loads each page instantly
                        </p>
                    </div>

                    {/* Actions matching original buttons */}
                    <div className="flex gap-2 w-full sm:w-auto">
                        <button
                            onClick={() => window.open(brochure.pdfUrl, '_blank')}
                            className="hidden sm:inline-flex items-center justify-center gap-1.5 bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-3.5 rounded-lg hover:bg-slate-100 transition-colors text-xs sm:text-sm cursor-pointer"
                            title="Open full PDF in new tab"
                        >
                            <ExternalLink size={14} />
                            Open in Tab
                        </button>

                        <a
                            href={brochure.pdfUrl}
                            download={brochure.downloadFilename}
                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors text-xs sm:text-sm shadow-sm"
                        >
                            <Download size={15} />
                            Download PDF
                        </a>

                        <button
                            onClick={onClose}
                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-700 transition-colors text-xs sm:text-sm cursor-pointer"
                        >
                            Close
                        </button>
                    </div>
                </div>

            </div>
        </div>,
        document.body
    );
};

// --- Complete Brochures Section matching Events.jsx ---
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
        <>
            <h2 className="text-4xl font-extrabold text-[#2a3f54] drop-shadow-lg mb-8">
                Annual Brochure
            </h2>
            <div className="mb-16 max-w-5xl mx-auto w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    {BROCHURES_DATA.map((brochure) => (
                        <BrochureCard
                            key={brochure.id}
                            brochure={brochure}
                            onOpen={handleOpen}
                        />
                    ))}
                </div>
                <p className="text-xs text-slate-400 mt-3 text-center">
                    * Large PDFs load on demand for optimal performance
                </p>
            </div>

            {selectedBrochure && (
                <BrochureViewerModal
                    brochure={selectedBrochure}
                    onClose={() => setSelectedBrochure(null)}
                />
            )}
        </>
    );
};

export default BrochuresSection;
