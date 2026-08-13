import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, GraduationCap, Building2, FileText, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useModals } from '../context/ModalContext';
import { faculties, programs, quickNotices, campusFacilities } from '../data/collegeData';
import { motion, AnimatePresence } from 'framer-motion';

export const SearchModal = () => {
  const { isSearchOpen, closeSearch } = useModals();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isSearchOpen) closeSearch();
        else isSearchOpen;
      }
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, closeSearch]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const allDepartments = faculties.flatMap(f => f.departments.map(d => ({ ...d, facultyName: f.name })));
  const allPrograms = programs.flatMap(p => p.items.map(i => ({ ...i, level: p.level })));

  const filteredDepts = query.trim() ? allDepartments.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase()) || 
    d.head.toLowerCase().includes(query.toLowerCase()) ||
    d.desc.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const filteredPrograms = query.trim() ? allPrograms.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.code.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const filteredNotices = query.trim() ? quickNotices.filter(n => 
    n.title.toLowerCase().includes(query.toLowerCase()) ||
    n.category.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const filteredFacilities = query.trim() ? campusFacilities.filter(c => 
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.subtitle.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const handleSelect = (path) => {
    closeSearch();
    navigate(path);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-2xl bg-white dark:bg-[#111A2E] rounded-2xl shadow-2xl border border-blue-200 dark:border-blue-900 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Input */}
          <div className="p-4 border-b border-blue-100 dark:border-blue-900/60 flex items-center gap-3">
            <Search className="text-[#2563EB]" size={20} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search departments, courses, admissions, faculty, facilities..."
              className="w-full bg-transparent text-sm sm:text-base text-gray-800 dark:text-white placeholder-gray-400 focus:outline-hidden"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600 p-1">
                <X size={16} />
              </button>
            )}
            <button
              onClick={closeSearch}
              className="text-xs bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-md border border-blue-200 dark:border-blue-800"
            >
              ESC
            </button>
          </div>

          {/* Body content */}
          <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
            {!query.trim() ? (
              <div className="space-y-4 py-2">
                <div className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  Popular Quick Searches
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { label: "B.A. LL.B. Law", path: "/academics#law" },
                    { label: "CUET-UG Cut Off", path: "/admissions" },
                    { label: "Faculty of Arts", path: "/academics#arts" },
                    { label: "Central Library", path: "/campus#library" },
                    { label: "Ph.D. CRET 2026", path: "/research" },
                    { label: "Student Scholarships", path: "/students#scholarships" },
                    { label: "Cricket Turf Pavilion", path: "/campus#sports" },
                    { label: "IQAC Cell", path: "/administration#iqac" },
                    { label: "Alumni Network", path: "/alumni" }
                  ].map((tag) => (
                    <button
                      key={tag.label}
                      onClick={() => handleSelect(tag.path)}
                      className="text-left text-xs p-2.5 rounded-lg bg-blue-50/60 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-gray-700 dark:text-gray-300 hover:text-[#1B365D] dark:hover:text-blue-200 transition-colors flex items-center justify-between border border-blue-100 dark:border-blue-900/50"
                    >
                      <span>{tag.label}</span>
                      <ArrowRight size={12} className="text-blue-400" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Academic Programs */}
                {filteredPrograms.length > 0 && (
                  <div>
                    <div className="text-xs font-bold text-[#1B365D] dark:text-blue-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <GraduationCap size={14} /> Programs ({filteredPrograms.length})
                    </div>
                    <div className="space-y-1.5">
                      {filteredPrograms.map((prog, idx) => (
                        <div
                          key={idx}
                          onClick={() => handleSelect('/academics#programs')}
                          className="p-2.5 rounded-lg bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/60 dark:hover:bg-blue-900/50 cursor-pointer flex items-center justify-between transition border border-transparent hover:border-blue-200"
                        >
                          <div>
                            <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-2">
                              <span className="text-[#1B365D] dark:text-blue-300 font-mono">{prog.code}</span>
                              <span>— {prog.name}</span>
                            </div>
                            <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                              {prog.level} • Seats: {prog.seats} • {prog.eligibility}
                            </div>
                          </div>
                          <ArrowRight size={14} className="text-blue-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Departments */}
                {filteredDepts.length > 0 && (
                  <div>
                    <div className="text-xs font-bold text-[#2563EB] dark:text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <BookOpen size={14} /> Academic Departments ({filteredDepts.length})
                    </div>
                    <div className="space-y-1.5">
                      {filteredDepts.map((dept, idx) => (
                        <div
                          key={idx}
                          onClick={() => handleSelect('/academics')}
                          className="p-2.5 rounded-lg bg-blue-50/40 dark:bg-blue-950/30 hover:bg-blue-100/60 dark:hover:bg-blue-900/50 cursor-pointer flex items-center justify-between transition border border-transparent hover:border-blue-200"
                        >
                          <div>
                            <div className="text-xs font-bold text-gray-900 dark:text-white">
                              Department of {dept.name}
                            </div>
                            <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                              Head: {dept.head} • {dept.facultyName} • Courses: {dept.courses.join(', ')}
                            </div>
                          </div>
                          <ArrowRight size={14} className="text-blue-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Notices */}
                {filteredNotices.length > 0 && (
                  <div>
                    <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <FileText size={14} /> Notices & Notifications ({filteredNotices.length})
                    </div>
                    <div className="space-y-1.5">
                      {filteredNotices.map((notice) => (
                        <div
                          key={notice.id}
                          onClick={() => handleSelect(notice.link)}
                          className="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700/80 cursor-pointer flex items-center justify-between transition"
                        >
                          <div>
                            <div className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                              {notice.title}
                            </div>
                            <div className="text-[10px] text-gray-400 mt-0.5">
                              {notice.category} • {notice.date}
                            </div>
                          </div>
                          <ArrowRight size={14} className="text-gray-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Campus Facilities */}
                {filteredFacilities.length > 0 && (
                  <div>
                    <div className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Building2 size={14} /> Campus Infrastructure ({filteredFacilities.length})
                    </div>
                    <div className="space-y-1.5">
                      {filteredFacilities.map((fac) => (
                        <div
                          key={fac.id}
                          onClick={() => handleSelect('/campus')}
                          className="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700/80 cursor-pointer flex items-center justify-between transition"
                        >
                          <div>
                            <div className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                              {fac.title}
                            </div>
                            <div className="text-[11px] text-gray-500 mt-0.5">
                              {fac.subtitle}
                            </div>
                          </div>
                          <ArrowRight size={14} className="text-gray-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {filteredPrograms.length === 0 && filteredDepts.length === 0 && filteredNotices.length === 0 && filteredFacilities.length === 0 && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm">
                    No results found for "<span className="font-semibold text-gray-800 dark:text-white">{query}</span>".
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-3 bg-blue-50/50 dark:bg-[#0A192F] border-t border-blue-100 dark:border-blue-900/60 text-[11px] text-gray-500 dark:text-gray-400 flex items-center justify-between">
            <span className="flex items-center gap-1 text-[#2563EB] dark:text-blue-400 font-semibold">
              <Sparkles size={13} /> ISDC Knowledge Finder
            </span>
            <span>Use ↑↓ to navigate • ↵ to select</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
