import React from 'react';
import { 
  Landmark, Award, ShieldCheck, Clock, BookOpen, 
  Users, CheckCircle2, ChevronRight, Download, FileText,
  Sparkles, Globe, HeartHandshake, GraduationCap
} from 'lucide-react';
import { collegeInfo, timelineEvents, visionMission } from '../data/collegeData';
import { Link } from 'react-router-dom';
import { useModals } from '../context/ModalContext';

export const About = () => {
  const { openAdmission } = useModals();

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 min-h-screen">
      
      {/* Page Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C] text-white overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-black uppercase tracking-widest text-yellow-300 bg-black/25 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-white/20">
            Legacy of Prayagraj • Estd. 1970
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-serif drop-shadow-md">
            About Iswar Saran Degree College
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-medium">
            A premier constituent postgraduate college of the University of Allahabad dedicated to knowledge, ethics, social upliftment, and national integration.
          </p>
        </div>
      </section>

      {/* Institutional Profile & Genesis */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950 text-[#1E40AF] dark:text-blue-300 text-xs font-black uppercase tracking-wider border border-blue-200 dark:border-blue-800">
              <Landmark size={15} className="text-[#2563EB]" />
              Historical Genesis
            </div>

            <h2 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white">
              The Living Legacy of Babu Iswar Saran
            </h2>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              <strong className="text-slate-900 dark:text-white">Iswar Saran Degree College (ISDC)</strong> was founded in 1970 under the aegis of the <strong>Iswar Saran Ashram</strong>, an institution inspired by the Gandhian social transformation movement and blessed by Mahatma Gandhi himself. The college is named in holy tribute to <strong>Munshi Iswar Saran</strong>, a revered nationalist leader, advocate of the underprivileged, and close associate of Pandit Madan Mohan Malaviya.
            </p>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              Initially instituted to bring higher education within easy reach of the rural and semi-urban populace across the Ganga belt, ISDC has grown into a vibrant constituent postgraduate institution with over 9,000 students, modern research centers, Bar Council of India-approved legal studies, and advanced vocational tracks.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4.5 rounded-2xl bg-white dark:bg-[#0F172A] border border-blue-200 dark:border-slate-800 shadow-md">
                <div className="text-2xl font-black text-[#1E40AF] dark:text-blue-400 font-serif">1970</div>
                <div className="text-xs text-slate-700 dark:text-slate-300 font-bold">Year Established</div>
              </div>
              <div className="p-4.5 rounded-2xl bg-white dark:bg-[#0F172A] border border-orange-200 dark:border-slate-800 shadow-md">
                <div className="text-2xl font-black text-[#FF6B00] font-serif">NAAC B+</div>
                <div className="text-xs text-slate-700 dark:text-slate-300 font-bold">Quality Grade</div>
              </div>
              <div className="p-4.5 rounded-2xl bg-white dark:bg-[#0F172A] border border-rose-200 dark:border-slate-800 shadow-md">
                <div className="text-2xl font-black text-[#BE123C] dark:text-rose-400 font-serif">2(f) & 12(B)</div>
                <div className="text-xs text-slate-700 dark:text-slate-300 font-bold">UGC Recognition</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative p-3 bg-gradient-to-tr from-[#2563EB] via-[#FF6B00] to-[#BE123C] rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
                alt="ISDC Academic Building"
                className="w-full h-80 object-cover rounded-2xl"
              />
              <div className="p-4 bg-white dark:bg-[#0F172A] rounded-xl mt-3 text-center border border-slate-100 dark:border-slate-800 shadow-md">
                <div className="text-xs font-extrabold text-[#1E40AF] dark:text-blue-300 uppercase tracking-wider">
                  Campus Entrance & Administrative Block
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                  Salori–Govindpur Link Road, Prayagraj, UP
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Vision and Mission */}
      <section id="vision" className="bg-gradient-to-b from-blue-50/60 via-slate-50 to-white dark:from-[#0B1120] dark:via-[#0F172A] dark:to-[#0B1120] py-16 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black text-[#2563EB] uppercase tracking-wider">
              Institutional Core
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white mt-1">
              Vision & Mission Statements
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0F172A] shadow-xl border border-blue-200 dark:border-blue-900/60">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] text-white flex items-center justify-center mb-4 shadow-md">
                <Sparkles size={24} className="text-yellow-300" />
              </div>
              <h3 className="text-xl font-bold font-serif text-[#1E40AF] dark:text-blue-300 mb-3">
                Our Vision
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic font-serif">
                "{visionMission.vision}"
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-[#0F172A] shadow-xl border border-amber-200 dark:border-amber-900/60">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-[#FF6B00] to-[#F59E0B] text-white flex items-center justify-center mb-4 shadow-md">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold font-serif text-[#C2410C] dark:text-amber-300 mb-3">
                Our Mission Directives
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                {visionMission.mission.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* Historical Timeline */}
      <section id="timeline" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-black text-[#2563EB] uppercase tracking-wider">
            Chronicle of Growth
          </span>
          <h2 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white mt-1">
            Five Decades of Institutional Evolution
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 font-medium">
            Tracing ISDC's milestones from its inception in 1970 to its role as a premier constituent college today.
          </p>
        </div>

        <div className="relative border-l-2 border-blue-500 dark:border-blue-800 ml-4 sm:ml-32 space-y-10">
          {timelineEvents.map((evt, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-8 group">
              <div className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-[#2563EB] group-hover:bg-[#FF6B00] text-white text-xs font-bold flex items-center justify-center transition shadow-md">
                {idx + 1}
              </div>

              <div className="sm:-ml-36 sm:absolute sm:text-right sm:w-28 sm:top-1 font-serif font-black text-base text-[#2563EB] dark:text-blue-400">
                {evt.year}
              </div>

              <div className="p-6 rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-md group-hover:shadow-xl transition group-hover:border-[#2563EB]">
                <h3 className="text-base sm:text-lg font-bold font-serif text-slate-900 dark:text-white">
                  {evt.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed font-medium">
                  {evt.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Affiliation & NAAC Accreditation */}
      <section id="accreditation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-black text-[#2563EB] uppercase tracking-wider">
            Quality Credentials
          </span>
          <h2 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 dark:text-white mt-1">
            Affiliation, Accreditation & UGC Status
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F172A] border border-blue-200 dark:border-blue-900/60 shadow-lg text-center space-y-3">
            <div className="w-13 h-13 rounded-2xl bg-blue-100 dark:bg-blue-950 text-[#2563EB] flex items-center justify-center mx-auto shadow-sm">
              <Award size={26} />
            </div>
            <h3 className="text-base font-bold font-serif text-slate-900 dark:text-white">
              NAAC Accreditation
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
              Accredited with <strong className="text-[#2563EB]">B+ Grade</strong> by National Assessment and Accreditation Council (NAAC), certifying academic and infrastructural quality.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F172A] border border-orange-200 dark:border-amber-900/60 shadow-lg text-center space-y-3">
            <div className="w-13 h-13 rounded-2xl bg-orange-100 dark:bg-orange-950 text-[#EA580C] flex items-center justify-center mx-auto shadow-sm">
              <ShieldCheck size={26} />
            </div>
            <h3 className="text-base font-bold font-serif text-slate-900 dark:text-white">
              UGC 2(f) & 12(B) Recognition
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
              Recognized under sections 2(f) and 12(B) of the UGC Act 1956, receiving Central development and research project grants.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F172A] border border-rose-200 dark:border-rose-900/60 shadow-lg text-center space-y-3">
            <div className="w-13 h-13 rounded-2xl bg-rose-100 dark:bg-rose-950 text-[#E11D48] flex items-center justify-center mx-auto shadow-sm">
              <Landmark size={26} />
            </div>
            <h3 className="text-base font-bold font-serif text-slate-900 dark:text-white">
              University of Allahabad
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
              Prestigious Constituent Postgraduate College of the University of Allahabad (A Central University established in 1887).
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
