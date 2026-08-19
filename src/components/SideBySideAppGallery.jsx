import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon, Pause, Play } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function SideBySideAppGallery({ mockupType, title, onOpenLightbox }) {
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const project = projectsData.find((p) => p.mockupType === mockupType);
  const screenshots = project?.screenshots || [];

  // Automatic Slide Interval (Every 3 seconds)
  useEffect(() => {
    if (isPaused || screenshots.length <= 3) return;

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % screenshots.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [isPaused, screenshots.length]);

  const handleNext = () => {
    if (screenshots.length > 0) {
      setStartIndex((prev) => (prev + 1) % screenshots.length);
    }
  };

  const handlePrev = () => {
    if (screenshots.length > 0) {
      setStartIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
    }
  };

  // Get up to 3 screens starting from startIndex
  const visibleScreenshots = [];
  if (screenshots.length > 0) {
    for (let i = 0; i < Math.min(3, screenshots.length); i++) {
      const idx = (startIndex + i) % screenshots.length;
      visibleScreenshots.push({ ...screenshots[idx], originalIndex: idx });
    }
  }

  return (
    <div
      className="w-full space-y-4 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      
      {/* 3-Screen Side-by-Side Container */}
      <div className="relative w-full p-4 rounded-3xl neu-card shadow-xl overflow-hidden group">
        
        {/* Auto-Slide Indicator Badge */}
        {screenshots.length > 3 && (
          <div className="absolute top-3 right-4 z-30 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 text-white font-mono text-[10px] backdrop-blur-md border border-slate-800 shadow-md">
            {isPaused ? (
              <>
                <Pause className="w-3 h-3 text-amber-400" />
                <span className="text-amber-300 font-bold">PAUSED ON HOVER</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-emerald-400 font-bold">AUTO SLIDING</span>
              </>
            )}
          </div>
        )}

        {screenshots.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center justify-center pt-2">
            {visibleScreenshots.map((screen, idx) => (
              <div
                key={`${screen.originalIndex}-${idx}`}
                onClick={() => onOpenLightbox && onOpenLightbox(screen.originalIndex)}
                className="relative aspect-[9/18.5] w-full max-w-[240px] mx-auto bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-700 cursor-pointer transition-all duration-500 hover:scale-[1.04] hover:shadow-indigo-500/20 group/screen"
              >
                <img
                  src={screen.url}
                  alt={screen.caption}
                  className="w-full h-full object-cover object-top transition-transform duration-700"
                />

                {/* Hover HD Zoom Overlay */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/screen:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/30 flex items-center gap-1.5 shadow-xl">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>HD View</span>
                  </span>
                </div>

                {/* Caption Badge */}
                <div className="absolute bottom-2 left-2 right-2 p-1.5 rounded-xl bg-slate-900/90 text-white text-[10px] font-mono text-center truncate backdrop-blur-md border border-slate-800">
                  <span className="text-cyan-400 font-bold mr-1">[{screen.originalIndex + 1}/{screenshots.length}]</span>
                  {screen.caption.split('—')[0]}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-slate-400 space-y-3">
            <ImageIcon className="w-12 h-12 mx-auto text-slate-300 animate-pulse" />
            <div className="text-sm font-extrabold text-slate-700">{title}</div>
            <div className="text-xs text-slate-400 font-mono">App Screenshots Coming Soon</div>
          </div>
        )}

        {/* Carousel Next/Prev Arrow Buttons */}
        {screenshots.length > 3 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-slate-900/85 text-white border border-slate-700 hover:bg-indigo-600 hover:border-indigo-500 hover:scale-110 transition-all shadow-2xl backdrop-blur-md"
              title="Previous Screens"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-slate-900/85 text-white border border-slate-700 hover:bg-indigo-600 hover:border-indigo-500 hover:scale-110 transition-all shadow-2xl backdrop-blur-md"
              title="Next Screens"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

      </div>

      {/* Thumbnail Bar Strip Below Gallery */}
      {screenshots.length > 0 && (
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 px-2">
          {screenshots.map((screen, idx) => (
            <button
              key={idx}
              onClick={() => setStartIndex(idx)}
              className={`relative h-14 w-10 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 bg-slate-900 ${
                startIndex === idx
                  ? 'border-indigo-600 scale-105 shadow-md opacity-100'
                  : 'border-slate-300 opacity-60 hover:opacity-100'
              }`}
              title={`View from screen ${idx + 1}`}
            >
              <img
                src={screen.url}
                alt={screen.caption}
                className="w-full h-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}

    </div>
  );
}
