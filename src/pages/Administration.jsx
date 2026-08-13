import React from 'react';
import { 
  Building2, Shield, Award, Users, UserCheck, 
  FileText, Download, Mail, Phone, ExternalLink,
  ChevronRight, Sparkles, CheckCircle2, Landmark
} from 'lucide-react';
import { governanceStructure, collegeInfo } from '../data/collegeData';

export const Administration = () => {
  return (
    <div className="bg-[#FFFDF9] dark:bg-[#0E1626] text-gray-800 dark:text-gray-100 min-h-screen">
      
      {/* Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#0F284E] via-[#1B365D] to-[#2563EB] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-black/20 px-3 py-1 rounded-full inline-block mb-3 border border-blue-300/30">
            Institutional Governance & Leadership
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Administration & Statutory Bodies
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-light">
            Democratic governance, quality assurance frameworks, and transparent student-centric administration under University of Allahabad statues.
          </p>
        </div>
      </section>

      {/* Governing Body Section */}
      <section id="governing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
            Apex Oversight
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
            The Governing Body of ISDC
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2">
            Comprising eminent jurists, University nominees, trust patrons, and faculty representatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {governanceStructure.governingBody.map((member, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm hover:shadow-md transition space-y-2 hover:border-[#2563EB]"
            >
              <div className="text-xs font-bold text-[#2563EB] dark:text-blue-400 uppercase tracking-wider">
                {member.role}
              </div>
              <h3 className="text-base font-bold font-serif text-gray-900 dark:text-white">
                {member.name}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {member.designation}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Principal & Executive Administration */}
      <section id="admin" className="bg-[#F4F8FC] dark:bg-[#0A192F] py-16 border-y border-blue-200/50 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#1B365D] dark:text-blue-300 uppercase tracking-wider">
              Executive Administration
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
              College Administrative Officers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {governanceStructure.collegeAdmin.map((admin, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm hover:border-[#2563EB] transition flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {admin.role}
                  </span>
                  <h3 className="text-base font-bold font-serif text-gray-900 dark:text-white mt-3">
                    {admin.name}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 text-xs space-y-1">
                  {admin.email && (
                    <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                      <Mail size={13} className="text-[#2563EB]" />
                      <a href={`mailto:${admin.email}`} className="hover:underline">{admin.email}</a>
                    </div>
                  )}
                  {admin.phone && (
                    <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                      <Phone size={13} className="text-[#2563EB]" />
                      <span>{admin.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* IQAC (Internal Quality Assurance Cell) */}
      <section id="iqac" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-[#FFFDF9] to-[#EFF6FF] dark:from-[#111A2E] dark:to-[#172554] rounded-3xl border border-blue-200 dark:border-blue-800 p-8 sm:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/15 text-[#2563EB] dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
                <Award size={14} /> Quality Benchmark & Audits
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-gray-900 dark:text-white">
                Internal Quality Assurance Cell (IQAC)
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                The IQAC at ISDC is dedicated to continuous enhancement of academic curricula, student feedback analysis, faculty development programs, research ethics, and institutional benchmarking for NAAC and NIRF.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 dark:text-gray-300 pt-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#2563EB]" /> Annual Quality Assurance Reports (AQAR)
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#2563EB]" /> Academic & Administrative Audit (AAA)
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#2563EB]" /> Green & Energy Audits
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#2563EB]" /> Stakeholder Feedback Systems
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white dark:bg-gray-800 p-6 rounded-2xl border border-blue-100 dark:border-gray-700 shadow-sm space-y-3 text-center">
              <div className="text-xs font-bold text-gray-400 uppercase">Coordinator IQAC</div>
              <div className="text-base font-bold font-serif text-gray-900 dark:text-white">Dr. Manoj Kumar</div>
              <p className="text-xs text-gray-500">Associate Professor</p>
              <a 
                href="mailto:iqac@isdc.ac.in" 
                className="inline-block text-xs font-bold text-[#2563EB] hover:underline"
              >
                iqac@isdc.ac.in
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Administrative Cells & Services */}
      <section id="cells" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#1B365D] dark:text-blue-300 uppercase tracking-wider">
            Student & Statutory Support
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
            Administrative Cells & Committees
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {governanceStructure.administrativeCells.map((cell, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm hover:shadow-md transition space-y-2 flex flex-col justify-between hover:border-[#2563EB]"
            >
              <div>
                <h3 className="text-sm font-bold font-serif text-gray-900 dark:text-white">
                  {cell.name}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                  {cell.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-gray-800 text-[11px] text-[#2563EB] font-semibold">
                Convener: {cell.lead}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
