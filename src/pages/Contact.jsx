import React, { useState } from 'react';
import { 
  MapPin, Phone, Mail, Clock, Send, CheckCircle, 
  Globe, ShieldAlert, Sparkles, Building2, Navigation
} from 'lucide-react';
import { collegeInfo } from '../data/collegeData';

export const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Admissions 2026-27',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-[#FFFDF9] dark:bg-[#0E1626] text-gray-800 dark:text-gray-100 min-h-screen">
      
      {/* Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#0F284E] via-[#1B365D] to-[#2563EB] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-black/20 px-3 py-1 rounded-full inline-block mb-3 border border-blue-300/30">
            Campus Helpdesk & Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Contact & Location Details
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-light">
            Connect with our administrative secretariat, admissions counseling desk, examination cell, or visit our campus in Salori, Prayagraj.
          </p>
        </div>
      </section>

      {/* Main Grid: Contact Info & Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Col 1: Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
                Reach Us Directly
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-gray-900 dark:text-white mt-1">
                Institutional Contact Points
              </h2>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm flex items-start gap-3.5 hover:border-[#2563EB] transition">
                <div className="p-2.5 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 flex-shrink-0 border border-blue-200 dark:border-blue-800">
                  <MapPin size={20} className="text-[#2563EB]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Campus Address
                  </h3>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
                    {collegeInfo.name}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5 leading-relaxed">
                    Salori–Govindpur Link Road, Prayagraj (Allahabad), Uttar Pradesh, PIN - 211004, India
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm flex items-start gap-3.5 hover:border-[#2563EB] transition">
                <div className="p-2.5 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 flex-shrink-0 border border-blue-200 dark:border-blue-800">
                  <Phone size={20} className="text-[#2563EB]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Telephone Helplines
                  </h3>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
                    +91 (0532) 2544520, +91 (0532) 2544522
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Working Hours: 10:00 AM – 05:00 PM (Monday to Saturday)
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm flex items-start gap-3.5 hover:border-[#2563EB] transition">
                <div className="p-2.5 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 flex-shrink-0 border border-blue-200 dark:border-blue-800">
                  <Mail size={20} className="text-[#2563EB]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Official Email Inquiries
                  </h3>
                  <p className="text-xs font-semibold text-gray-900 dark:text-white mt-1">
                    Principal: <a href="mailto:principal@isdc.ac.in" className="text-[#2563EB] hover:underline">principal@isdc.ac.in</a>
                  </p>
                  <p className="text-xs font-semibold text-gray-900 dark:text-white">
                    Admissions: <a href="mailto:admissions@isdc.ac.in" className="text-[#2563EB] hover:underline">admissions@isdc.ac.in</a>
                  </p>
                  <p className="text-xs font-semibold text-gray-900 dark:text-white">
                    IQAC Cell: <a href="mailto:iqac@isdc.ac.in" className="text-[#2563EB] hover:underline">iqac@isdc.ac.in</a>
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-red-100 text-red-700 flex-shrink-0">
                  <ShieldAlert size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-400">
                    24x7 Anti-Ragging Helpline
                  </h3>
                  <p className="text-xs text-gray-700 dark:text-gray-300 mt-1">
                    Toll-Free: <strong>1800-180-5522</strong> | Chief Proctor: <strong>+91 9415214589</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Online Inquiry Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#111A2E] p-8 rounded-3xl border border-blue-100 dark:border-blue-900/60 shadow-xl">
            <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white mb-1">
              Send an Official Inquiry
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              Our administrative secretariat responds to verified inquiries within 24–48 working hours.
            </p>

            {sent ? (
              <div className="p-8 bg-blue-50 dark:bg-blue-950/40 rounded-2xl border border-blue-200 dark:border-blue-800 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-[#1B365D] dark:text-blue-300 flex items-center justify-center mx-auto">
                  <CheckCircle size={28} />
                </div>
                <h4 className="text-base font-bold text-blue-900 dark:text-blue-200">
                  Message Dispatched Successfully
                </h4>
                <p className="text-xs text-blue-800 dark:text-blue-300 max-w-md mx-auto">
                  Thank you, <strong className="text-gray-900 dark:text-white">{formState.name}</strong>. Your inquiry regarding <strong className="text-[#2563EB]">{formState.subject}</strong> has been logged.
                </p>
                <div className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
                  Ticket: ISDC-INQ-{Math.floor(10000 + Math.random() * 90000)}
                </div>
                <button
                  onClick={() => setSent(false)}
                  className="px-4 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Chandra"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Phone / Mobile *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Inquiry Department / Subject *
                    </label>
                    <select
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden"
                    >
                      <option value="Admissions 2026-27">Admissions & CUET Counseling</option>
                      <option value="Examinations & Marks">Examinations & Marksheets</option>
                      <option value="Faculty & Academics">Faculty & Departmental Matters</option>
                      <option value="Research & Ph.D.">Research & Ph.D. CRET</option>
                      <option value="RTI Inquiry">Right to Information (RTI)</option>
                      <option value="General Support">General Administrative Query</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Your Message / Detailed Question *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide roll number, course name, or exact context..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#1B365D] via-[#2563EB] to-[#E67E22] text-white text-xs font-bold shadow-md hover:shadow-lg transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Send size={14} />
                  <span>Transmit Inquiry to Secretariat</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* Interactive Map & Directions Placeholder */}
      <section className="bg-[#F4F8FC] dark:bg-[#0A192F] py-16 border-t border-blue-200/50 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
              Transit & Commute
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
              Campus Location & Connectivity
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
              Located conveniently in Salori–Govindpur, Prayagraj with seamless access from railway junctions and bus terminals.
            </p>
          </div>

          <div className="bg-white dark:bg-[#111A2E] rounded-3xl overflow-hidden shadow-xl border border-blue-100 dark:border-blue-900/60">
            
            {/* Styled Map Graphic */}
            <div className="relative h-80 sm:h-96 w-full bg-[#0A192F] overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:20px_20px] opacity-25"></div>
              
              <div className="absolute inset-0 opacity-30 flex items-center justify-center">
                <div className="w-[80%] h-0.5 bg-blue-400 transform -rotate-12"></div>
                <div className="w-0.5 h-[80%] bg-blue-400 transform rotate-45"></div>
                <div className="w-96 h-96 rounded-full border border-blue-500/40"></div>
              </div>

              {/* Pin Marker */}
              <div className="relative z-10 text-center animate-bounce">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#1B365D] to-[#2563EB] text-white p-3 shadow-2xl mx-auto flex items-center justify-center border-2 border-white">
                  <Navigation size={28} />
                </div>
                <div className="mt-2 bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-xs font-bold shadow-lg border border-blue-400/50">
                  📍 ISDC Prayagraj Campus (Salori)
                </div>
              </div>

              <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-3 rounded-xl border border-blue-200 dark:border-gray-700 text-[11px] text-gray-700 dark:text-gray-300 shadow-md">
                <strong>Coordinates:</strong> 25.4716° N, 81.8661° E
              </div>
            </div>

            {/* Travel Logistics Matrix */}
            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-gray-600 dark:text-gray-300">
              <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-gray-800/80 border border-blue-100 dark:border-gray-700">
                <strong className="block text-sm font-serif font-bold text-gray-900 dark:text-white mb-1">
                  🚆 Prayag Junction (PRG)
                </strong>
                <span>Approx. 2.5 km • 10 mins by auto-rickshaw / city cab.</span>
              </div>

              <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-gray-800/80 border border-blue-100 dark:border-gray-700">
                <strong className="block text-sm font-serif font-bold text-gray-900 dark:text-white mb-1">
                  🚆 Prayagraj Junction (PRYJ)
                </strong>
                <span>Approx. 6.5 km • 20 mins via Salori-Govindpur Road.</span>
              </div>

              <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-gray-800/80 border border-blue-100 dark:border-gray-700">
                <strong className="block text-sm font-serif font-bold text-gray-900 dark:text-white mb-1">
                  ✈️ Prayagraj Airport (IXD)
                </strong>
                <span>Approx. 16 km • 35 mins via Airport Road & GT Road.</span>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
