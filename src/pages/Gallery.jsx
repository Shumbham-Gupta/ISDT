import React, { useState } from 'react';
import { 
  Image as ImageIcon, ZoomIn, Download, Filter, 
  Calendar, Tag, Search, X, ChevronLeft, ChevronRight, 
  Sparkles, Building2, Trophy, BookOpen, Users, Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const galleryItems = [
    {
      id: 1,
      title: "Central Administrative Block & Garden",
      category: "Campus & Infrastructure",
      date: "2026",
      src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
      description: "Historic main entrance and administrative pavilion of Iswar Saran Degree College."
    },
    {
      id: 2,
      title: "Central Automated Library Reading Room",
      category: "Research Labs & Library",
      date: "2026",
      src: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
      description: "Air-conditioned reference section with Koha OPAC terminals and 78,000+ volumes."
    },
    {
      id: 3,
      title: "Championship Turf Cricket Ground",
      category: "Sports & Tournaments",
      date: "2026",
      src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
      description: "Standard turf pitch and pavilion hosting Inter-University cricket tournaments."
    },
    {
      id: 4,
      title: "Annual Convocation Ceremony & Degree Award",
      category: "Cultural & Convocation",
      date: "2025",
      src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80",
      description: "Graduation procession honoring university rank holders and meritorious scholars."
    },
    {
      id: 5,
      title: "Computer Science & Advanced Computing Lab",
      category: "Research Labs & Library",
      date: "2026",
      src: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
      description: "High-speed networked terminals for data science, BCA and B.Voc software courses."
    },
    {
      id: 6,
      title: "BCCI Synthetic Basketball Court",
      category: "Sports & Tournaments",
      date: "2025",
      src: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=1200&q=80",
      description: "Floodlit acrylic multi-sport arena for basketball and volleyball championships."
    },
    {
      id: 7,
      title: "Munshi Iswar Saran Memorial Auditorium",
      category: "Academic Events & Seminars",
      date: "2026",
      src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
      description: "500-seat state-of-the-art acoustic auditorium hosting national conferences."
    },
    {
      id: 8,
      title: "Interactive Smart Classrooms & Lecture Theatres",
      category: "Campus & Infrastructure",
      date: "2026",
      src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
      description: "Equipped with digital podiums, hybrid webcasting and interactive smart displays."
    },
    {
      id: 9,
      title: "Moot Court Hall - Faculty of Law",
      category: "Academic Events & Seminars",
      date: "2026",
      src: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
      description: "Simulated courtroom for B.A. LL.B. student legal trials and national moot competitions."
    },
    {
      id: 10,
      title: "Tarang Inter-College Youth Cultural Fest",
      category: "Cultural & Convocation",
      date: "2025",
      src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
      description: "Annual cultural celebration featuring folk music, classical dance, and fine arts."
    },
    {
      id: 11,
      title: "Faculty Science Laboratories - Physics & Chemistry",
      category: "Research Labs & Library",
      date: "2026",
      src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
      description: "Modern equipment for undergraduate and postgraduate experimental research."
    },
    {
      id: 12,
      title: "Botanical Garden & Herbal Research Nursery",
      category: "Campus & Infrastructure",
      date: "2025",
      src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
      description: "Diverse flora and medicinal plant species for biological and environmental research."
    },
    {
      id: 13,
      title: "NSS & Community Social Service Outreach",
      category: "Student Life",
      date: "2026",
      src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80",
      description: "NSS volunteers conducting health and literacy camps across Prayagraj rural blocks."
    },
    {
      id: 14,
      title: "National Cadet Corps (NCC) Parade Contingent",
      category: "Student Life",
      date: "2026",
      src: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80",
      description: "NCC cadets during ceremonial flag-hoisting and Republic Day drill practices."
    },
    {
      id: 15,
      title: "Open Amphitheatre & Student Plaza",
      category: "Student Life",
      date: "2026",
      src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80",
      description: "Lush green courtyard for student discussions, literature circles, and debates."
    }
  ];

  const categories = [
    "All",
    "Campus & Infrastructure",
    "Academic Events & Seminars",
    "Sports & Tournaments",
    "Cultural & Convocation",
    "Research Labs & Library",
    "Student Life"
  ];

  const filteredItems = galleryItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleNextPhoto = (e) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % filteredItems.length);
    }
  };

  const handlePrevPhoto = (e) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 min-h-screen">
      
      {/* 1. Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#0F274A] via-[#1E40AF] to-[#2563EB] text-white overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-15"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-white/10 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-blue-300/30">
            Photo Archive & Campus Media
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-serif">
            ISDC Campus Photo Gallery
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-medium">
            Explore glimpses of institutional life, academic milestones, sports events, cultural convocations, and modern campus infrastructure.
          </p>
        </div>
      </section>

      {/* 2. Filters and Search Bar */}
      <section className="sticky top-24 z-30 bg-white/95 dark:bg-[#0F274A]/95 backdrop-blur-md border-b border-blue-100 dark:border-blue-900/60 shadow-xs py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActivePhotoIndex(null);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1E40AF] text-white shadow-sm'
                    : 'bg-blue-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-100 dark:hover:bg-blue-900/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64 flex-shrink-0">
            <Search size={15} className="absolute left-3 top-2.5 text-blue-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search photographs..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </div>
      </section>

      {/* 3. Photos Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Showing <span className="text-[#1E40AF] dark:text-blue-300 font-bold">{filteredItems.length}</span> photographs
          </div>
          {selectedCategory !== 'All' && (
            <button
              onClick={() => setSelectedCategory('All')}
              className="text-xs font-bold text-[#2563EB] hover:underline"
            >
              Clear Filter
            </button>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-[#0F274A] rounded-3xl border border-blue-100 dark:border-blue-900 p-8">
            <ImageIcon size={40} className="text-blue-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 dark:text-white">No photographs found</h3>
            <p className="text-xs text-slate-500 mt-1">Try switching categories or searching for other keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.03 }}
                onClick={() => setActivePhotoIndex(idx)}
                className="group relative bg-white dark:bg-[#0F274A] rounded-2xl overflow-hidden border border-blue-100 dark:border-blue-900/60 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                {/* Image Frame */}
                <div className="aspect-4/3 overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-blue-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="p-2.5 rounded-full bg-white/90 text-[#1E40AF] shadow-md transform scale-80 group-hover:scale-100 transition-transform">
                      <ZoomIn size={18} />
                    </div>
                  </div>
                  <span className="absolute top-2.5 right-2.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[10px] font-bold text-[#1E40AF] dark:text-blue-300 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-800">
                    {item.date}
                  </span>
                </div>

                {/* Caption Bar */}
                <div className="p-3.5">
                  <span className="text-[10px] font-bold text-[#2563EB] dark:text-blue-400 block uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white mt-1 group-hover:text-[#1E40AF] dark:group-hover:text-blue-300 transition line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* 4. High-Res Image Lightbox Modal */}
      <AnimatePresence>
        {activePhotoIndex !== null && filteredItems[activePhotoIndex] && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setActivePhotoIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl w-full bg-white dark:bg-[#0F274A] rounded-3xl overflow-hidden shadow-2xl border border-blue-200 dark:border-blue-800"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActivePhotoIndex(null)}
                className="absolute top-4 right-4 z-20 text-white bg-black/50 hover:bg-black/80 p-2 rounded-full transition cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              {/* Prev / Next Controls */}
              <button
                onClick={handlePrevPhoto}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white bg-black/50 hover:bg-black/80 p-2.5 rounded-full transition cursor-pointer"
                aria-label="Previous"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={handleNextPhoto}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white bg-black/50 hover:bg-black/80 p-2.5 rounded-full transition cursor-pointer"
                aria-label="Next"
              >
                <ChevronRight size={20} />
              </button>

              {/* Main Image Frame */}
              <div className="max-h-[65vh] overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={filteredItems[activePhotoIndex].src}
                  alt={filteredItems[activePhotoIndex].title}
                  className="w-full h-full object-contain max-h-[65vh]"
                />
              </div>

              {/* Information Drawer */}
              <div className="p-6 bg-white dark:bg-[#0F274A] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-blue-100 dark:border-blue-900/60">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#2563EB] uppercase">
                      {filteredItems[activePhotoIndex].category}
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-500 font-semibold">
                      Photo {activePhotoIndex + 1} of {filteredItems.length}
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold font-serif text-slate-900 dark:text-white mt-1">
                    {filteredItems[activePhotoIndex].title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {filteredItems[activePhotoIndex].description}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={filteredItems[activePhotoIndex].src}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-slate-800 text-[#1E40AF] dark:text-blue-300 text-xs font-bold hover:bg-blue-100 transition flex items-center gap-1.5"
                  >
                    <Download size={13} /> Download
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
