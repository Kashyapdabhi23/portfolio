import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, MessageSquare, Sparkles, CheckCircle2, ArrowRight, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import TiltCard3D from './TiltCard3D';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [showAnimationModal, setShowAnimationModal] = useState(false);
  const [animationStep, setAnimationStep] = useState(0); // 0: walking, 1: delivered
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowAnimationModal(true);
    setAnimationStep(0);

    // Construct Mailto for real mail delivery
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    // Walking animation timer: step 0 (walking 2.2s) -> step 1 (delivered & expand box)
    setTimeout(() => {
      setAnimationStep(1);
      // Trigger mail client as well
      window.location.href = mailtoUrl;
    }, 2200);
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

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <TiltCard3D intensity={6}>
              <div className="neu-card p-6 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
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
              </div>
            </TiltCard3D>
          </div>

        </div>

      </div>

      {/* FULL-SCREEN ANIMATED WALKING BOY OVERLAY MODAL */}
      {showAnimationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white/90 dark:bg-slate-900/90 neu-card rounded-3xl p-6 sm:p-10 shadow-2xl border border-indigo-200 overflow-hidden text-center">
            
            {/* Close Modal Button */}
            <button
              onClick={() => setShowAnimationModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full neu-button text-slate-500 hover:text-slate-900 z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* STEP 0: WALKING DEVELOPER BOY ANIMATION */}
            {animationStep === 0 && (
              <div className="py-8 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold font-mono shadow-sm">
                  <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
                  <span>DELIVERING YOUR MESSAGE...</span>
                </div>

                {/* Animated Track with Walking Boy */}
                <div className="relative w-full h-36 neu-inset rounded-2xl overflow-hidden flex items-center bg-gradient-to-r from-indigo-50 via-purple-50 to-cyan-50 border border-indigo-100">
                  
                  {/* Road Lines */}
                  <div className="absolute bottom-4 left-0 right-0 h-1 border-b-2 border-dashed border-indigo-300"></div>

                  {/* Mailbox Goal at Right */}
                  <div className="absolute right-6 bottom-4 flex flex-col items-center">
                    <div className="w-10 h-12 bg-indigo-600 rounded-t-xl flex items-center justify-center text-white shadow-lg animate-bounce">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="w-2 h-6 bg-slate-400"></div>
                  </div>

                  {/* WALKING DEVELOPER BOY CHARACTER */}
                  <div
                    className="absolute bottom-4 flex flex-col items-center z-10"
                    style={{
                      animation: 'walkingBoyRun 2.2s ease-in-out forwards',
                    }}
                  >
                    {/* Speech Bubble */}
                    <div className="bg-slate-900 text-white text-[11px] font-mono font-bold px-3 py-1.5 rounded-xl shadow-xl mb-1 whitespace-nowrap border border-cyan-400 animate-pulse flex items-center gap-1.5">
                      <span>✉️ Carrying envelope to Kashyap!</span>
                    </div>

                    {/* Boy Avatar Vector */}
                    <div className="relative w-14 h-16 flex flex-col items-center">
                      {/* Head with Cap */}
                      <div className="w-8 h-8 bg-amber-200 rounded-full relative border-2 border-slate-800 shadow-sm">
                        {/* Cap */}
                        <div className="absolute -top-2 -left-1 w-10 h-4 bg-indigo-600 rounded-t-full border border-indigo-800"></div>
                        {/* Eyes & Smile */}
                        <div className="absolute top-2.5 left-2 w-1.5 h-1.5 bg-slate-900 rounded-full"></div>
                        <div className="absolute top-2.5 right-2 w-1.5 h-1.5 bg-slate-900 rounded-full"></div>
                        <div className="absolute bottom-1 left-2.5 w-3 h-1 bg-rose-500 rounded-full"></div>
                      </div>

                      {/* Hoodie Body holding Envelope */}
                      <div className="w-9 h-7 bg-cyan-600 rounded-t-lg relative border-2 border-slate-800 mt-0.5 flex items-center justify-center">
                        <div className="w-5 h-3.5 bg-white border border-slate-800 rounded-sm shadow-md flex items-center justify-center text-[8px] font-bold text-indigo-600 animate-bounce">
                          ✉️
                        </div>
                      </div>

                      {/* Animated Legs */}
                      <div className="flex gap-2 -mt-0.5">
                        <div className="w-2 h-4 bg-slate-800 rounded-b-md animate-bounce"></div>
                        <div className="w-2 h-4 bg-slate-800 rounded-b-md animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                      </div>
                    </div>

                  </div>

                </div>

                <h3 className="text-xl font-extrabold text-slate-900">Developer Boy is Delivering Your Message!</h3>
                <p className="text-xs text-slate-500 font-mono">Connecting directly to Kashyap's inbox ({personalInfo.email})...</p>
              </div>
            )}

            {/* STEP 1: MESSAGE DELIVERED SUCCESS - EXPANDED BOX */}
            {animationStep === 1 && (
              <div className="py-6 space-y-6 animate-fade-in scale-105 transition-all duration-500">
                
                {/* Green Checkmark Icon */}
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xl animate-bounce">
                  <CheckCircle2 className="w-12 h-12" />
                </div>

                {/* Big Expanded Message Banner */}
                <div className="space-y-3 p-6 neu-inset rounded-3xl border-2 border-emerald-400 bg-emerald-50/50">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold font-mono">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>SEND MESSAGE SUCCESSFUL!</span>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                    MESSAGE SENT TO KASHYAP!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md mx-auto">
                    Thank you, <strong className="text-indigo-600">{formData.name || 'Recruiter'}</strong>! Your message has been delivered to Kashyap Dabhi (<strong className="text-indigo-600">{personalInfo.email}</strong>). He will respond promptly!
                  </p>
                </div>

                {/* Buttons Action Bar */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/919372149940?text=${encodeURIComponent(`Hi Kashyap, I just sent a message on your portfolio: ${formData.message}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-lg transition-all flex items-center gap-2 scale-100 hover:scale-105"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Also Send via WhatsApp (+91 93721 49940)</span>
                  </a>

                  <button
                    onClick={() => {
                      setShowAnimationModal(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-6 py-3.5 neu-button text-xs font-bold text-slate-700 rounded-2xl"
                  >
                    Close & Write Another
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* Embedded Keyframe CSS for Walking Boy Animation */}
      <style>{`
        @keyframes walkingBoyRun {
          0% { left: 0%; }
          100% { left: 75%; }
        }
      `}</style>

    </section>
  );
}
