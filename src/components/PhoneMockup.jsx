import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function PhoneMockup({ mockupType, title, onOpenLightbox }) {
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
    <div className="relative mx-auto w-full max-w-[310px] h-[610px] bg-slate-900 rounded-[48px] border-[10px] border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between select-none group transition-all duration-300 hover:shadow-indigo-500/20 hover:border-slate-700">
      
      {/* Top Dynamic Island / Speaker Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-6 bg-slate-900 rounded-b-2xl z-40 flex items-center justify-center border-b border-slate-800/80">
        <div className="w-12 h-1.5 bg-slate-800 rounded-full flex items-center justify-center">
          <div className="w-3 h-1 bg-slate-950 rounded-full"></div>
        </div>
      </div>

      {/* Glossy Glass Reflection Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none z-30"></div>

      {/* Screen Area */}
      <div className="relative flex-1 w-full h-full overflow-hidden bg-slate-950 flex items-center justify-center">
        {screenshots.length > 0 ? (
          <div className="relative w-full h-full">
            <img
              src={screenshots[currentSlide].url}
              alt={screenshots[currentSlide].caption}
              className="w-full h-full object-cover object-top transition-all duration-500"
            />

            {/* Click to Enlarge / Lightbox Floating Trigger */}
            <button
              onClick={() => onOpenLightbox && onOpenLightbox(currentSlide)}
              className="absolute top-8 right-3 z-30 p-2.5 rounded-xl bg-slate-900/80 text-white border border-white/20 backdrop-blur-md opacity-90 group-hover:opacity-100 hover:scale-110 transition-all shadow-lg flex items-center gap-1.5 text-[10px] font-mono font-bold"
              title="Expand Fullscreen HD View"
            >
              <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">HD View</span>
            </button>
          </div>
        ) : (
          <div className="p-6 text-center text-slate-400 space-y-3">
            <ImageIcon className="w-12 h-12 mx-auto text-slate-300 animate-pulse" />
            <div className="text-sm font-extrabold text-slate-700">{title}</div>
            <div className="text-[11px] text-slate-400 font-mono">App Screens Preview</div>
          </div>
        )}

        {/* Carousel Arrow Controls Overlay */}
        {screenshots.length > 1 && (
          <div className="absolute inset-0 z-30 opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-between px-2 pointer-events-none">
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

        {/* Current Caption Badge Overlay */}
        {screenshots.length > 0 && (
          <div className="absolute bottom-4 left-3 right-3 z-30 p-2 rounded-xl bg-slate-900/90 text-white border border-slate-800 text-[10px] font-mono backdrop-blur-md shadow-xl text-center truncate">
            <span className="text-cyan-400 font-bold mr-1">[{currentSlide + 1}/{screenshots.length}]</span>
            {screenshots[currentSlide].caption}
          </div>
        )}
      </div>

      {/* Thumbnail Bar Indicator at Bottom */}
      {screenshots.length > 0 && (
        <div className="py-2 px-3 bg-slate-950 border-t border-slate-800 flex items-center justify-center gap-1.5 z-40">
          {screenshots.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlide(idx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-6 bg-indigo-500' : 'w-1.5 bg-slate-700 hover:bg-slate-500'
              }`}
              title={`Go to screen ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* Home Indicator Line */}
      <div className="pb-2 pt-0.5 px-4 bg-slate-950 flex justify-center z-40">
        <div className="w-28 h-1 bg-slate-800 rounded-full"></div>
      </div>

    </div>
  );
}
