import React, { useState } from 'react';
import { 
  Microscope, BookOpen, Award, FileText, 
  Sparkles, Globe, Download, Search, ExternalLink, 
  Users, CheckCircle2, ChevronRight, Bookmark
} from 'lucide-react';
import { researchHighlights, recentPublications } from '../data/collegeData';
import { useModals } from '../context/ModalContext';

export const Research = () => {
  const { openAdmission } = useModals();
  const [activeTag, setActiveTag] = useState('All');
  const [searchPaper, setSearchPaper] = useState('');

  const tags = ['All', 'Economics & Society', 'Archaeology', 'Commerce', 'Jurisprudence'];

  const filteredPapers = recentPublications.filter((p) => {
    const matchesTag = activeTag === 'All' || p.tag === activeTag;
    const matchesSearch = p.title.toLowerCase().includes(searchPaper.toLowerCase()) ||
                          p.authors.toLowerCase().includes(searchPaper.toLowerCase()) ||
                          p.journal.toLowerCase().includes(searchPaper.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="bg-[#FFFDF9] dark:bg-[#0E1626] text-gray-800 dark:text-gray-100 min-h-screen">
      
      {/* Research Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#0F284E] via-[#1B365D] to-[#2563EB] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-black/20 px-3 py-1 rounded-full inline-block mb-3 border border-blue-300/30">
            Scholarly Discovery & Innovation
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Research & Doctoral Studies
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-light">
            Fostering interdisciplinary inquiry, doctoral mentorship, refereed academic journals, and socio-economic field investigations.
          </p>
        </div>
      </section>

      {/* Animated Counter Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white dark:bg-[#111A2E] rounded-2xl shadow-xl border border-blue-200/80 dark:border-blue-900/60 p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-gray-100 dark:divide-gray-800">
            <div>
              <div className="text-2xl sm:text-4xl font-extrabold text-[#1B365D] dark:text-blue-400 font-serif">8</div>
              <div className="text-xs font-bold text-gray-900 dark:text-white mt-1">Research Departments</div>
              <div className="text-[10px] text-gray-500">Ph.D. Approved Centers</div>
            </div>
            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#2563EB] font-serif">180+</div>
              <div className="text-xs font-bold text-gray-900 dark:text-white mt-1">Ph.D. Scholars</div>
              <div className="text-[10px] text-gray-500">Active Dissertations</div>
            </div>
            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#1B365D] dark:text-blue-400 font-serif">650+</div>
              <div className="text-xs font-bold text-gray-900 dark:text-white mt-1">Academic Publications</div>
              <div className="text-[10px] text-gray-500">UGC-CARE & Scopus</div>
            </div>
            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#E67E22] font-serif">45+</div>
              <div className="text-xs font-bold text-gray-900 dark:text-white mt-1">Conferences Hosted</div>
              <div className="text-[10px] text-gray-500">National & International</div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
            Ecosystem of Inquiry
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
            Key Pillars of Research Culture at ISDC
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {researchHighlights.map((hl, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm hover:shadow-md transition hover:border-[#2563EB]"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 flex items-center justify-center font-bold">
                  <Microscope size={20} className="text-[#2563EB]" />
                </span>
                <span className="text-xs font-bold text-[#2563EB] px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
                  {hl.count}
                </span>
              </div>
              <h3 className="text-base font-bold font-serif text-gray-900 dark:text-white mb-2">
                {hl.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {hl.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* In-House Peer-Reviewed Research Journals */}
      <section className="bg-[#F4F8FC] dark:bg-[#0A192F] py-16 border-y border-blue-200/50 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#1B365D] dark:text-blue-300 uppercase tracking-wider">
              Scholarly Periodicals
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
              ISDC Peer-Reviewed Academic Journals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 flex items-center justify-center font-bold">
                <BookOpen size={20} />
              </div>
              <h3 className="text-base font-bold font-serif text-gray-900 dark:text-white">
                'Sharanika' Research Journal
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Bilingual multidisciplinary refereed journal publishing original papers in Humanities, Social Sciences, Literature, and History.
              </p>
              <div className="text-[11px] font-mono text-[#2563EB] pt-1">
                ISSN: 2320-8457 • Annual Publication
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-[#7B1E3A] dark:text-rose-400 flex items-center justify-center font-bold">
                <FileText size={20} />
              </div>
              <h3 className="text-base font-bold font-serif text-gray-900 dark:text-white">
                ISDC Law Journal (ISDCLJ)
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Peer-reviewed legal journal focusing on Constitutional jurisprudence, administrative law, cyber ethics, and human rights.
              </p>
              <div className="text-[11px] font-mono text-[#7B1E3A] dark:text-rose-400 pt-1">
                ISSN: 2456-1185 • Bi-Annual
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
                <Globe size={20} />
              </div>
              <h3 className="text-base font-bold font-serif text-gray-900 dark:text-white">
                Journal of Social Dynamics
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Interdisciplinary empirical research covering Indian sociology, rural economics, financial inclusion, and public policy.
              </p>
              <div className="text-[11px] font-mono text-emerald-600 pt-1">
                ISSN: 2394-5512 • Bi-Annual
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Publications Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
              Faculty & Scholar Output
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-gray-900 dark:text-white">
              Selected Recent Publications
            </h2>
          </div>

          <div className="relative w-full max-w-xs">
            <Search size={15} className="absolute left-3 top-2.5 text-blue-500" />
            <input
              type="text"
              placeholder="Search papers or authors..."
              value={searchPaper}
              onChange={(e) => setSearchPaper(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-blue-200 dark:border-blue-900 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
        </div>

        {/* Tag Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTag(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTag === t
                  ? 'bg-[#1B365D] text-white'
                  : 'bg-blue-50 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 hover:bg-blue-100'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredPapers.map((paper, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-[#111A2E] border border-blue-100 dark:border-blue-900/60 shadow-xs hover:border-[#2563EB] transition flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {paper.tag}
                  </span>
                  <span className="text-[11px] text-gray-400">
                    Year: {paper.year}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                  {paper.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Authors: <span className="font-semibold text-gray-800 dark:text-gray-200">{paper.authors}</span> • Journal: <span className="italic text-[#2563EB]">{paper.journal}</span>
                </p>
                <div className="text-[11px] font-mono text-gray-400">
                  DOI: {paper.doi}
                </div>
              </div>

              <button
                onClick={() => alert(`Accessing research paper repository: ${paper.title}`)}
                className="self-start md:self-auto px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-950 hover:bg-[#2563EB] hover:text-white text-[#1B365D] dark:text-blue-300 text-xs font-semibold transition flex items-center gap-1.5 flex-shrink-0 cursor-pointer border border-blue-200 dark:border-blue-800"
              >
                <ExternalLink size={13} />
                <span>View DOI / Abstract</span>
              </button>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
};
