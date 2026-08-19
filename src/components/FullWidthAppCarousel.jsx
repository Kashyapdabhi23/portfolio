import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function FullWidthAppCarousel({ mockupType, title, onOpenLightbox }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const project = projectsData.find((p) => p.mockupType === mockupType);
  const screenshots = project?.screenshots || [];

  const handleNext = () => {
    if (screenshots.length > 0) {
      setCurrentSlide((prev) => (prev + 1) % screenshots.length);
    }
  };

  const handlePrev = () => {
    if (screenshots.length > 0) {
      setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
    }
  };

  return (
    <div className="w-full space-y-4 select-none">
      
      {/* Large Full-Width Banner Image Box */}
      <div className="relative w-full h-[460px] sm:h-[540px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 group flex items-center justify-center">
        
        {screenshots.length > 0 ? (
          <div className="relative w-full h-full">
            <img
              src={screenshots[currentSlide].url}
              alt={screenshots[currentSlide].caption}
              className="w-full h-full object-cover object-top transition-all duration-500"
            />

            {/* Click-to-Expand Full HD View Trigger */}
            <button
              onClick={() => onOpenLightbox && onOpenLightbox(currentSlide)}
              className="absolute top-4 right-4 z-30 px-4 py-2 rounded-xl bg-slate-900/85 text-white border border-white/20 backdrop-blur-md opacity-90 group-hover:opacity-100 hover:scale-105 transition-all shadow-xl flex items-center gap-2 text-xs font-mono font-bold"
              title="Expand Full HD Screen"
            >
              <Maximize2 className="w-4 h-4 text-cyan-400" />
              <span>Full HD Zoom</span>
            </button>

            {/* Current Caption & Slide Counter Overlay */}
            <div className="absolute bottom-4 left-4 right-4 z-30 p-3 rounded-2xl bg-slate-900/90 text-white border border-slate-800 text-xs font-mono backdrop-blur-md shadow-2xl flex items-center justify-between">
              <span className="text-cyan-400 font-bold">Screen {currentSlide + 1} of {screenshots.length}</span>
              <span className="truncate max-w-xs sm:max-w-md font-semibold">{screenshots[currentSlide].caption}</span>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center text-slate-400 space-y-3">
            <ImageIcon className="w-14 h-14 mx-auto text-slate-300 animate-pulse" />
            <div className="text-base font-extrabold text-slate-700">{title}</div>
            <div className="text-xs text-slate-400 font-mono">Real App Screenshots Coming Soon</div>
          </div>
        )}

        {/* Next/Prev Navigation Arrows */}
        {screenshots.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 z-30 p-3.5 rounded-full bg-slate-900/85 text-white border border-slate-700 hover:bg-indigo-600 hover:border-indigo-500 hover:scale-110 transition-all shadow-2xl backdrop-blur-md"
              title="Previous Screenshot"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 z-30 p-3.5 rounded-full bg-slate-900/85 text-white border border-slate-700 hover:bg-indigo-600 hover:border-indigo-500 hover:scale-110 transition-all shadow-2xl backdrop-blur-md"
              title="Next Screenshot"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

      </div>

      {/* Thumbnail Bar Strip Below Banner */}
      {screenshots.length > 0 && (
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 px-2">
          {screenshots.map((screen, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`relative h-16 w-24 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 bg-slate-900 ${
                currentSlide === idx
                  ? 'border-indigo-600 scale-105 shadow-md opacity-100'
                  : 'border-slate-200 opacity-60 hover:opacity-100'
              }`}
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
