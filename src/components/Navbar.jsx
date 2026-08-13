import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  Sun, Moon, Search, Menu, X, ChevronDown, 
  GraduationCap, BookOpen, Building2, UserCheck, 
  Award, Shield, FileText, Sparkles, MapPin, 
  Phone, Globe, Image as ImageIcon
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useModals } from '../context/ModalContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { openSearch, openAdmission } = useModals();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { 
      name: "About", 
      path: "/about",
      subItems: [
        { name: "Overview & Heritage", path: "/about" },
        { name: "Vision & Mission", path: "/about#vision" },
        { name: "Principal's Desk", path: "/about#principal" },
        { name: "Historical Timeline", path: "/about#timeline" },
        { name: "Affiliation & NAAC Accreditation", path: "/about#accreditation" }
      ]
    },
    { 
      name: "Academics", 
      path: "/academics",
      subItems: [
        { name: "Faculty of Arts & Humanities", path: "/academics#arts" },
        { name: "Faculty of Science", path: "/academics#science" },
        { name: "Faculty of Commerce", path: "/academics#commerce" },
        { name: "Faculty of Law (B.A. LL.B.)", path: "/academics#law" },
        { name: "Vocational Studies (B.Voc.)", path: "/academics#vocational" },
        { name: "Programs Offered (UG, PG, Ph.D.)", path: "/academics#programs" }
      ]
    },
    { 
      name: "Admissions", 
      path: "/admissions",
      subItems: [
        { name: "Admission Process & Steps", path: "/admissions" },
        { name: "CUET-UG Admissions", path: "/admissions#cuet" },
        { name: "LFAT Law Admissions", path: "/admissions#lfat" },
        { name: "PGAT & CRET Ph.D.", path: "/admissions#pgat" },
        { name: "Fee Structure & Eligibility", path: "/admissions#eligibility" },
        { name: "Brochures & Downloads", path: "/admissions#downloads" }
      ]
    },
    { name: "Research", path: "/research" },
    { 
      name: "Campus", 
      path: "/campus",
      subItems: [
        { name: "Central & Digital Library", path: "/campus#library" },
        { name: "Laboratories & Computing Center", path: "/campus#labs" },
        { name: "Auditorium & Seminar Halls", path: "/campus#seminar" },
        { name: "Sports Complex & Cricket Turf", path: "/campus#sports" },
        { name: "Facilities Tour", path: "/campus#gallery" }
      ]
    },
    { 
      name: "Administration", 
      path: "/administration",
      subItems: [
        { name: "Governing Body", path: "/administration#governing" },
        { name: "College Administration", path: "/administration#admin" },
        { name: "IQAC Quality Cell", path: "/administration#iqac" },
        { name: "Administrative Cells & Officers", path: "/administration#cells" }
      ]
    },
    { 
      name: "Students", 
      path: "/students",
      subItems: [
        { name: "Digital Student Portal", path: "/students" },
        { name: "Examination Notices & Schedules", path: "/students#exams" },
        { name: "Scholarships & Welfare", path: "/students#scholarships" },
        { name: "Clubs, NSS & NCC", path: "/students#clubs" },
        { name: "Grievance Redressal Cell", path: "/students#grievance" }
      ]
    },
    { name: "Gallery", path: "/gallery" },
    { name: "Alumni", path: "/alumni" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Academic Crest Bar */}
      <div className="bg-white dark:bg-[#0A192F] border-b border-blue-100 dark:border-blue-900/60 px-4 py-2.5 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Logo & College Identification */}
          <Link to="/" className="flex items-center gap-3.5 group">
            <div className="relative w-13 h-13 md:w-14 md:h-14 flex-shrink-0">
              <img 
                src="/logo.svg" 
                alt="Iswar Saran Degree College Emblem" 
                className="w-full h-full object-contain filter drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold tracking-widest text-[#1E40AF] dark:text-blue-300 uppercase">
                  ईश्वर शरण डिग्री कॉलेज
                </span>
                <span className="text-[10px] bg-blue-100 dark:bg-blue-900/60 text-[#1E40AF] dark:text-blue-200 font-bold px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                  Estd. 1970
                </span>
              </div>
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold font-serif text-[#0F274A] dark:text-white tracking-tight leading-tight">
                Iswar Saran Degree College
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 font-medium">
                Constituent Postgraduate College • <span className="text-[#1E40AF] dark:text-blue-400 font-bold">University of Allahabad</span>
              </p>
            </div>
          </Link>

          {/* Action Buttons & Badges */}
          <div className="hidden lg:flex items-center gap-3 text-xs">
            <div className="flex items-center gap-2 bg-blue-50/80 dark:bg-blue-950/60 px-3 py-1.5 rounded-xl border border-blue-200 dark:border-blue-900/60">
              <span className="font-bold text-[#1E40AF] dark:text-blue-300">NAAC B+ Grade</span>
              <span className="text-blue-300">|</span>
              <span className="text-slate-600 dark:text-slate-300 font-medium">UGC 2(f) & 12(B)</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={openSearch}
                className="flex items-center gap-2 bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-slate-700 dark:text-slate-200 px-3.5 py-1.5 rounded-xl border border-blue-200 dark:border-slate-700 transition shadow-xs text-xs font-semibold cursor-pointer"
                aria-label="Search ISDC Portal"
              >
                <Search size={14} className="text-[#2563EB]" />
                <span>Search</span>
                <kbd className="bg-slate-100 dark:bg-slate-900 text-[10px] px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 text-slate-500 font-mono">
                  ⌘K
                </kbd>
              </button>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-white dark:bg-slate-800 text-[#1E40AF] dark:text-blue-300 border border-blue-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700 transition shadow-xs cursor-pointer"
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>

              <button
                onClick={openAdmission}
                className="bg-[#1E40AF] hover:bg-[#1D4ED8] text-white font-bold px-4.5 py-2 rounded-xl shadow-sm hover:shadow-md transition-all text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles size={14} className="text-blue-200" />
                <span>Apply Online</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Menu */}
      <nav className={`bg-white/95 dark:bg-[#0F274A]/95 backdrop-blur-md border-b border-blue-100 dark:border-blue-900/60 shadow-xs transition-all duration-200 ${
        isScrolled ? 'py-1 shadow-md' : 'py-1.5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          
          {/* Desktop Nav Items */}
          <ul className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navLinks.map((item) => (
              <li 
                key={item.name} 
                className="relative group"
                onMouseEnter={() => item.subItems && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all flex items-center gap-1 ${
                      isActive && item.path !== '/' 
                        ? 'text-white bg-[#1E40AF] shadow-xs' 
                        : 'text-slate-700 dark:text-slate-200 hover:text-[#1E40AF] dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/60'
                    }`
                  }
                >
                  {item.name}
                  {item.subItems && (
                    <ChevronDown size={13} className="opacity-70 group-hover:rotate-180 transition-transform duration-200" />
                  )}
                </NavLink>

                {/* Submenu Dropdown */}
                {item.subItems && (
                  <AnimatePresence>
                    {activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full mt-1.5 w-64 bg-white dark:bg-[#0F274A] rounded-2xl shadow-xl border border-blue-100 dark:border-blue-900/60 py-2 z-50 overflow-hidden"
                      >
                        <div className="h-1 bg-[#1E40AF] -mt-2 mb-1"></div>
                        {item.subItems.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            className="block px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-900/40 hover:text-[#1E40AF] dark:hover:text-blue-200 transition-colors font-medium"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>

          {/* Quick Helpline in navbar */}
          <div className="hidden lg:flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-lg border border-blue-100 dark:border-blue-900/60">
              <Phone size={13} className="text-[#2563EB]" /> 0532-2544520
            </span>
          </div>

          {/* Mobile Bar Controls */}
          <div className="flex lg:hidden items-center justify-between w-full py-1">
            <div className="flex items-center gap-2">
              <button
                onClick={openSearch}
                className="p-2 rounded-xl bg-blue-50 dark:bg-slate-800 text-[#1E40AF] dark:text-blue-300"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-blue-50 dark:bg-slate-800 text-[#1E40AF] dark:text-blue-300"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={openAdmission}
                className="bg-[#1E40AF] text-white text-xs font-bold px-3.5 py-1.5 rounded-xl shadow-xs"
              >
                Apply Now
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-blue-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden border-t border-blue-100 dark:border-blue-900 bg-white dark:bg-[#0A192F] px-4 py-4 max-h-[80vh] overflow-y-auto"
            >
              <div className="space-y-1">
                {navLinks.map((item) => (
                  <div key={item.name} className="py-1">
                    <NavLink
                      to={item.path}
                      onClick={() => !item.subItems && setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-lg text-sm font-semibold ${
                          isActive && item.path !== '/'
                            ? 'bg-[#1E40AF] text-white'
                            : 'text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800'
                        }`
                      }
                    >
                      <div className="flex items-center justify-between">
                        <span>{item.name}</span>
                        {item.subItems && <ChevronDown size={14} className="opacity-60" />}
                      </div>
                    </NavLink>

                    {item.subItems && (
                      <div className="pl-4 mt-1 space-y-1 border-l-2 border-blue-400 ml-3">
                        {item.subItems.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-1 px-2 text-xs text-slate-600 dark:text-slate-400 hover:text-[#1E40AF] font-medium"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-blue-100 dark:border-slate-800 space-y-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAdmission();
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#1E40AF] text-white font-bold text-sm shadow-sm text-center"
                >
                  Admissions 2026-27 Application
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
