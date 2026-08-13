import React, { useState } from 'react';
import { 
  BookOpen, GraduationCap, Scale, Code, 
  Binary, Feather, Globe, Sparkles, Download, 
  ArrowRight, CheckCircle, Search, ExternalLink, 
  ChevronRight, Award, Compass, Shield, Users
} from 'lucide-react';
import { faculties, programs } from '../data/collegeData';
import { useModals } from '../context/ModalContext';

export const Academics = () => {
  const { openAdmission, openDepartment } = useModals();
  const [selectedFacultyTab, setSelectedFacultyTab] = useState('arts');
  const [searchTerm, setSearchTerm] = useState('');

  const currentFaculty = faculties.find(f => f.id === selectedFacultyTab) || faculties[0];

  const filteredDepts = currentFaculty.departments.filter(d =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.head.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#FFFDF9] dark:bg-[#0E1626] text-gray-800 dark:text-gray-100 min-h-screen">
      
      {/* Academics Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#0F284E] via-[#1B365D] to-[#2563EB] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-black/20 px-3 py-1 rounded-full inline-block mb-3 border border-blue-300/30">
            Academic Excellence • NEP 2020 Compliant
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Academic Faculties & Programs
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-light">
            Comprehensive undergraduate, postgraduate, professional law, and doctoral research pathways mentored by eminent University of Allahabad faculty.
          </p>
        </div>
      </section>

      {/* Faculty Tabs Navigation */}
      <section className="sticky top-24 z-30 bg-white/95 dark:bg-[#111A2E]/95 backdrop-blur-md border-b border-blue-100 dark:border-blue-900/40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            {faculties.map((fac) => (
              <button
                key={fac.id}
                onClick={() => {
                  setSelectedFacultyTab(fac.id);
                  setSearchTerm('');
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex-shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                  selectedFacultyTab === fac.id
                    ? 'bg-[#1B365D] text-white shadow-md border border-blue-400/40'
                    : 'bg-blue-50/50 dark:bg-blue-950/40 text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900/60'
                }`}
              >
                <span>{fac.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  selectedFacultyTab === fac.id ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}>
                  {fac.departments.length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Faculty Details & Department Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Faculty Hero Banner */}
        <div className="bg-gradient-to-r from-blue-50 via-white to-blue-50 dark:from-[#111A2E] dark:via-[#16223B] dark:to-[#111A2E] rounded-2xl p-6 sm:p-8 border border-blue-200/80 dark:border-blue-900/60 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#2563EB] dark:text-blue-400 uppercase tracking-wider">
              Faculty Profile • Code: {currentFaculty.code}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B365D] dark:text-blue-200">
              {currentFaculty.name}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 max-w-3xl leading-relaxed">
              {currentFaculty.description}
            </p>
            <div className="text-xs font-semibold text-gray-500 pt-1">
              Dean of Faculty: <span className="text-gray-900 dark:text-white font-bold">{currentFaculty.dean}</span>
            </div>
          </div>

          <div className="flex-shrink-0 flex items-center gap-3">
            <button
              onClick={openAdmission}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1B365D] to-[#2563EB] text-white text-xs font-bold shadow hover:brightness-110 transition cursor-pointer"
            >
              Apply for this Faculty
            </button>
          </div>
        </div>

        {/* Search / Filter in Faculty */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search size={16} className="absolute left-3 top-2.5 text-blue-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search departments in ${currentFaculty.name}...`}
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-blue-200 dark:border-blue-900 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
          <div className="text-xs text-gray-500 hidden sm:block">
            Showing {filteredDepts.length} departments
          </div>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDepts.map((dept, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#111A2E] rounded-2xl p-6 border border-gray-200 dark:border-blue-900/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-[#2563EB]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 border border-blue-200 dark:border-blue-800 flex items-center justify-center font-bold text-sm">
                    <BookOpen size={18} />
                  </span>
                  <span className="text-[11px] font-semibold text-gray-500 bg-blue-50/50 dark:bg-gray-800 px-2 py-1 rounded-md">
                    {dept.facultyCount} Faculty Members
                  </span>
                </div>

                <h3 className="text-lg font-bold font-serif text-gray-900 dark:text-white group-hover:text-[#2563EB] transition">
                  Department of {dept.name}
                </h3>

                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                  {dept.desc}
                </p>

                <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Courses Offered
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dept.courses.map((c, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-semibold bg-blue-50 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 px-2.5 py-1 rounded-md border border-blue-200 dark:border-blue-800"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <div className="text-[11px] text-gray-500">
                  HOD: <span className="font-semibold text-gray-700 dark:text-gray-300">{dept.head}</span>
                </div>
                <button
                  onClick={() => openDepartment({ ...dept, facultyName: currentFaculty.name })}
                  className="text-xs font-bold text-[#2563EB] hover:text-[#1B365D] flex items-center gap-1 cursor-pointer"
                >
                  <span>Syllabus & Info</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Programs Matrix (UG, PG, Ph.D.) */}
      <section id="programs" className="bg-[#F4F8FC] dark:bg-[#0A192F] py-16 border-t border-blue-200/50 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
              Degree Offerings
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
              Programs Offered & Seat Intake
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2">
              Regulated admissions under University of Allahabad entrance exam guidelines.
            </p>
          </div>

          <div className="space-y-8">
            {programs.map((progGroup, idx) => (
              <div key={idx} className="bg-white dark:bg-[#111A2E] rounded-2xl border border-blue-100 dark:border-blue-900/60 shadow-md overflow-hidden">
                
                <div className="bg-gradient-to-r from-[#1B365D] via-[#2563EB] to-[#E67E22] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-serif">
                      {progGroup.level}
                    </h3>
                    <p className="text-xs text-blue-100 mt-0.5">
                      Duration: {progGroup.duration} • Admission: {progGroup.admissionMode}
                    </p>
                  </div>

                  <button
                    onClick={openAdmission}
                    className="self-start sm:self-auto px-4 py-1.5 rounded-lg bg-white text-[#1B365D] font-bold text-xs shadow hover:bg-blue-50 transition cursor-pointer"
                  >
                    Apply for {progGroup.level.split(' ')[0]}
                  </button>
                </div>

                <div className="divide-y divide-gray-100 dark:divide-gray-800">
                  {progGroup.items.map((item, i) => (
                    <div key={i} className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-blue-50/40 dark:hover:bg-blue-950/40 transition">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-xs bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                            {item.code}
                          </span>
                          <h4 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Eligibility: {item.eligibility}
                        </p>
                      </div>

                      <div className="flex items-center gap-6 flex-shrink-0">
                        <div className="text-right">
                          <div className="text-xs font-bold text-gray-900 dark:text-white">
                            {item.seats} Seats
                          </div>
                          <div className="text-[10px] text-[#2563EB] font-semibold">
                            Full Time
                          </div>
                        </div>

                        <button
                          onClick={openAdmission}
                          className="text-xs font-semibold text-[#2563EB] hover:underline flex items-center gap-1"
                        >
                          <Download size={13} />
                          Prospectus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
