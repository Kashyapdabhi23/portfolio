import React from 'react';
import { X, Printer } from 'lucide-react';
import { personalInfo, skillsData, projectsData, experienceData, educationData, certificationsData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white print:static">
      
      {/* Modal Container */}
      <div className="relative card-light w-full max-w-4xl max-h-[92vh] overflow-y-auto p-6 sm:p-10 rounded-3xl border border-slate-300 shadow-2xl bg-white text-left print:max-w-none print:h-auto print:border-none print:shadow-none print:bg-white print:text-black">
        
        {/* Top Control Bar (Hidden when printing) */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-200 print:hidden">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 text-xs font-mono font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full">
              DOCUMENT VIEW
            </span>
            <span className="text-xs text-slate-500 font-medium">Official Resume Preview</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 bg-slate-100 rounded-full border border-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formatted Resume Body */}
        <div className="space-y-6 print:text-black text-slate-900">
          
          {/* Header */}
          <div className="text-center space-y-1 pb-4 border-b border-slate-200 print:border-gray-300">
            <h1 className="text-3xl font-extrabold text-slate-900 print:text-black tracking-wide">{personalInfo.name.toUpperCase()}</h1>
            <p className="text-sm font-bold text-indigo-600 print:text-gray-800 font-mono">
              {personalInfo.title} | Flutter • Android (Kotlin) • React Native • Django/Flask
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 print:text-gray-700 font-mono pt-1">
              <span>{personalInfo.location}</span>
              <span>|</span>
              <span>{personalInfo.phone}</span>
              <span>|</span>
              <span>{personalInfo.email}</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-1.5">
            <h2 className="text-sm font-bold text-indigo-600 print:text-black uppercase tracking-wider border-b border-slate-200 print:border-gray-400 pb-1">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-xs text-slate-700 print:text-gray-800 leading-relaxed">
              {personalInfo.summary}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-indigo-600 print:text-black uppercase tracking-wider border-b border-slate-200 print:border-gray-400 pb-1">
              TECHNICAL SKILLS
            </h2>
            <div className="text-xs space-y-1 text-slate-700 print:text-gray-800">
              <div><strong className="text-slate-900 print:text-black">Mobile Development:</strong> Flutter, Dart, Kotlin, Java, React Native, Jetpack Compose</div>
              <div><strong className="text-slate-900 print:text-black">Frontend / UI:</strong> React.js, Redux, HTML, CSS, JavaScript, Figma</div>
              <div><strong className="text-slate-900 print:text-black">Backend & APIs:</strong> Django, Flask, REST API design & integration</div>
              <div><strong className="text-slate-900 print:text-black">Database:</strong> PostgreSQL, SQL Server, Firebase / Firestore</div>
              <div><strong className="text-slate-900 print:text-black">App Features:</strong> Firebase Authentication, Push Notifications, Payment Gateway Integration, PDF/CSV Export, Multilingual Localization, Voice Commands, Context API</div>
              <div><strong className="text-slate-900 print:text-black">Deployment & DevOps:</strong> Google Play Console (App Deployment, Version Management, Release Management), Server Deployment & Monitoring, Production Bug Fixes, Website Maintenance</div>
              <div><strong className="text-slate-900 print:text-black">Tools:</strong> Git, GitHub, AsyncStorage, Postman</div>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-indigo-600 print:text-black uppercase tracking-wider border-b border-slate-200 print:border-gray-400 pb-1">
              PROFESSIONAL EXPERIENCE
            </h2>
            
            {experienceData.map((exp, idx) => (
              <div key={idx} className="space-y-1 text-xs">
                <div className="flex justify-between font-bold text-slate-900 print:text-black">
                  <span>{exp.role} — {exp.company}</span>
                  <span className="font-mono text-indigo-600 print:text-gray-800">{exp.period}</span>
                </div>
                <div className="text-[11px] text-slate-500 print:text-gray-600 mb-1">{exp.location}</div>
                <ul className="list-disc list-inside space-y-1 text-slate-700 print:text-gray-800 pl-1">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-indigo-600 print:text-black uppercase tracking-wider border-b border-slate-200 print:border-gray-400 pb-1">
              MAJOR PROJECTS
            </h2>

            {projectsData.map((proj) => (
              <div key={proj.id} className="space-y-1 text-xs">
                <div className="font-bold text-slate-900 print:text-black">
                  {proj.title} — <span className="font-normal italic text-slate-600 print:text-gray-700">{proj.tagline}</span>
                </div>
                <div className="text-[11px] text-indigo-600 print:text-gray-600 font-mono">
                  {proj.tech.join(' | ')}
                </div>
                <p className="text-slate-700 print:text-gray-800 leading-relaxed">{proj.fullDesc}</p>
              </div>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-indigo-600 print:text-black uppercase tracking-wider border-b border-slate-200 print:border-gray-400 pb-1">
              EDUCATION & CERTIFICATIONS
            </h2>
            <div className="text-xs space-y-1.5 text-slate-700 print:text-gray-800">
              {educationData.map((edu, i) => (
                <div key={i} className="flex justify-between">
                  <div>
                    <strong className="text-slate-900 print:text-black">{edu.degree}</strong> — {edu.institution}
                  </div>
                  <span className="font-mono text-indigo-600 print:text-gray-800 font-bold">{edu.score}</span>
                </div>
              ))}
              
              <div className="pt-2 space-y-1">
                {certificationsData.map((c, idx) => (
                  <div key={idx}>
                    <strong className="text-slate-900 print:text-black">{c.title}:</strong> {c.issuer} ({c.year})
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
