import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function AppImageCard({ mockupType, title, onOpenLightbox }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const project = projectsData.find((p) => p.mockupType === mockupType);
  const screenshots = project?.screenshots || [];

  const handleNext = (e) => {
    e?.stopPropagation();
    if (screenshots.length > 0) {
      setCurrentSlide((prev) => (prev + 1) % screenshots.length);
    }
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (screenshots.length > 0) {
      setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-sm rounded-3xl border border-slate-200 bg-white shadow-xl overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:border-indigo-300">
      
      {/* Screenshot Image Container (Frameless) */}
      <div className="relative w-full h-[480px] bg-slate-900 overflow-hidden flex items-center justify-center">
        {screenshots.length > 0 ? (
          <div className="relative w-full h-full">
            <img
              src={screenshots[currentSlide].url}
              alt={screenshots[currentSlide].caption}
              className="w-full h-full object-cover object-top transition-all duration-500"
            />

            {/* Click to Enlarge / Lightbox Trigger */}
            <button
              onClick={() => onOpenLightbox && onOpenLightbox(currentSlide)}
              className="absolute top-3 right-3 z-30 p-2.5 rounded-xl bg-slate-900/80 text-white border border-white/20 backdrop-blur-md opacity-90 group-hover:opacity-100 hover:scale-105 transition-all shadow-lg flex items-center gap-1.5 text-xs font-mono font-bold"
              title="Expand HD View"
            >
              <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Full HD</span>
            </button>
          </div>
        ) : (
          <div className="p-6 text-center text-slate-400 space-y-3">
            <ImageIcon className="w-12 h-12 mx-auto text-slate-300 animate-pulse" />
            <div className="text-sm font-extrabold text-slate-700">{title}</div>
            <div className="text-[11px] text-slate-400 font-mono">App Screenshots Coming Soon</div>
          </div>
        )}

        {/* Carousel Prev/Next Arrow Buttons */}
        {screenshots.length > 1 && (
          <div className="absolute inset-0 z-30 opacity-90 group-hover:opacity-100 transition-opacity flex items-center justify-between px-3 pointer-events-none">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-slate-900/85 text-white border border-slate-700/80 pointer-events-auto hover:bg-indigo-600 hover:border-indigo-500 hover:scale-110 transition-all shadow-lg backdrop-blur-sm"
              title="Previous Screen"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-slate-900/85 text-white border border-slate-700/80 pointer-events-auto hover:bg-indigo-600 hover:border-indigo-500 hover:scale-110 transition-all shadow-lg backdrop-blur-sm"
              title="Next Screen"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Caption Overlay */}
        {screenshots.length > 0 && (
          <div className="absolute bottom-3 left-3 right-3 z-30 p-2.5 rounded-xl bg-slate-900/90 text-white border border-slate-800 text-xs font-mono backdrop-blur-md shadow-xl text-center truncate">
            <span className="text-indigo-400 font-bold mr-1.5">[{currentSlide + 1}/{screenshots.length}]</span>
            {screenshots[currentSlide].caption}
          </div>
        )}
      </div>

      {/* Thumbnail Bar Strip Below Image */}
      {screenshots.length > 0 && (
        <div className="py-2.5 px-4 bg-slate-50 border-t border-slate-200 flex items-center justify-center gap-2">
          {screenshots.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlide(idx);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-8 bg-indigo-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
              title={`Screen ${idx + 1}`}
            />
          ))}
        </div>
      )}

    </div>
  );
}
