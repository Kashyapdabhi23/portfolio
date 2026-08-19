import React from 'react';
import { GraduationCap, Award, Globe2, Star, CheckCircle2 } from 'lucide-react';
import { educationData, certificationsData, languagesData } from '../data/portfolioData';
import TiltCard3D from './TiltCard3D';

export default function EducationSection() {
  return (
    <section id="education" className="py-24 relative bg-grid-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-card text-purple-700 text-xs font-bold font-mono shadow-md">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMICS & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Education & <span className="text-gradient-primary">Certifications</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            High academic distinction backed by official industry certifications from SAP, Edunet Foundation, and Great Learning.
          </p>
        </div>

        {/* Academic Degrees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {educationData.map((edu, idx) => (
            <TiltCard3D key={idx} intensity={8}>
              <div className="neu-card p-7 rounded-3xl text-left space-y-4 shadow-xl relative overflow-hidden">
                
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 text-xs font-mono font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full">
                    {edu.badge}
                  </span>
                  <span className="text-xs font-mono text-indigo-600 font-bold">{edu.year}</span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">{edu.degree}</h3>
                  <p className="text-sm text-indigo-600 font-bold mt-0.5">{edu.institution}</p>
                </div>

                {/* CGPA Box */}
                <div className="p-3 rounded-2xl neu-inset inline-flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-sm font-black font-mono text-indigo-900">{edu.score}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  {edu.details}
                </p>

              </div>
            </TiltCard3D>
          ))}
        </div>

        {/* Certifications & Languages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto text-left">
          
          {/* Official Certifications Card (8 cols) */}
          <div className="lg:col-span-8">
            <TiltCard3D intensity={6}>
              <div className="neu-card p-7 rounded-3xl space-y-5 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
                  <div className="flex items-center gap-2 text-indigo-600 font-extrabold text-base">
                    <Award className="w-5 h-5 text-indigo-600" />
                    <span>Industry Certifications (3 Verified)</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    SAP & EDUNET VERIFIED
                  </span>
                </div>

                <div className="space-y-3">
                  {certificationsData.map((cert, idx) => (
                    <div key={idx} className="p-4 rounded-2xl neu-inset space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-extrabold text-slate-900 text-sm">{cert.title}</span>
                        <span className="text-xs font-mono text-indigo-600 font-bold bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
                          {cert.year}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-slate-500 font-mono font-semibold">
                        <span className="text-indigo-700 font-bold">{cert.issuer}</span>
                        <span>Cert ID: {cert.certId}</span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed font-sans">{cert.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard3D>
          </div>

          {/* Multilingual Support Card (4 cols) */}
          <div className="lg:col-span-4">
            <TiltCard3D intensity={6}>
              <div className="neu-card p-7 rounded-3xl space-y-5 shadow-xl">
                <div className="flex items-center gap-2 text-indigo-600 font-extrabold text-base border-b border-slate-200/60 pb-3">
                  <Globe2 className="w-5 h-5 text-indigo-600" />
                  <span>Languages</span>
                </div>

                <div className="space-y-3">
                  {languagesData.map((lang, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl neu-inset">
                      <div className="font-bold text-slate-900 text-xs sm:text-sm">{lang.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono font-semibold mt-0.5">{lang.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard3D>
          </div>

        </div>

      </div>
    </section>
  );
}
