import React, { useState } from 'react';
import { Smartphone, Layout, Database, Wrench, Cpu, CheckCircle } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import TiltCard3D from './TiltCard3D';

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('mobile');

  const tabs = [
    { id: 'mobile', label: 'Mobile Engineering', icon: Smartphone },
    { id: 'frontend', label: 'Frontend & UI', icon: Layout },
    { id: 'backend', label: 'Backend & APIs', icon: Database },
    { id: 'devops', label: 'DevOps & Play Store', icon: Wrench },
    { id: 'features', label: 'App Features', icon: Cpu },
  ];

  return (
    <section id="skills" className="py-24 relative bg-grid-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-card text-indigo-700 text-xs font-bold font-mono shadow-md">
            <Cpu className="w-3.5 h-3.5 text-indigo-600" />
            <span>CORE COMPETENCIES & STACK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Technical <span className="text-gradient-primary">Skill Stack</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Engineered cross-platform mobile apps, enterprise web frontends, RESTful backend microservices, and Google Play Store release tracks.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 text-white shadow-lg shadow-indigo-500/20 scale-105'
                    : 'neu-card text-slate-700 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-indigo-600'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="max-w-4xl mx-auto">
          
          {/* Mobile, Frontend, Backend Tabs */}
          {(activeTab === 'mobile' || activeTab === 'frontend' || activeTab === 'backend') && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillsData[activeTab].map((skill, idx) => (
                <TiltCard3D key={idx} intensity={6}>
                  <div className="neu-card p-6 rounded-2xl text-left space-y-3 shadow-md">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-base">{skill.name}</span>
                        <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold neu-inset text-indigo-700 rounded-md">
                          {skill.tag}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-black text-indigo-600">{skill.level}%</span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full neu-inset h-3 rounded-full overflow-hidden p-0.5">
                      <div
                        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          )}

          {/* DevOps & Play Store Tab */}
          {activeTab === 'devops' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillsData.devopsTools.map((tool, idx) => (
                <TiltCard3D key={idx} intensity={6}>
                  <div className="neu-card p-6 rounded-2xl text-left space-y-2 shadow-md">
                    <div className="flex items-center gap-2 text-indigo-600 font-bold text-base">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>{tool.name}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-sans">
                      {tool.desc}
                    </p>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          )}

          {/* App Features Tab */}
          {activeTab === 'features' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {skillsData.appFeatures.map((feat, idx) => (
                <TiltCard3D key={idx} intensity={6}>
                  <div className="neu-card p-4 rounded-2xl flex items-start gap-3 text-left shadow-md">
                    <div className="p-2 rounded-xl neu-inset text-indigo-600 mt-0.5">
                      <Cpu className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-xs sm:text-sm">{feat}</div>
                      <div className="text-[10px] text-emerald-600 font-mono font-bold">Production Ready</div>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
