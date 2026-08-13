import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Download, Send, Phone, Mail, User, BookOpen, GraduationCap } from 'lucide-react';
import { useModals } from '../context/ModalContext';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

export const AdmissionModal = () => {
  const { isAdmissionOpen, closeAdmission } = useModals();
  const [activeTab, setActiveTab] = useState('inquiry');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: 'B.A. (Bachelor of Arts)',
    category: 'CUET-UG',
    message: ''
  });

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2563EB', '#FF6B00', '#BE123C', '#F59E0B']
      });
    } catch (e) {
      console.log('Confetti effect triggered');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    triggerCelebration();
  };

  const handleDownloadProspectus = () => {
    triggerCelebration();
    alert('Thank you! ISDC Official Admissions Prospectus 2026-27 is downloading...');
  };

  if (!isAdmissionOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 20 }}
          transition={{ duration: 0.22 }}
          className="w-full max-w-xl bg-white dark:bg-[#0F172A] rounded-3xl shadow-2xl border border-blue-200 dark:border-blue-900 overflow-hidden relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="bg-gradient-to-r from-[#1E40AF] via-[#2563EB] to-[#EA580C] text-white p-6 relative">
            <button
              onClick={closeAdmission}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-1.5 rounded-full bg-black/20 hover:bg-black/40 transition cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
            <div className="flex items-center gap-2 text-yellow-300 text-xs font-black uppercase tracking-wider mb-1">
              <Sparkles size={15} /> Admissions Desk 2026-27
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-serif text-white">
              Iswar Saran Degree College
            </h2>
            <p className="text-xs text-blue-100 mt-1 font-medium">
              University of Allahabad • CUET-UG, LFAT Law, PGAT & CRET Ph.D.
            </p>

            {/* Toggle Tabs */}
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={() => { setActiveTab('inquiry'); setSubmitted(false); }}
                className={`px-4 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
                  activeTab === 'inquiry'
                    ? 'bg-white text-[#1E40AF] shadow-md'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                Admission Inquiry
              </button>
              <button
                onClick={() => { setActiveTab('prospectus'); setSubmitted(false); }}
                className={`px-4 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
                  activeTab === 'prospectus'
                    ? 'bg-white text-[#1E40AF] shadow-md'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                Download Prospectus
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
                  Application Logged Successfully!
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto font-medium">
                  Thank you, <strong className="text-slate-900 dark:text-white">{formData.name}</strong>. Our admissions counselor will contact you at <strong className="text-[#2563EB]">{formData.phone}</strong> regarding <strong className="text-[#EA580C]">{formData.course}</strong> counseling.
                </p>
                <div className="pt-2">
                  <button
                    onClick={closeAdmission}
                    className="px-6 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-bold shadow-md hover:bg-blue-700 transition"
                  >
                    Done & Return to Website
                  </button>
                </div>
              </div>
            ) : activeTab === 'inquiry' ? (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Candidate Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aditi Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Mobile Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="aditi@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Admission Test Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden font-medium"
                    >
                      <option value="CUET-UG">CUET-UG 2026</option>
                      <option value="LFAT-Law">LFAT 5-Year Law (B.A. LL.B.)</option>
                      <option value="PGAT">AU PGAT 2026</option>
                      <option value="CRET-PhD">CRET Ph.D. Research</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Desired Program of Study *
                  </label>
                  <select
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden font-medium"
                  >
                    <option value="B.A. (Bachelor of Arts)">B.A. (Bachelor of Arts) - 2400 Seats</option>
                    <option value="B.Sc. (Maths/Bio/Stats)">B.Sc. (Maths/Bio/Stats) - 450 Seats</option>
                    <option value="B.Com. (Bachelor of Commerce)">B.Com. (Bachelor of Commerce) - 460 Seats</option>
                    <option value="B.A. LL.B. (5-Year Integrated Law)">B.A. LL.B. (5-Year Integrated Law) - 120 Seats</option>
                    <option value="B.Voc. (Automobile/Software/Food)">B.Voc. Vocational Studies - 150 Seats</option>
                    <option value="M.A. (Humanities)">M.A. (7 Subjects) - 350 Seats</option>
                    <option value="M.Com. (Master of Commerce)">M.Com. (Master of Commerce) - 60 Seats</option>
                    <option value="Ph.D. (Doctoral Research)">Ph.D. Doctoral Research</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Inquiry Message / CUET Score (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter CUET NTA score, 10+2 percentage, or query..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#2563EB] focus:outline-hidden font-medium"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#FF6B00] via-[#EA580C] to-[#BE123C] text-white font-extrabold text-xs shadow-lg hover:shadow-xl hover:brightness-110 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={15} />
                  <span>Submit Admission Inquiry</span>
                </button>
              </form>
            ) : (
              <div className="space-y-4 py-2">
                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-white">
                      General Prospectus 2026-27
                    </h4>
                    <p className="text-xs text-slate-500">
                      Complete fee matrix, subject codes, code of conduct & seats.
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadProspectus}
                    className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-bold shadow hover:bg-blue-700 transition flex items-center gap-1.5"
                  >
                    <Download size={14} /> PDF
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-orange-50 dark:bg-slate-800 border border-orange-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-white">
                      Faculty of Law Brochure
                    </h4>
                    <p className="text-xs text-slate-500">
                      B.A. LL.B. Bar Council curriculum, moot courts, legal clinic.
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadProspectus}
                    className="px-4 py-2 rounded-xl bg-[#FF6B00] text-white text-xs font-bold shadow hover:bg-orange-700 transition flex items-center gap-1.5"
                  >
                    <Download size={14} /> PDF
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-slate-800 border border-rose-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-white">
                      Ph.D. CRET Research Guidelines
                    </h4>
                    <p className="text-xs text-slate-500">
                      Doctoral centers, supervisor allotment & fellowship guidelines.
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadProspectus}
                    className="px-4 py-2 rounded-xl bg-[#BE123C] text-white text-xs font-bold shadow hover:bg-rose-700 transition flex items-center gap-1.5"
                  >
                    <Download size={14} /> PDF
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
