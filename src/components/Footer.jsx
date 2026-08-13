import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Phone, Mail, Clock, ExternalLink, 
  ShieldCheck, Award, Heart, Sparkles, Send, 
  ChevronRight, Landmark
} from 'lucide-react';
import { collegeInfo } from '../data/collegeData';

export const Footer = () => {
  return (
    <footer className="bg-[#0A1120] text-slate-300 relative overflow-hidden border-t-4 border-t-transparent [border-image:linear-gradient(to_right,#2563EB,#FF6B00,#BE123C,#F59E0B)_1]">
      
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF6B00]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Identity & Crest (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-white p-2 rounded-2xl shadow-xl flex-shrink-0 border-2 border-yellow-400">
                <img src="/logo.svg" alt="ISDC Emblem" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-xs font-black text-amber-400 uppercase tracking-wider block">
                  ईश्वर शरण डिग्री कॉलेज
                </span>
                <h3 className="text-lg font-black font-serif text-white tracking-tight">
                  Iswar Saran Degree College
                </h3>
                <p className="text-[11px] text-blue-300 font-semibold">
                  Constituent Postgraduate College • University of Allahabad
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              Established in 1970 under the Gandhian inspiration of Babu Iswar Saran, offering UG, PG, B.A. LL.B., and Ph.D. degrees. Accredited with <strong className="text-white">NAAC B+ Grade</strong> and recognized under UGC 2(f) and 12(B).
            </p>

            <div className="pt-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-900/60 border border-blue-500/40 text-blue-200 text-xs font-bold shadow-xs">
                <Award size={14} className="text-yellow-400" /> NAAC B+ Grade
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-orange-950/60 border border-orange-500/40 text-orange-200 text-xs font-bold shadow-xs">
                <Sparkles size={14} className="text-orange-400" /> Estd. 1970
              </span>
            </div>
          </div>

          {/* Col 2: Academic Portals (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FF6B00] border-b border-slate-800 pb-2">
              Academic Wings
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/academics#arts" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Faculty of Arts
                </Link>
              </li>
              <li>
                <Link to="/academics#science" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Faculty of Science
                </Link>
              </li>
              <li>
                <Link to="/academics#commerce" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Faculty of Commerce
                </Link>
              </li>
              <li>
                <Link to="/academics#law" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Faculty of Law (5-Yr)
                </Link>
              </li>
              <li>
                <Link to="/academics#vocational" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> B.Voc. Programs
                </Link>
              </li>
              <li>
                <Link to="/research" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Doctoral Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Student & Statutory Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#38BDF8] border-b border-slate-800 pb-2">
              Student & Statutory
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/admissions" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-[#FF6B00]" /> Admissions 2026-27 (CUET)
                </Link>
              </li>
              <li>
                <Link to="/students#exams" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-[#FF6B00]" /> Examination Hall & Results
                </Link>
              </li>
              <li>
                <Link to="/students#scholarships" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-[#FF6B00]" /> UP Scholarship & NSP Portal
                </Link>
              </li>
              <li>
                <Link to="/administration#iqac" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-[#FF6B00]" /> IQAC & AQAR Reports
                </Link>
              </li>
              <li>
                <Link to="/students#grievance" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-[#FF6B00]" /> Student Grievance Redressal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-[#FF6B00]" /> Anti-Ragging & RTI Helpline
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Institutional Secretariat & Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#F43F5E] border-b border-slate-800 pb-2">
              Secretariat Desk
            </h4>
            <div className="space-y-2.5 text-xs font-medium">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-rose-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300">
                  Salori–Govindpur Link Road, Prayagraj (Allahabad), UP, PIN - 211004
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-blue-400 flex-shrink-0" />
                <span>+91 (0532) 2544520 / 2544522</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-amber-400 flex-shrink-0" />
                <a href={`mailto:${collegeInfo.email}`} className="hover:text-white text-blue-300 underline font-semibold">
                  {collegeInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[11px] text-slate-400 pt-1">
                <Clock size={14} className="text-emerald-400 flex-shrink-0" />
                <span>Mon – Sat: 10:00 AM – 5:00 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-medium">
          <div>
            © {new Date().getFullYear()} <span className="text-white font-bold">Iswar Saran Degree College, Prayagraj</span>. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="https://allduniv.ac.in" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center gap-1">
              University of Allahabad <ExternalLink size={11} />
            </a>
            <span>•</span>
            <a href="https://ugc.gov.in" target="_blank" rel="noreferrer" className="hover:text-amber-400 flex items-center gap-1">
              UGC Portal <ExternalLink size={11} />
            </a>
            <span>•</span>
            <Link to="/contact" className="hover:text-white">
              Sitemap & Help
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
