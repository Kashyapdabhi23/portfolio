import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import LiveTerminal from './LiveTerminal';
import TiltCard3D from './TiltCard3D';

export default function Hero({ onOpenResume }) {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % personalInfo.subtitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-grid-soft">
      
      {/* Ambient Gradient Soft Glowing Orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-gradient-to-tr from-indigo-300/30 via-purple-200/30 to-cyan-200/30 rounded-full blur-[130px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Live Availability Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full neu-card text-emerald-700 text-xs font-bold shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Available for Full-Time Developer Roles</span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Hi, I'm <span className="text-gradient-primary">{personalInfo.name}</span>
              </h1>
              
              {/* Dynamic Animated Subtitle */}
              <div className="h-10 flex items-center">
                <p className="text-xl sm:text-2xl font-bold text-indigo-600 font-mono flex items-center gap-2">
                  <span className="text-slate-400">&gt;</span>
                  <span className="transition-all duration-500 ease-in-out">
                    {personalInfo.subtitles[titleIndex]}
                  </span>
                  <span className="w-2 h-6 bg-indigo-600 animate-pulse inline-block"></span>
                </p>
              </div>
            </div>

            {/* Bio Paragraph */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              {personalInfo.summary}
            </p>

            {/* Tech Badges Row */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {['Flutter', 'Android (Kotlin)', 'React Native', 'React.js', 'Django', 'PostgreSQL', 'Firebase', 'Play Console'].map((tech) => (
                <span key={tech} className="px-3.5 py-1.5 text-xs font-mono font-bold neu-card text-indigo-700 rounded-xl">
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="flex items-center gap-2.5 px-7 py-3.5 text-sm font-extrabold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:opacity-95 rounded-2xl transition-all duration-200 shadow-xl shadow-indigo-500/25 group scale-100 hover:scale-105"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-slate-800 neu-card rounded-2xl transition-all duration-200 shadow-md hover:border-indigo-500"
              >
                <Download className="w-4 h-4 text-indigo-600" />
                <span>View Full Resume</span>
              </button>

              <a
                href="#contact"
                className="p-3.5 text-slate-700 hover:text-indigo-600 neu-card rounded-2xl transition-colors shadow-md"
                title="Send Direct Email"
              >
                <Mail className="w-5 h-5 text-indigo-600" />
              </a>
            </div>

            {/* Social Links Bar */}
            <div className="flex items-center gap-4 pt-2 text-xs text-slate-500 font-mono">
              <span className="font-bold text-slate-400">CONNECT:</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-slate-700 hover:text-indigo-600 transition-colors font-semibold">
                <LinkedinIcon className="w-4 h-4 text-indigo-600" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-300">•</span>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-slate-700 hover:text-cyan-600 transition-colors font-semibold">
                <GithubIcon className="w-4 h-4 text-cyan-600" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-300">•</span>
              <span className="text-slate-700">📍 {personalInfo.location}</span>
            </div>

          </div>

          {/* Right Hero Column: Neumorphic 3D Glass Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Interactive 3D Neumorphic Profile Card */}
            <TiltCard3D intensity={12}>
              <div className="neu-card p-6 sm:p-7 rounded-3xl space-y-5 text-left shadow-2xl">
                
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 p-[2px] shadow-md flex-shrink-0">
                    <div className="w-full h-full bg-[#EBF1F6] rounded-[14px] flex items-center justify-center font-black text-2xl text-indigo-600">
                      KD
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{personalInfo.name}</h3>
                    <p className="text-xs text-indigo-600 font-mono font-bold">{personalInfo.title} (MCA)</p>
                    <div className="flex items-center gap-1 mt-1 text-[11px] text-emerald-600 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Shreeji Fintech Experience Verified</span>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-200" />

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {personalInfo.highlights.map((h, i) => (
                    <div key={i} className="p-3.5 rounded-2xl neu-inset">
                      <div className="text-base font-black text-slate-900 font-mono">{h.value}</div>
                      <div className="text-[11px] text-slate-500 font-semibold">{h.label}</div>
                    </div>
                  ))}
                </div>

              </div>
            </TiltCard3D>

            {/* Live Terminal Widget wrapped in Neumorphic 3D */}
            <TiltCard3D intensity={8}>
              <LiveTerminal />
            </TiltCard3D>

          </div>

        </div>
      </div>
    </section>
  );
}
