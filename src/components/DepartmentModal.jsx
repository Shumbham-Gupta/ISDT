import React from 'react';
import { X, BookOpen, GraduationCap, Users, Award, FileText, CheckCircle, Sparkles } from 'lucide-react';
import { useModals } from '../context/ModalContext';
import { motion } from 'framer-motion';

export const DepartmentModal = () => {
  const { selectedDepartment, closeDepartment, openAdmission } = useModals();

  if (!selectedDepartment) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 15 }}
        className="w-full max-w-2xl bg-white dark:bg-[#111A2E] rounded-2xl shadow-2xl border border-blue-200 dark:border-blue-900 overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#1B365D] via-[#2563EB] to-[#E67E22] text-white p-5 relative flex-shrink-0">
          <button
            onClick={closeDepartment}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full bg-black/20 hover:bg-black/40 transition"
          >
            <X size={18} />
          </button>
          
          <div className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">
            Department Profile • ISDC
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">
            Department of {selectedDepartment.name}
          </h2>
          <p className="text-xs text-blue-100/90 mt-1">
            Head of Department: <span className="font-semibold text-white">{selectedDepartment.head}</span> • Faculty Strength: <span className="font-semibold text-white">{selectedDepartment.facultyCount} Professors</span>
          </p>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-gray-700 dark:text-gray-200 text-xs sm:text-sm">
          <div>
            <h4 className="text-xs font-bold text-[#1B365D] dark:text-blue-300 uppercase tracking-wider mb-2">
              About the Department
            </h4>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {selectedDepartment.desc} The department is committed to academic rigour, research mentorship, critical reasoning, and modern pedagogical standards under the NEP 2020 curriculum guidelines of the University of Allahabad.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#2563EB] dark:text-blue-400 uppercase tracking-wider mb-2">
              Programs & Degrees Offered
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedDepartment.courses.map((course, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/70 text-[#1B365D] dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold text-xs flex items-center gap-1.5"
                >
                  <GraduationCap size={14} className="text-[#2563EB]" />
                  {course} Program
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-blue-50/40 dark:bg-gray-800/80 border border-blue-100 dark:border-gray-700">
              <div className="text-xs font-bold text-gray-800 dark:text-white flex items-center gap-1.5 mb-1.5">
                <BookOpen size={15} className="text-[#2563EB]" /> Departmental Library & Labs
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-normal">
                Dedicated subject collection, thesis repository, digital subscriptions, and research cubicles.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-blue-50/40 dark:bg-gray-800/80 border border-blue-100 dark:border-gray-700">
              <div className="text-xs font-bold text-gray-800 dark:text-white flex items-center gap-1.5 mb-1.5">
                <Award size={15} className="text-[#1B365D] dark:text-blue-300" /> Research & Seminars
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-normal">
                Regular national seminars, paper presentations, guest lecture series, and field excavations/workshops.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 dark:bg-[#0A192F] border-t border-blue-100 dark:border-blue-900/60 flex items-center justify-between flex-shrink-0">
          <button
            onClick={closeDepartment}
            className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-semibold"
          >
            Close
          </button>

          <button
            onClick={() => {
              closeDepartment();
              openAdmission();
            }}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#1B365D] to-[#2563EB] text-white text-xs font-bold shadow flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles size={14} className="text-amber-300" /> Apply for this Department
          </button>
        </div>
      </motion.div>
    </div>
  );
};
