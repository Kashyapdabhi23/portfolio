import React, { useState } from 'react';
import { Layers, ChevronRight, X, CheckCircle2, Image as ImageIcon, Maximize2, ChevronLeft, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import SideBySideAppGallery from './SideBySideAppGallery';
import TiltCard3D from './TiltCard3D';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxState, setLightboxState] = useState({ isOpen: false, project: null, slideIndex: 0 });

  const filters = ['All', 'Mobile Apps', 'Full Stack & Mobile', 'Python & Mobile', 'Mobile & AI'];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase().includes(activeFilter.toLowerCase()) || (activeFilter === 'Mobile Apps' && p.category.includes('Mobile')));

  const openLightbox = (project, slideIndex = 0) => {
    setLightboxState({ isOpen: true, project, slideIndex });
  };

  const closeLightbox = () => {
    setLightboxState({ isOpen: false, project: null, slideIndex: 0 });
  };

  const nextLightboxSlide = () => {
    if (lightboxState.project?.screenshots?.length > 0) {
      setLightboxState((prev) => ({
        ...prev,
        slideIndex: (prev.slideIndex + 1) % prev.project.screenshots.length,
      }));
    }
  };

  const prevLightboxSlide = () => {
    if (lightboxState.project?.screenshots?.length > 0) {
      setLightboxState((prev) => ({
        ...prev,
        slideIndex: (prev.slideIndex - 1 + prev.project.screenshots.length) % prev.project.screenshots.length,
      }));
    }
  };

  return (
    <section id="projects" className="py-24 relative bg-grid-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-card text-indigo-700 text-xs font-bold font-mono shadow-md">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>NEUMORPHIC 3D GLASS SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Featured <span className="text-gradient-primary">Live Production Apps</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Enterprise educational platforms, logistics software, financial reporting tools, and AI wellness apps showcased in soft 3D frosted glass cards with 3-screen side-by-side portrait galleries.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-16">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 text-white shadow-lg shadow-indigo-500/20 scale-105'
                  : 'neu-card text-slate-700 hover:text-slate-900'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Neumorphic 3D Glass Feature Showcase Cards */}
        <div className="space-y-16">
          {filteredProjects.map((project) => {
            const hasScreenshots = project.screenshots && project.screenshots.length > 0;
            return (
              <TiltCard3D key={project.id} intensity={8}>
                <div className="neu-card rounded-3xl p-6 sm:p-10 shadow-2xl text-left space-y-8 relative group transition-all duration-300">
                  
                  {/* Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/60 pb-6">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="px-4 py-1.5 text-xs font-mono font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full">
                          {project.badge}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-500 neu-inset px-3 py-1 rounded-full">
                          {project.category}
                        </span>
                        {hasScreenshots && (
                          <span className="px-3 py-1 text-xs font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center gap-1">
                            <ImageIcon className="w-3.5 h-3.5" />
                            <span>{project.screenshots.length} Screenshots Verified</span>
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight pt-2">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-indigo-600 font-mono font-bold">
                        {project.tagline}
                      </p>
                    </div>

                    {hasScreenshots && (
                      <button
                        onClick={() => openLightbox(project, 0)}
                        className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md shadow-indigo-500/20 transition-all"
                      >
                        <Maximize2 className="w-4 h-4" />
                        <span>Full HD Gallery ({project.screenshots.length} Screens)</span>
                      </button>
                    )}
                  </div>

                  {/* 3-Screen Side-by-Side Portrait Showcase */}
                  <SideBySideAppGallery
                    mockupType={project.mockupType}
                    title={project.title}
                    onOpenLightbox={(slideIdx) => openLightbox(project, slideIdx)}
                  />

                  {/* Full Description & Features Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-slate-200/60">
                    <div className="lg:col-span-6 space-y-3">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Overview & Architecture</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        {project.fullDesc}
                      </p>
                    </div>

                    <div className="lg:col-span-6 space-y-3">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Key Features</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {project.features.map((feat, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-slate-800 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/60">
                    <span className="text-xs font-mono font-bold text-slate-400">STACK USED:</span>
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 text-xs font-mono font-bold neu-inset text-indigo-700 rounded-xl">
                        {t}
                      </span>
                    ))}
                  </div>

                </div>
              </TiltCard3D>
            );
          })}
        </div>

      </div>

      {/* Fullscreen HD Lightbox Modal */}
      {lightboxState.isOpen && lightboxState.project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl">
          
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-50 p-3 text-white bg-slate-800 hover:bg-slate-700 rounded-full border border-slate-600 shadow-2xl transition-transform hover:scale-110"
            title="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="w-full max-w-5xl h-[90vh] flex flex-col justify-between items-center relative text-left">
            
            {/* Top Bar */}
            <div className="w-full px-6 py-3 bg-slate-900/90 rounded-2xl border border-slate-800 flex items-center justify-between text-white font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-indigo-400 text-sm">{lightboxState.project.title}</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-300 font-semibold">{lightboxState.project.tagline}</span>
              </div>
              <div className="font-bold text-cyan-400">
                Screen {lightboxState.slideIndex + 1} of {lightboxState.project.screenshots.length}
              </div>
            </div>

            {/* Main High-Res Image Display Container */}
            <div className="relative flex-1 w-full my-4 flex items-center justify-center overflow-hidden">
              
              {/* Prev Slide Arrow */}
              {lightboxState.project.screenshots.length > 1 && (
                <button
                  onClick={prevLightboxSlide}
                  className="absolute left-4 z-40 p-4 rounded-full bg-slate-900/90 text-white border border-slate-700 hover:bg-indigo-600 hover:border-indigo-500 hover:scale-110 transition-all shadow-2xl"
                  title="Previous Screen"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Screenshot Image */}
              <div className="max-h-full max-w-md rounded-3xl border-4 border-slate-800 overflow-hidden shadow-2xl bg-slate-900">
                <img
                  src={lightboxState.project.screenshots[lightboxState.slideIndex]?.url}
                  alt={lightboxState.project.screenshots[lightboxState.slideIndex]?.caption}
                  className="max-h-[70vh] w-auto object-contain mx-auto"
                />
              </div>

              {/* Next Slide Arrow */}
              {lightboxState.project.screenshots.length > 1 && (
                <button
                  onClick={nextLightboxSlide}
                  className="absolute right-4 z-40 p-4 rounded-full bg-slate-900/90 text-white border border-slate-700 hover:bg-indigo-600 hover:border-indigo-500 hover:scale-110 transition-all shadow-2xl"
                  title="Next Screen"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}

            </div>

            {/* Bottom Caption & Thumbnail Strip */}
            <div className="w-full space-y-3">
              <div className="px-6 py-2.5 bg-slate-900/90 rounded-xl border border-slate-800 text-center text-xs font-mono text-cyan-300 font-bold">
                {lightboxState.project.screenshots[lightboxState.slideIndex]?.caption}
              </div>

              {/* Thumbnail Strip */}
              <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
                {lightboxState.project.screenshots.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => setLightboxState((prev) => ({ ...prev, slideIndex: idx }))}
                    className={`w-14 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      lightboxState.slideIndex === idx
                        ? 'border-indigo-500 scale-105 opacity-100'
                        : 'border-slate-800 opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={s.url} alt={s.caption} className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

    </section>
  );
}
