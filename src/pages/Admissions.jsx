import React, { useState } from 'react';
import { 
  ClipboardCheck, BarChart2, FileCheck, CreditCard, 
  Smile, Download, ArrowRight, CheckCircle, HelpCircle, 
  ChevronDown, Sparkles, Scale, GraduationCap, AlertCircle
} from 'lucide-react';
import { admissionSteps, faqs } from '../data/collegeData';
import { useModals } from '../context/ModalContext';

export const Admissions = () => {
  const { openAdmission } = useModals();
  const [openFaq, setOpenFaq] = useState(0);
  const [calcCourse, setCalcCourse] = useState('ba');
  const [calcMarks, setCalcMarks] = useState('');
  const [calcResult, setCalcResult] = useState(null);

  const handleEligibilityCheck = (e) => {
    e.preventDefault();
    const marks = parseFloat(calcMarks);
    if (isNaN(marks)) return;

    if (calcCourse === 'ba' || calcCourse === 'bcom' || calcCourse === 'ballb') {
      if (marks >= 45) {
        setCalcResult({ eligible: true, msg: 'Congratulations! You meet the minimum percentage eligibility (45%+) for entrance/counseling registration.' });
      } else {
        setCalcResult({ eligible: false, msg: 'The minimum qualifying aggregate for this course is 45% (40% for SC/ST).' });
      }
    } else if (calcCourse === 'bsc') {
      if (marks >= 50) {
        setCalcResult({ eligible: true, msg: 'Eligible! You satisfy the minimum 50% science stream requirement.' });
      } else {
        setCalcResult({ eligible: false, msg: 'B.Sc. requires a minimum of 50% aggregate in 10+2 Science stream.' });
      }
    }
  };

  return (
    <div className="bg-[#FFFDF9] dark:bg-[#0E1626] text-gray-800 dark:text-gray-100 min-h-screen">
      
      {/* Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#0F284E] via-[#1B365D] to-[#2563EB] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-black/20 px-3 py-1 rounded-full inline-block mb-3 border border-blue-300/30">
            Academic Session 2026-27
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Admissions & Counseling Portal
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-light">
            Step-by-step guidance for CUET-UG, LFAT 5-Year Law, PGAT Postgraduate, and CRET Ph.D. admissions at ISDC Prayagraj.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={openAdmission}
              className="px-6 py-3 rounded-xl bg-white text-[#1B365D] font-bold text-xs shadow-lg hover:bg-blue-50 transition cursor-pointer"
            >
              Apply / Register Online
            </button>
          </div>
        </div>
      </section>

      {/* Step-by-Step Admissions Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
            Clear & Transparent Process
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
            5-Stage Admission Workflow
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2">
            Admissions at ISDC are strictly merit-based following University of Allahabad and Government of India reservations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {admissionSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#111A2E] p-6 rounded-2xl border border-blue-100 dark:border-blue-900/60 shadow-sm hover:shadow-md transition relative group hover:border-[#2563EB]"
            >
              <div className="text-2xl font-bold font-serif text-[#2563EB] dark:text-blue-400 mb-3">
                {step.step}
              </div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Admission Categories Breakdown */}
      <section className="bg-[#F4F8FC] dark:bg-[#0A192F] py-16 border-y border-blue-200/50 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div id="cuet" className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-3">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                CUET-UG
              </span>
              <h3 className="text-lg font-bold font-serif text-gray-900 dark:text-white">
                Undergraduate (UG)
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                B.A., B.Sc. (Maths/Stats), B.Com., and B.Voc. admissions through NTA Common University Entrance Test scorecards.
              </p>
              <ul className="text-xs text-gray-500 space-y-1 pt-1">
                <li>• 10+2 in relevant stream</li>
                <li>• Subject combination selection</li>
                <li>• Online counselling rounds</li>
              </ul>
            </div>

            <div id="lfat" className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-3">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-rose-100 dark:bg-rose-950/60 text-[#7B1E3A] dark:text-rose-300">
                LFAT / CUET
              </span>
              <h3 className="text-lg font-bold font-serif text-gray-900 dark:text-white">
                Faculty of Law (5-Yr)
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                B.A. LL.B. (Hons.) 5-Year Integrated degree approved by Bar Council of India (BCI).
              </p>
              <ul className="text-xs text-gray-500 space-y-1 pt-1">
                <li>• 120 Approved Intake Seats</li>
                <li>• Legal aptitude evaluation</li>
                <li>• Moot court & clinic training</li>
              </ul>
            </div>

            <div id="pgat" className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-3">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-amber-100 dark:bg-amber-950/60 text-[#E67E22] dark:text-amber-300">
                PGAT
              </span>
              <h3 className="text-lg font-bold font-serif text-gray-900 dark:text-white">
                Postgraduate (PG)
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                M.A. (in 7 Humanities Disciplines) and M.Com. through Allahabad University PGAT entrance ranks.
              </p>
              <ul className="text-xs text-gray-500 space-y-1 pt-1">
                <li>• Graduation with min 45-50%</li>
                <li>• Specialized research mentors</li>
                <li>• Departmental seminars</li>
              </ul>
            </div>

            <div id="cret" className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-3">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                CRET / NET JRF
              </span>
              <h3 className="text-lg font-bold font-serif text-gray-900 dark:text-white">
                Doctoral (Ph.D.)
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Ph.D. research across Commerce, Ancient History, Pol Sci, Sociology, Economics, Hindi and English.
              </p>
              <ul className="text-xs text-gray-500 space-y-1 pt-1">
                <li>• Level 1 & Level 2 CRET</li>
                <li>• UGC JRF direct interview</li>
                <li>• Research fellowship support</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* Interactive Eligibility Checker */}
      <section id="eligibility" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
              Self Assessment Tool
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-gray-900 dark:text-white">
              Instant Admission Eligibility Checker
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Verify your qualifying exam marks and prerequisites before appearing in CUET-UG or college registration.
            </p>

            <form onSubmit={handleEligibilityCheck} className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Select Program
                </label>
                <select
                  value={calcCourse}
                  onChange={(e) => setCalcCourse(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="ba">B.A. (Bachelor of Arts)</option>
                  <option value="bsc">B.Sc. (Bachelor of Science)</option>
                  <option value="bcom">B.Com. (Bachelor of Commerce)</option>
                  <option value="ballb">B.A. LL.B. (5-Year Integrated Law)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  10+2 (Intermediate) Aggregate Percentage (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  placeholder="e.g. 68.5"
                  value={calcMarks}
                  onChange={(e) => setCalcMarks(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#1B365D] to-[#2563EB] text-white text-xs font-bold shadow hover:brightness-110 transition cursor-pointer"
              >
                Check Eligibility
              </button>

              {calcResult && (
                <div className={`p-3 rounded-xl text-xs font-medium border ${
                  calcResult.eligible 
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200' 
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200'
                }`}>
                  {calcResult.msg}
                </div>
              )}
            </form>
          </div>

          <div id="downloads" className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold text-[#1B365D] dark:text-blue-300 uppercase tracking-wider">
              Documents & Forms
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-gray-900 dark:text-white">
              Information Bulletins & Download Center
            </h2>

            <div className="space-y-3">
              {[
                { name: "ISDC General Admissions Prospectus 2026-27", size: "3.4 MB" },
                { name: "B.A. LL.B. (5-Year) Law Bulletin & Moot Regulations", size: "1.8 MB" },
                { name: "Ph.D. CRET Information Guidelines & Research Centers", size: "2.1 MB" },
                { name: "Undergraduate Fee Structure & Scholarship Formats", size: "950 KB" }
              ].map((doc, idx) => (
                <div
                  key={idx}
                  onClick={openAdmission}
                  className="p-4 rounded-xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 flex items-center justify-between hover:border-[#2563EB] cursor-pointer transition shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950 text-[#2563EB]">
                      <Download size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900 dark:text-white">
                        {doc.name}
                      </div>
                      <div className="text-[10px] text-gray-500">
                        PDF Format • {doc.size}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#2563EB] hover:underline">
                    Download
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-[#F4F8FC] dark:bg-[#0A192F] py-16 border-t border-blue-200/50 dark:border-blue-900/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
              Common Inquiries
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-gray-900 dark:text-white mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-[#111A2E] rounded-2xl border border-blue-100 dark:border-blue-900/60 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-gray-900 dark:text-white"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle size={16} className="text-[#2563EB] flex-shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 text-blue-500 ${
                      openFaq === idx ? 'rotate-180 text-[#2563EB]' : ''
                    }`}
                  />
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed border-t border-blue-50 dark:border-blue-900/40 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
