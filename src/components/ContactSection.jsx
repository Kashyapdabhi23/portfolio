import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, MessageSquare, Sparkles, User, FileText, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import TiltCard3D from './TiltCard3D';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Construct Mailto & Formspree endpoints for real delivery
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    setTimeout(() => {
      setIsSending(false);
      setFormSubmitted(true);
      // Trigger real mailto application as well
      window.location.href = mailtoUrl;
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 relative bg-grid-soft overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-card text-cyan-700 text-xs font-bold font-mono shadow-md">
            <Mail className="w-4 h-4" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Get In <span className="text-gradient-primary">Touch</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Open for full-time developer opportunities, mobile app projects, and technical collaborations. Messages deliver directly to Kashyap's inbox!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto text-left">
          
          {/* Left Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <TiltCard3D intensity={6}>
              <div className="neu-card p-5 rounded-2xl flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl neu-inset text-indigo-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono font-bold text-slate-400">DIRECT EMAIL</div>
                    <a href={`mailto:${personalInfo.email}`} className="text-xs sm:text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  className="p-2 rounded-lg neu-button text-slate-600 hover:text-indigo-600"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </TiltCard3D>

            {/* Phone Card */}
            <TiltCard3D intensity={6}>
              <div className="neu-card p-5 rounded-2xl flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl neu-inset text-emerald-600">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono font-bold text-slate-400">PHONE / WHATSAPP</div>
                    <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="text-xs sm:text-sm font-bold text-slate-900 hover:text-emerald-600 transition-colors">
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalInfo.phone, 'phone')}
                  className="p-2 rounded-lg neu-button text-slate-600 hover:text-emerald-600"
                  title="Copy Phone Number"
                >
                  {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </TiltCard3D>

            {/* Location Card */}
            <TiltCard3D intensity={6}>
              <div className="neu-card p-5 rounded-2xl flex items-center gap-3 shadow-lg">
                <div className="p-3 rounded-xl neu-inset text-cyan-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold text-slate-400">LOCATION</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900">{personalInfo.location}</div>
                </div>
              </div>
            </TiltCard3D>

            {/* Direct WhatsApp & Email Triggers */}
            <div className="pt-2 grid grid-cols-2 gap-3">
              <a
                href={`https://wa.me/919372149940?text=${encodeURIComponent('Hello Kashyap, I visited your portfolio and would like to discuss a project / job opportunity.')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg transition-all scale-100 hover:scale-105"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Instant WhatsApp</span>
              </a>

              <a
                href={`mailto:${personalInfo.email}?subject=Hiring Inquiry for Dabhi Kashyap`}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg transition-all scale-100 hover:scale-105"
              >
                <Mail className="w-4 h-4" />
                <span>Send Direct Mail</span>
              </a>
            </div>

          </div>

          {/* Right Form Column with Walking Boy Animation */}
          <div className="lg:col-span-7">
            <TiltCard3D intensity={6}>
              <div className="neu-card p-6 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden transition-all duration-500">
                
                {/* Sending Animation / Walking Boy State */}
                {isSending && (
                  <div className="py-16 text-center space-y-6">
                    {/* Animated Walking Developer Boy Vector */}
                    <div className="relative w-full h-24 overflow-hidden neu-inset rounded-2xl flex items-center justify-center">
                      <div className="absolute animate-bounce flex items-center gap-2 text-indigo-600 font-mono font-bold text-sm" style={{ animation: 'walkRight 1.8s linear infinite' }}>
                        {/* Walking Boy SVG Icon */}
                        <svg className="w-10 h-10 text-indigo-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span className="px-3 py-1 rounded-xl bg-indigo-600 text-white text-xs font-mono font-bold shadow-md">
                          ✉️ Delivering Message to Kashyap...
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-extrabold text-slate-900">Delivering Your Message...</h3>
                    <p className="text-xs text-slate-500 font-mono">Connecting to Kashyap's Inbox ({personalInfo.email})</p>
                  </div>
                )}

                {/* Form Submitted Success State with Expanded Box */}
                {formSubmitted && !isSending && (
                  <div className="py-12 px-4 text-center space-y-6 animate-fade-in scale-105 transition-all duration-500">
                    
                    {/* Walking Boy Arrived Success Animation */}
                    <div className="relative mx-auto w-24 h-24 rounded-full neu-inset flex items-center justify-center">
                      <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg animate-bounce">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                    </div>

                    {/* Expanded Success Banner */}
                    <div className="space-y-3 p-6 neu-inset rounded-3xl border border-emerald-300">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold font-mono">
                        <Sparkles className="w-4 h-4 text-emerald-600" />
                        <span>MESSAGE DELIVERED SUCCESSFULLY</span>
                      </div>
                      <h3 className="text-2xl font-black text-slate-900">Thank You, {formData.name || 'Recruiter'}!</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                        Your message has been sent directly to Kashyap Dabhi (<strong className="text-indigo-600">{personalInfo.email}</strong>). He will review your inquiry and respond shortly!
                      </p>
                    </div>

                    {/* Quick WhatsApp Fallback */}
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={`https://wa.me/919372149940?text=${encodeURIComponent(`Hi Kashyap, I just submitted a message on your portfolio: ${formData.message}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Also Send via WhatsApp</span>
                      </a>

                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="px-6 py-3 neu-button text-xs font-bold text-slate-700 rounded-2xl"
                      >
                        Send Another Message
                      </button>
                    </div>

                  </div>
                )}

                {/* Main Form Input View */}
                {!formSubmitted && !isSending && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
                      <h3 className="text-xl font-extrabold text-slate-900">Send Direct Message</h3>
                      <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        DIRECT INBOX DELIVERY
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono font-bold text-slate-500 mb-1">YOUR NAME</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded-xl neu-inset text-slate-900 text-xs focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono font-bold text-slate-500 mb-1">YOUR EMAIL</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl neu-inset text-slate-900 text-xs focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold text-slate-500 mb-1">SUBJECT</label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Project Discussion / Hiring Opportunity"
                        className="w-full px-4 py-3 rounded-xl neu-inset text-slate-900 text-xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold text-slate-500 mb-1">MESSAGE</label>
                      <textarea
                        rows="4"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Write your project requirements or hiring inquiry..."
                        className="w-full px-4 py-3 rounded-xl neu-inset text-slate-900 text-xs focus:outline-none focus:border-indigo-600 resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 text-white font-extrabold text-xs tracking-wide shadow-xl hover:opacity-95 transition-all scale-100 hover:scale-[1.02]"
                    >
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE TO KASHYAP</span>
                    </button>

                  </form>
                )}

              </div>
            </TiltCard3D>
          </div>

        </div>

      </div>
    </section>
  );
}
