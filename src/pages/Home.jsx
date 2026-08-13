import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, BookOpen, Award, Users, 
  ArrowRight, Sparkles, Building2, ShieldCheck, 
  Landmark, Trophy, ChevronRight, Calendar, 
  CheckCircle, FileText, Download, ExternalLink,
  Search, BookCheck, Clock, Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { collegeInfo, statistics, timelineEvents, visionMission, faculties, quickNotices } from '../data/collegeData';
import { useModals } from '../context/ModalContext';

export const Home = () => {
  const { openAdmission, openDepartment } = useModals();

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      
      {/* 1. HERO SECTION WITH VIVID ELECTRIC BLUE & SAFFRON LIGHT MESH */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#1E1B4B] text-white pt-8 pb-16">
        {/* Animated Radial Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#60A5FA_1.5px,transparent_1.5px)] [background-size:28px_28px] opacity-20 pointer-events-none"></div>
        
        {/* Glowing Vibrant Light Orbs */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-[#2563EB]/40 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#FF6B00]/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E11D48]/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 text-center">
          
          {/* University Affiliation Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4.5 py-1.5 rounded-full bg-blue-950/80 backdrop-blur-md border border-blue-400/50 text-blue-200 text-xs sm:text-sm font-bold mb-6 shadow-xl"
          >
            <Sparkles size={16} className="text-yellow-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Constituent Postgraduate College of the University of Allahabad</span>
          </motion.div>

          {/* College Crest & Main Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex justify-center mb-6">
              <div className="w-22 h-22 sm:w-26 sm:h-26 p-2.5 bg-white rounded-3xl shadow-2xl border-2 border-yellow-400 transform hover:scale-105 transition duration-300">
                <img src="/logo.svg" alt="ISDC Crest" className="w-full h-full object-contain" />
              </div>
            </div>

            <span className="block text-sm sm:text-base font-black text-amber-300 tracking-[0.3em] uppercase mb-2 drop-shadow-sm">
              ईश्वर शरण डिग्री कॉलेज, प्रयागराज
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-serif tracking-tight text-white leading-tight drop-shadow-lg">
              Iswar Saran Degree College
            </h1>

            <div className="h-1.5 w-40 bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent mx-auto my-6"></div>

            <p className="text-base sm:text-xl md:text-2xl text-blue-100 font-normal italic max-w-3xl mx-auto leading-relaxed drop-shadow-sm">
              “More than five decades of academic excellence, research, discipline, and student development.”
            </p>

            <p className="mt-4 text-xs sm:text-sm text-slate-300 font-medium max-w-2xl mx-auto">
              Estd. 1970 • UGC Recognized (2f & 12B) • NAAC Accredited B+ Grade • Salori, Prayagraj, UP
            </p>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={openAdmission}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B00] via-[#EA580C] to-[#BE123C] text-white font-extrabold text-sm shadow-xl hover:shadow-2xl hover:brightness-110 hover:-translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Admissions 2026</span>
              <ArrowRight size={16} />
            </button>

            <Link
              to="/academics"
              className="px-8 py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-extrabold text-sm shadow-xl border border-blue-400/40 hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              <GraduationCap size={18} className="text-yellow-300" />
              <span>Academic Programs</span>
            </Link>

            <Link
              to="/about"
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-blue-100 text-sm font-bold border border-white/20 transition flex items-center gap-1.5"
            >
              <span>About Heritage</span>
              <ChevronRight size={15} />
            </Link>
          </motion.div>

          {/* Key Accreditation Pillars */}
          <div className="mt-12 pt-8 border-t border-blue-400/20 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-3.5 rounded-xl bg-blue-900/50 border border-blue-400/40 backdrop-blur-xs">
              <div className="text-amber-300 font-black text-base">54+ Years</div>
              <div className="text-[11px] text-blue-100 font-semibold">Historic Legacy</div>
            </div>
            <div className="p-3.5 rounded-xl bg-blue-900/50 border border-blue-400/40 backdrop-blur-xs">
              <div className="text-cyan-300 font-black text-base">NAAC B+</div>
              <div className="text-[11px] text-blue-100 font-semibold">Quality Grade</div>
            </div>
            <div className="p-3.5 rounded-xl bg-blue-900/50 border border-blue-400/40 backdrop-blur-xs">
              <div className="text-amber-300 font-black text-base">22+ Depts</div>
              <div className="text-[11px] text-blue-100 font-semibold">UG, PG & Ph.D.</div>
            </div>
            <div className="p-3.5 rounded-xl bg-blue-900/50 border border-blue-400/40 backdrop-blur-xs">
              <div className="text-cyan-300 font-black text-base">Central Univ.</div>
              <div className="text-[11px] text-blue-100 font-semibold">Constituent Status</div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. VIBRANT STATISTICS COUNTER BAR */}
      <section className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#0F172A] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-slate-100 dark:divide-slate-800">
            {statistics.map((stat, idx) => (
              <div key={idx} className="pt-4 sm:pt-0 sm:px-2">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#2563EB] dark:text-blue-400 font-serif">
                  {stat.value}
                </div>
                <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100 mt-1">
                  {stat.label}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                  {stat.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FOUR HIGH-ENERGY QUICK ACTION CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Electric Blue */}
          <div 
            onClick={openAdmission}
            className="p-5.5 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer transition-all duration-300 group"
          >
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3 group-hover:scale-110 transition">
              <Sparkles size={22} className="text-yellow-300" />
            </div>
            <h3 className="text-base font-bold font-serif text-white">
              Admissions 2026-27
            </h3>
            <p className="text-xs text-blue-100 mt-1 leading-relaxed">
              CUET-UG, LFAT Law, PGAT and Ph.D. CRET entrance guidelines.
            </p>
            <div className="mt-3 text-xs font-black text-yellow-300 flex items-center gap-1">
              Apply / Inquire Online <ArrowRight size={14} />
            </div>
          </div>

          {/* Card 2: Vivid Crimson */}
          <Link 
            to="/students#exams"
            className="p-5.5 rounded-3xl bg-gradient-to-br from-rose-600 to-red-800 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3 group-hover:scale-110 transition">
              <FileText size={22} className="text-white" />
            </div>
            <h3 className="text-base font-bold font-serif text-white">
              Exam Hall & Results
            </h3>
            <p className="text-xs text-rose-100 mt-1 leading-relaxed">
              Download admit cards, semester exam schedules, and marksheets.
            </p>
            <div className="mt-3 text-xs font-black text-amber-200 flex items-center gap-1">
              Student Examination Desk <ArrowRight size={14} />
            </div>
          </Link>

          {/* Card 3: Mint Emerald */}
          <Link 
            to="/campus#library"
            className="p-5.5 rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3 group-hover:scale-110 transition">
              <BookCheck size={22} className="text-emerald-200" />
            </div>
            <h3 className="text-base font-bold font-serif text-white">
              Central Library OPAC
            </h3>
            <p className="text-xs text-emerald-100 mt-1 leading-relaxed">
              Access 78,000+ volumes, DELNET, JSTOR and Shodhganga e-theses.
            </p>
            <div className="mt-3 text-xs font-black text-amber-200 flex items-center gap-1">
              Digital E-Library <ArrowRight size={14} />
            </div>
          </Link>

          {/* Card 4: Radiant Saffron */}
          <Link 
            to="/students#scholarships"
            className="p-5.5 rounded-3xl bg-gradient-to-br from-amber-500 to-orange-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3 group-hover:scale-110 transition">
              <Award size={22} className="text-yellow-200" />
            </div>
            <h3 className="text-base font-bold font-serif text-white">
              Scholarships & Welfare
            </h3>
            <p className="text-xs text-amber-100 mt-1 leading-relaxed">
              UP Post-Matric & National Scholarship verification guidelines.
            </p>
            <div className="mt-3 text-xs font-black text-white flex items-center gap-1">
              Financial Aid Portal <ArrowRight size={14} />
            </div>
          </Link>

        </div>
      </section>

      {/* 4. ABOUT THE INSTITUTION & TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Context */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950 text-[#1E40AF] dark:text-blue-300 text-xs font-black uppercase tracking-wider border border-blue-200 dark:border-blue-800">
              <Landmark size={15} className="text-[#2563EB]" />
              Heritage Meets Innovation
            </div>

            <h2 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white leading-tight">
              A Respected Academic Beacon of Prayagraj Since 1970
            </h2>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              Established in 1970, <strong className="text-slate-900 dark:text-white">Iswar Saran Degree College (ISDC)</strong> is a premier constituent postgraduate college of the illustrious <strong className="text-[#2563EB] dark:text-blue-400">University of Allahabad</strong>. Situated in Salori–Govindpur, Prayagraj, the college is named in holy reverence of Mahatma Gandhi’s devoted disciple and national social reformer <strong>Babu Iswar Saran</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#2563EB] flex-shrink-0">
                  <CheckCircle size={18} />
                </div>
                <div>
                  <strong className="block text-slate-900 dark:text-white font-bold">Academic Discipline</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-xs">Structured curriculum under University of Allahabad norms.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-950 text-[#EA580C] flex-shrink-0">
                  <CheckCircle size={18} />
                </div>
                <div>
                  <strong className="block text-slate-900 dark:text-white font-bold">Research Culture</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-xs">Doctoral centers, ICSSR projects and refereed journals.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-[#059669] flex-shrink-0">
                  <CheckCircle size={18} />
                </div>
                <div>
                  <strong className="block text-slate-900 dark:text-white font-bold">Public Service Ethos</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-xs">NSS, NCC, and Legal Aid clinics for societal development.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950 text-[#E11D48] flex-shrink-0">
                  <CheckCircle size={18} />
                </div>
                <div>
                  <strong className="block text-slate-900 dark:text-white font-bold">Holistic Sports</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-xs">Turf cricket, tennis, basketball, and athletic tracks.</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-[#2563EB] dark:text-blue-400 hover:underline"
              >
                <span>Read Full Institutional History & Accreditation</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Right: Interactive Historical Timeline */}
          <div className="lg:col-span-5 bg-white dark:bg-[#0F172A] p-7 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
            <h3 className="text-base font-bold font-serif text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Clock size={18} className="text-[#2563EB]" />
              Historical Milestones
            </h3>

            <div className="space-y-4">
              {timelineEvents.slice(0, 4).map((evt, idx) => (
                <div key={idx} className="flex items-start gap-3 relative">
                  <div className="flex flex-col items-center">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#1D4ED8] text-white text-xs font-bold flex items-center justify-center shadow-md">
                      {evt.year.slice(2)}'
                    </span>
                    {idx !== 3 && <div className="w-0.5 h-12 bg-blue-200 dark:bg-slate-700 my-1"></div>}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1E40AF] dark:text-blue-300">
                      {evt.year} — {evt.title}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug font-medium">
                      {evt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
              <Link to="/about#timeline" className="text-xs text-[#2563EB] font-bold hover:underline">
                View Complete 50+ Year Journey →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 5. VISION AND MISSION (VIBRANT GLOW CARDS) */}
      <section id="vision" className="bg-gradient-to-b from-blue-50/70 via-slate-50 to-white dark:from-[#0B1120] dark:via-[#0F172A] dark:to-[#0B1120] py-16 border-y border-slate-200 dark:border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black text-[#2563EB] uppercase tracking-wider">
              Strategic Foundation
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white mt-1">
              Our Vision & Mission
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 font-medium">
              Guiding principles that steer academic rigor, constitutional values, and research innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Vision Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-white to-blue-50/50 dark:from-[#0F172A] dark:to-[#1E293B] shadow-xl border border-blue-200 dark:border-blue-900/60 relative overflow-hidden group hover:border-[#2563EB] transition-all">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] text-white flex items-center justify-center shadow-lg mb-5">
                <Sparkles size={24} className="text-yellow-300" />
              </div>

              <h3 className="text-xl font-bold font-serif text-[#1E40AF] dark:text-blue-300 mb-3">
                Our Institutional Vision
              </h3>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-serif italic">
                "{visionMission.vision}"
              </p>

              <div className="mt-6 pt-4 border-t border-blue-100 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 font-medium">
                Rooted in the eternal ideals of Babu Iswar Saran & Mahamana Madan Mohan Malaviya.
              </div>
            </div>

            {/* Mission Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-white to-amber-50/50 dark:from-[#0F172A] dark:to-[#1E293B] shadow-xl border border-amber-200 dark:border-amber-900/60 relative overflow-hidden group hover:border-[#FF6B00] transition-all">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-[#FF6B00] to-[#F59E0B] text-white flex items-center justify-center shadow-lg mb-5">
                <ShieldCheck size={24} />
              </div>

              <h3 className="text-xl font-bold font-serif text-[#C2410C] dark:text-amber-300 mb-3">
                Our Mission Directives
              </h3>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                {visionMission.mission.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B00] mt-1.5 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 6. PRINCIPAL'S MESSAGE WITH VIVID ROYAL ACCENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Formal Portrait Frame */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative p-2.5 bg-gradient-to-tr from-[#2563EB] via-[#FF6B00] to-[#BE123C] rounded-3xl shadow-2xl">
                <div className="w-48 h-56 sm:w-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                    alt="Principal Prof. Anand Kumar Srivastava"
                    className="w-full h-full object-cover grayscale contrast-125"
                  />
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-base sm:text-lg font-black font-serif text-slate-900 dark:text-white">
                  {collegeInfo.principalName}
                </h4>
                <p className="text-xs text-[#2563EB] dark:text-blue-400 font-bold mt-0.5">
                  {collegeInfo.principalDesignation}
                </p>
                <span className="inline-block mt-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-[#1E40AF] dark:text-blue-300 text-[11px] font-bold border border-blue-200 dark:border-blue-800">
                  Iswar Saran Degree College, Prayagraj
                </span>
              </div>
            </div>

            {/* Message Content */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#2563EB] dark:text-blue-400 uppercase tracking-widest">
                <Award size={15} />
                Leadership Address
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-serif text-slate-900 dark:text-white">
                Principal’s Welcome Note
              </h3>

              <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-3 leading-relaxed font-medium">
                <p className="font-serif italic text-base text-slate-800 dark:text-slate-200 border-l-4 border-[#2563EB] pl-3 py-1">
                  “Welcome to Iswar Saran Degree College, where tradition meets modern education. Our institution is committed to nurturing academic excellence, research aptitude, ethical values, and leadership qualities among students.”
                </p>
                <p>
                  As a proud constituent college of the University of Allahabad, ISDC takes immense pride in providing a dynamic ecosystem where underprivileged and meritorious learners alike find fertile ground to blossom. We blend time-honored humanities scholarship with modern science simulations, legal jurisprudence, and career skills.
                </p>
                <p>
                  Our faculty members actively publish in top-indexed international journals, mentor Ph.D. scholars, and instill constitutional integrity. I invite you to explore our vibrant academic community and become part of our glorious journey.
                </p>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <Link
                  to="/about#principal"
                  className="px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition shadow-md flex items-center gap-1.5"
                >
                  <span>Read Full Message & Profile</span>
                  <ChevronRight size={15} />
                </Link>

                <a
                  href={`mailto:${collegeInfo.email}`}
                  className="text-xs text-slate-600 dark:text-slate-300 hover:text-[#2563EB] font-bold"
                >
                  Write to Principal’s Desk →
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. ACADEMIC FACULTIES SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-black text-[#2563EB] uppercase tracking-wider">
              Centers of Scholarship
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white mt-1">
              Academic Faculties & Departments
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-medium">
              Multidisciplinary learning programs aligned with NEP 2020 and University of Allahabad.
            </p>
          </div>

          <Link
            to="/academics"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline"
          >
            <span>Explore All 22+ Departments</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculties.map((fac) => (
            <div
              key={fac.id}
              className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-2xl transition-all duration-300 p-6 flex flex-col justify-between group hover:border-[#2563EB]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-black px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950 text-[#1E40AF] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {fac.code}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Dean: {fac.dean}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white group-hover:text-[#2563EB] transition-colors">
                  {fac.name}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed line-clamp-2 font-medium">
                  {fac.description}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Key Departments ({fac.departments.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {fac.departments.slice(0, 4).map((d, i) => (
                      <span
                        key={i}
                        onClick={() => openDepartment({ ...d, facultyName: fac.name })}
                        className="cursor-pointer text-[11px] font-semibold bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-300 hover:text-[#2563EB] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 transition"
                      >
                        {d.name}
                      </span>
                    ))}
                    {fac.departments.length > 4 && (
                      <span className="text-[11px] text-slate-400 px-1.5 py-1">
                        +{fac.departments.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <Link
                  to={`/academics#${fac.id}`}
                  className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
                >
                  Faculty Portal <ChevronRight size={13} />
                </Link>
                <button
                  onClick={openAdmission}
                  className="text-[11px] font-bold text-slate-500 hover:text-[#FF6B00] cursor-pointer"
                >
                  Check Eligibility
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. SPORTS & CAMPUS LIFE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#BE123C] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-yellow-400/20 via-transparent to-black/50 pointer-events-none"></div>
          
          <div className="relative z-10 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-yellow-300 text-xs font-black uppercase tracking-wider">
                <Trophy size={15} /> Sports & Physical Excellence
              </span>

              <h2 className="text-2xl sm:text-4xl font-black font-serif text-white leading-tight">
                Championship Turf Cricket, Synthetic Tennis & Basketball Arenas
              </h2>

              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-2xl font-medium">
                ISDC provides a state-of-the-art sports complex equipped with a BCCI standard turf cricket wicket and pavilion, floodlit synthetic basketball and lawn tennis courts, and a 400m athletic track fostering university champions.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/campus#sports"
                  className="px-7 py-3 rounded-2xl bg-[#FF6B00] hover:bg-[#EA580C] text-white text-xs font-black shadow-xl transition flex items-center gap-1.5"
                >
                  <span>Explore Sports Infrastructure</span>
                  <ArrowRight size={15} />
                </Link>

                <Link
                  to="/campus#gallery"
                  className="px-7 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold backdrop-blur-md border border-white/30 transition"
                >
                  Campus Photo Tour
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3 text-center">
              <div className="p-4 rounded-2xl bg-black/30 border border-white/20">
                <div className="text-xl font-black text-yellow-300 font-serif">Turf Pitch</div>
                <div className="text-[11px] text-blue-100 font-medium">With Pavilion</div>
              </div>
              <div className="p-4 rounded-2xl bg-black/30 border border-white/20">
                <div className="text-xl font-black text-cyan-300 font-serif">Synthetic</div>
                <div className="text-[11px] text-blue-100 font-medium">Tennis & Basketball</div>
              </div>
              <div className="p-4 rounded-2xl bg-black/30 border border-white/20">
                <div className="text-xl font-black text-yellow-300 font-serif">400m</div>
                <div className="text-[11px] text-blue-100 font-medium">Athletics Cinder Track</div>
              </div>
              <div className="p-4 rounded-2xl bg-black/30 border border-white/20">
                <div className="text-xl font-black text-cyan-300 font-serif">Multi-Gym</div>
                <div className="text-[11px] text-blue-100 font-medium">& Yoga Pavilion</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. VIVID ADMISSION CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-[#FF6B00] via-[#EA580C] to-[#BE123C] rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="max-w-3xl mx-auto relative z-10 space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-yellow-200 bg-black/25 px-4 py-1.5 rounded-full border border-white/20">
              University of Allahabad Admissions 2026-27
            </span>

            <h2 className="text-2xl sm:text-4xl font-black font-serif text-white">
              Begin Your Academic Journey at ISDC Prayagraj
            </h2>

            <p className="text-xs sm:text-sm text-yellow-100 leading-relaxed font-medium">
              Explore our Undergraduate, Postgraduate, Integrated Law (B.A. LL.B.), and Doctoral research opportunities with top faculty mentorship.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={openAdmission}
                className="px-8 py-3.5 rounded-2xl bg-white text-[#EA580C] font-black text-sm shadow-2xl hover:bg-yellow-50 hover:scale-105 transition-all cursor-pointer"
              >
                Apply Online Now
              </button>

              <Link
                to="/admissions"
                className="px-8 py-3.5 rounded-2xl bg-black/35 hover:bg-black/45 text-white font-bold text-sm border border-white/40 transition"
              >
                View Cut-Off Schedules
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
