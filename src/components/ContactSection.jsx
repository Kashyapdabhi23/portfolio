import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, MessageSquare } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import TiltCard3D from './TiltCard3D';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative bg-grid-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-card text-cyan-700 text-xs font-bold font-mono shadow-md">
            <Mail className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Get In <span className="text-gradient-primary">Touch</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Open for full-time developer opportunities, mobile app projects, and technical collaborations.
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
                    <div className="text-[11px] font-mono font-bold text-slate-400">EMAIL ADDRESS</div>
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

            {/* Quick WhatsApp & Mail Buttons */}
            <div className="pt-2 grid grid-cols-2 gap-3">
              <a
                href="https://wa.me/919372149940"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Chat</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}?subject=Hiring Inquiry for Dabhi Kashyap`}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Send Direct Mail</span>
              </a>
            </div>

          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <TiltCard3D intensity={6}>
              <div className="neu-card p-6 sm:p-8 rounded-3xl shadow-2xl">
                
                {formSubmitted ? (
                  <div className="py-12 text-center space-y-3">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900">Message Sent Successfully!</h3>
                    <p className="text-xs text-slate-500">Thank you for reaching out. Kashyap will respond shortly.</p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-4 px-4 py-2 neu-button text-xs font-bold text-slate-700 rounded-xl"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono font-bold text-slate-500 mb-1">YOUR NAME</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full px-4 py-2.5 rounded-xl neu-inset text-slate-900 text-xs focus:outline-none focus:border-indigo-600"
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
                          className="w-full px-4 py-2.5 rounded-xl neu-inset text-slate-900 text-xs focus:outline-none focus:border-indigo-600"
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
                        className="w-full px-4 py-2.5 rounded-xl neu-inset text-slate-900 text-xs focus:outline-none focus:border-indigo-600"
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
                        className="w-full px-4 py-2.5 rounded-xl neu-inset text-slate-900 text-xs focus:outline-none focus:border-indigo-600 resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 text-white font-extrabold text-xs tracking-wide shadow-lg hover:opacity-95 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE</span>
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
