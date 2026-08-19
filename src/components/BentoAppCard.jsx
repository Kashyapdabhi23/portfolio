import React, { useState } from 'react';
import { Maximize2, CheckCircle2, Image as ImageIcon, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function BentoAppCard({ mockupType, title, onOpenLightbox }) {
  const [activeTab, setActiveTab] = useState(0);

  const project = projectsData.find((p) => p.mockupType === mockupType);
  const screenshots = project?.screenshots || [];

  return (
    <div className="relative w-full rounded-3xl border border-slate-200 bg-white p-5 shadow-lg flex flex-col justify-between text-left space-y-4">
      
      {/* Top Controls & Screen Tabs Bar */}
      {screenshots.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {screenshots.map((screen, idx) => {
              // Extract short name for tab label
              const shortLabel = screen.caption.split('—')[0].replace(title, '').replace('Screen', '').trim() || `Screen ${idx + 1}`;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all duration-200 flex-shrink-0 ${
                    activeTab === idx
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {shortLabel || `Tab ${idx + 1}`}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => onOpenLightbox && onOpenLightbox(activeTab)}
            className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border border-indigo-200 text-xs font-mono font-bold flex items-center gap-1 flex-shrink-0"
            title="Expand Full HD Screen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">HD View</span>
          </button>
        </div>
      )}

      {/* Screenshot Display Box */}
      <div className="relative w-full h-[420px] bg-slate-900 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
        {screenshots.length > 0 ? (
          <div className="relative w-full h-full">
            <img
              src={screenshots[activeTab].url}
              alt={screenshots[activeTab].caption}
              className="w-full h-full object-cover object-top transition-all duration-300"
            />
            {/* Caption Badge */}
            <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-900/90 text-white border border-slate-800 text-xs font-mono backdrop-blur-md shadow-xl text-center truncate">
              <span className="text-cyan-400 font-bold mr-1.5">[{activeTab + 1}/{screenshots.length}]</span>
              {screenshots[activeTab].caption}
            </div>
          </div>
        ) : (
          <div className="p-6 text-center text-slate-400 space-y-3">
            <ImageIcon className="w-12 h-12 mx-auto text-slate-300 animate-pulse" />
            <div className="text-sm font-extrabold text-slate-700">{title}</div>
            <div className="text-[11px] text-slate-400 font-mono">Real App Screenshots Coming Soon</div>
          </div>
        )}
      </div>

    </div>
  );
}
