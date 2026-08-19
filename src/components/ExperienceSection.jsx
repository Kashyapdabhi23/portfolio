import React from 'react';
import { Briefcase, Award, CheckCircle2, ShieldCheck, Play, Terminal } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import TiltCard3D from './TiltCard3D';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative bg-grid-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-card text-emerald-700 text-xs font-bold font-mono shadow-md">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PROFESSIONAL EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Software Engineering <span className="text-gradient-primary">Experience</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Track record in full-stack mobile engineering, REST API architecture, Play Store publishing, and live production maintenance.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto space-y-12">
          
          {experienceData.map((exp, idx) => (
            <TiltCard3D key={idx} intensity={8}>
              <div className="relative text-left neu-card p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xl">
                
                {/* Verification Ribbon */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200/60">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold mb-2">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{exp.type}</span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900">{exp.role}</h3>
                    <p className="text-base text-indigo-600 font-bold">{exp.company}</p>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xs font-mono text-indigo-600 font-bold neu-inset px-3 py-1.5 rounded-xl">
                      {exp.period}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 font-semibold">📍 {exp.location}</div>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Key Engineering Responsibilities & Impact</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.highlights.map((h, i) => (
                      <div key={i} className="p-3.5 rounded-2xl neu-inset flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-slate-700 leading-relaxed font-medium">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verified Employment Experience Note */}
                <div className="p-4 rounded-2xl neu-card flex items-center justify-between shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl neu-inset text-indigo-600">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Shreeji Fintech Private Limited — Official Work Experience</div>
                      <div className="text-[11px] text-slate-500 font-medium">Authorized Signatory: Darshana Gondaliya (Director & HR) • Issued July 31, 2026</div>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block px-2.5 py-1 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-100 rounded-lg border border-emerald-300">
                    VERIFIED EXPERIENCE
                  </span>
                </div>

              </div>
            </TiltCard3D>
          ))}

          {/* Extra Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            
            {/* Play Store & DevOps Experience Card */}
            <TiltCard3D intensity={6}>
              <div className="neu-card p-6 rounded-3xl space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-indigo-600 font-extrabold text-sm">
                  <Play className="w-4 h-4 text-indigo-600" />
                  <span>Google Play Store & Production Release Track</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>Published and maintained Android applications on Google Play Store.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>Managed Play Store release tracks (Internal, Alpha, Production AAB publishing).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>Live server maintenance, deployment monitoring, and production hotfixes.</span>
                  </li>
                </ul>
              </div>
            </TiltCard3D>

            {/* React Native & State Management Card */}
            <TiltCard3D intensity={6}>
              <div className="neu-card p-6 rounded-3xl space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-indigo-600 font-extrabold text-sm">
                  <Terminal className="w-4 h-4 text-indigo-600" />
                  <span>React Native & Mobile State Management</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>Stack/Tab/Drawer navigation & custom screen parameter passing.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>Global state management using Context API & Redux.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>AsyncStorage local persistence, Axios API handling & Firebase Auth.</span>
                  </li>
                </ul>
              </div>
            </TiltCard3D>

          </div>

        </div>

      </div>
    </section>
  );
}
