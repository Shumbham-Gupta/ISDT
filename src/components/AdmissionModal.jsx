import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Download, Send, Phone, Mail, User, BookOpen, GraduationCap } from 'lucide-react';
import { useModals } from '../context/ModalContext';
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleDownloadProspectus = () => {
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
          transition={{ duration: 0.2 }}
          className="w-full max-w-xl bg-white dark:bg-[#0F274A] rounded-3xl shadow-2xl border border-blue-200 dark:border-blue-800 overflow-hidden relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="bg-[#1E40AF] text-white p-6 relative">
            <button
              onClick={closeAdmission}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-1.5 rounded-full bg-black/20 hover:bg-black/40 transition cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
            <div className="flex items-center gap-2 text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles size={14} /> Admissions Desk 2026-27
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">
              Iswar Saran Degree College
            </h2>
            <p className="text-xs text-blue-100 mt-1">
              Constituent College • University of Allahabad
            </p>

            {/* Toggle Tabs */}
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={() => { setActiveTab('inquiry'); setSubmitted(false); }}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === 'inquiry'
                    ? 'bg-white text-[#1E40AF] shadow-xs'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                Admission Inquiry
              </button>
              <button
                onClick={() => { setActiveTab('prospectus'); setSubmitted(false); }}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === 'prospectus'
                    ? 'bg-white text-[#1E40AF] shadow-xs'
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
                <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/60 text-[#1E40AF] dark:text-blue-300 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
                  Application Logged Successfully!
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                  Thank you, <strong className="text-slate-900 dark:text-white">{formData.name}</strong>. Our admissions counseling desk will reach you regarding <strong className="text-[#1E40AF]">{formData.course}</strong> counseling.
                </p>
                <div className="pt-2">
                  <button
                    onClick={closeAdmission}
                    className="px-6 py-2.5 rounded-xl bg-[#1E40AF] text-white text-xs font-bold shadow-sm hover:bg-blue-700 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : activeTab === 'inquiry' ? (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Candidate Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aditi Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1E40AF] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1E40AF] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="aditi@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1E40AF] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Admission Test Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1E40AF] focus:outline-hidden"
                    >
                      <option value="CUET-UG">CUET-UG 2026</option>
                      <option value="LFAT-Law">LFAT 5-Year Law (B.A. LL.B.)</option>
                      <option value="PGAT">AU PGAT 2026</option>
                      <option value="CRET-PhD">CRET Ph.D. Research</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Desired Program of Study *
                  </label>
                  <select
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1E40AF] focus:outline-hidden"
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
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Inquiry Message / CUET Score (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter query or details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#1E40AF] focus:outline-hidden"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-[#1E40AF] hover:bg-[#1D4ED8] text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={15} />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            ) : (
              <div className="space-y-3 py-2">
                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-white">
                      General Prospectus 2026-27
                    </h4>
                    <p className="text-xs text-slate-500">
                      Fee matrix, subject combinations & admission guidelines.
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadProspectus}
                    className="px-4 py-2 rounded-xl bg-[#1E40AF] text-white text-xs font-bold hover:bg-blue-700 transition flex items-center gap-1.5"
                  >
                    <Download size={14} /> PDF
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-white">
                      Faculty of Law Brochure
                    </h4>
                    <p className="text-xs text-slate-500">
                      B.A. LL.B. syllabus, moot court and legal clinic.
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadProspectus}
                    className="px-4 py-2 rounded-xl bg-[#1E40AF] text-white text-xs font-bold hover:bg-blue-700 transition flex items-center gap-1.5"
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
