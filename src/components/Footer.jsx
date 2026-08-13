import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Phone, Mail, Clock, ExternalLink, 
  ShieldCheck, Award, Heart, Sparkles, Send, 
  ChevronRight, Landmark, Image as ImageIcon
} from 'lucide-react';
import { collegeInfo } from '../data/collegeData';

export const Footer = () => {
  return (
    <footer className="bg-[#0A192F] text-slate-300 relative overflow-hidden border-t-2 border-blue-600">
      
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Identity & Crest (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-13 h-13 bg-white p-2 rounded-2xl shadow-md flex-shrink-0 border border-blue-300">
                <img src="/logo.svg" alt="ISDC Emblem" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-xs font-bold text-blue-300 uppercase tracking-wider block">
                  ईश्वर शरण डिग्री कॉलेज
                </span>
                <h3 className="text-lg font-bold font-serif text-white tracking-tight">
                  Iswar Saran Degree College
                </h3>
                <p className="text-[11px] text-blue-200 font-medium">
                  Constituent Postgraduate College • University of Allahabad
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Established in 1970 under the Gandhian inspiration of Babu Iswar Saran, offering UG, PG, B.A. LL.B., and Ph.D. degrees. Accredited with <strong className="text-white">NAAC B+ Grade</strong> and recognized under UGC 2(f) and 12(B).
            </p>

            <div className="pt-1 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-900/60 border border-blue-500/40 text-blue-200 text-xs font-semibold">
                <Award size={13} className="text-blue-300" /> NAAC B+ Grade
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-900/60 border border-blue-500/40 text-blue-200 text-xs font-semibold">
                <Sparkles size={13} className="text-blue-300" /> Estd. 1970
              </span>
            </div>
          </div>

          {/* Col 2: Academic Wings (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-300 border-b border-slate-800 pb-2">
              Academic Wings
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/academics#arts" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Faculty of Arts
                </Link>
              </li>
              <li>
                <Link to="/academics#science" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Faculty of Science
                </Link>
              </li>
              <li>
                <Link to="/academics#commerce" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Faculty of Commerce
                </Link>
              </li>
              <li>
                <Link to="/academics#law" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Faculty of Law
                </Link>
              </li>
              <li>
                <Link to="/academics#vocational" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> B.Voc. Studies
                </Link>
              </li>
              <li>
                <Link to="/research" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Doctoral Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Student & Gallery (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-300 border-b border-slate-800 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/admissions" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Admissions 2026-27
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Campus Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/students#exams" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Examination Notices
                </Link>
              </li>
              <li>
                <Link to="/students#scholarships" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> State Scholarships
                </Link>
              </li>
              <li>
                <Link to="/administration#iqac" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> IQAC Quality Cell
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors flex items-center gap-1">
                  <ChevronRight size={13} className="text-blue-400" /> Helpdesk & Grievance
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Secretariat Desk (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-300 border-b border-slate-800 pb-2">
              Secretariat Desk
            </h4>
            <div className="space-y-2 text-xs font-normal">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300">
                  Salori–Govindpur Link Road, Prayagraj (Allahabad), UP, PIN - 211004
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-blue-400 flex-shrink-0" />
                <span>+91 (0532) 2544520 / 2544522</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={14} className="text-blue-400 flex-shrink-0" />
                <a href={`mailto:${collegeInfo.email}`} className="hover:text-white text-blue-300 underline font-medium">
                  {collegeInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[11px] text-slate-400 pt-1">
                <Clock size={13} className="text-blue-400 flex-shrink-0" />
                <span>Mon – Sat: 10:00 AM – 5:00 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-normal">
          <div>
            © {new Date().getFullYear()} <span className="text-white font-semibold">Iswar Saran Degree College, Prayagraj</span>.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="https://allduniv.ac.in" target="_blank" rel="noreferrer" className="hover:text-blue-300 flex items-center gap-1">
              University of Allahabad <ExternalLink size={11} />
            </a>
            <span>•</span>
            <a href="https://ugc.gov.in" target="_blank" rel="noreferrer" className="hover:text-blue-300 flex items-center gap-1">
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
