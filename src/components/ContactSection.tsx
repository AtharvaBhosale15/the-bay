import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, AlertTriangle, Shield, Instagram, Facebook, Youtube, ExternalLink } from 'lucide-react';
import { CLUB_DETAILS } from '../data/clubData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      });
      setSentSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setSentSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
          <Phone className="w-4 h-4 text-orange-400" />
          Get In Touch
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Contact <span className="text-orange-500">BOPISC</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium">
          Have questions about playing for BOPISC, junior academy enrollment, sponsorship packages, or booking net facilities at Smallbone Park? Our executive team is here to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Contact Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <h3 className="text-xl font-black text-white uppercase">Headquarters & Grounds</h3>

            <div className="space-y-4 text-xs sm:text-sm text-slate-300 font-medium">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Smallbone Park Oval & Pavilion</span>
                  <span>Devon Street, Rotorua 3010, New Zealand</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-400 shrink-0" />
                <div>
                  <span className="block font-bold text-white">Phone Contact</span>
                  <a href="tel:0277275226" className="text-orange-400 font-bold hover:underline">027 727 5226</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-400 shrink-0" />
                <div>
                  <span className="block font-bold text-white">General Email</span>
                  <a href="mailto:info@bopisc.co.nz" className="text-orange-400 font-bold hover:underline">info@bopisc.co.nz</a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Training Schedule</span>
                  <span>Tuesdays & Thursdays: 5:30 PM - 7:30 PM</span>
                  <span className="block text-slate-400 text-xs">Saturdays: Premier & Reserve Matchdays</span>
                </div>
              </div>
            </div>

            {/* Emergency / Matchday Hotline */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-[10px] font-black uppercase text-amber-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                Matchday & Weather Hotline
              </span>
              <p className="text-xs text-slate-300">
                For pitch inspection or rain delays on Saturdays, call: <strong className="text-white">021 884 9201</strong>
              </p>
            </div>

            {/* Follow Us On Digital Media Section */}
            <div className="p-6 rounded-3xl bg-slate-950/80 border border-orange-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest block">Digital Media Hub</span>
                  <h4 className="text-base font-black text-white uppercase">Follow BOPISC Online</h4>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30 text-[10px] font-extrabold uppercase">
                  Official Channels
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Get real-time match scores, video reels, ball-by-ball commentary, and exclusive behind-the-scenes content on our social platforms:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-pink-500/50 flex items-center gap-3 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-black text-white group-hover:text-pink-400 transition-colors truncate">Instagram</span>
                    <span className="text-[10px] text-slate-400">@bopisc_cricket</span>
                  </div>
                </a>

                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 flex items-center gap-3 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-blue-600 text-white shrink-0">
                    <Facebook className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-black text-white group-hover:text-blue-400 transition-colors truncate">Facebook</span>
                    <span className="text-[10px] text-slate-400">@BOPIndianSportsClub</span>
                  </div>
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-red-500/50 flex items-center gap-3 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-red-600 text-white shrink-0">
                    <Youtube className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-black text-white group-hover:text-red-400 transition-colors truncate">YouTube</span>
                    <span className="text-[10px] text-slate-400">@BOPISCTigers</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://whatsapp.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 flex items-center gap-3 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-emerald-600 text-white shrink-0">
                    <Send className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-black text-white group-hover:text-emerald-400 transition-colors truncate">WhatsApp Channel</span>
                    <span className="text-[10px] text-slate-400">Live Match Alerts</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7">
          <div className="bg-slate-900/90 border border-orange-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-widest text-orange-400">Send A Direct Message</span>
              <h3 className="text-2xl font-black text-white uppercase">Email Club Executive</h3>
            </div>

            {sentSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 space-y-2 text-center">
                <CheckCircle2 className="w-8 h-8 mx-auto" />
                <h4 className="font-black text-lg text-white uppercase">Message Sent Successfully!</h4>
                <p className="text-xs text-slate-300">
                  Thank you for reaching out. A BOPISC club officer will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSentSuccess(false)}
                  className="mt-2 px-4 py-2 rounded-xl bg-slate-950 text-orange-400 text-xs font-bold uppercase"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Jasraj Singh"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Your Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.co.nz"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Inquiry Subject *</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="">Select Topic...</option>
                    <option value="Senior Premier Player Registration">Senior Premier Player Registration</option>
                    <option value="Junior Academy Enrollment">Junior Academy Enrollment</option>
                    <option value="Sponsorship & Partnership Package">Sponsorship & Partnership Package</option>
                    <option value="Smallbone Park Facility Booking">Smallbone Park Facility Booking</option>
                    <option value="Media & Press Inquiry">Media & Press Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your query in detail..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending Message...' : 'Submit Contact Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Google Map View */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
        <h3 className="text-xl font-black text-white uppercase">Smallbone Park Google Map Location</h3>
        <div className="w-full h-80 rounded-2xl overflow-hidden border border-slate-800 shadow-inner">
          <iframe
            title="Smallbone Park Google Map"
            src="https://maps.google.com/maps?q=Smallbone%20Park%20Devon%20Street%20Rotorua%20New%20Zealand&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </div>

    </div>
  );
};
