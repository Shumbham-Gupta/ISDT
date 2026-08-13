import React, { useState } from 'react';
import { 
  Building2, BookOpen, Microscope, Trophy, 
  Wifi, Sparkles, MapPin, ZoomIn, Activity, 
  CircleDot, Footprints, Zap, HeartPulse, ChevronRight
} from 'lucide-react';
import { campusFacilities, sportsFacilities } from '../data/collegeData';
import { useModals } from '../context/ModalContext';

export const Campus = () => {
  const { openLightbox, openAdmission } = useModals();
  const [galleryFilter, setGalleryFilter] = useState('All');

  const galleryImages = [
    { title: "Central Library Reading Hall", category: "Academic", src: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80", desc: "Automated Koha OPAC reading hall for 300+ research scholars." },
    { title: "Science & Computing Center", category: "Infrastructure", src: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80", desc: "120+ Core-i7 nodes with high-speed fiber optics." },
    { title: "Munshi Iswar Saran Auditorium", category: "Events", src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80", desc: "500-seat acoustic conference hall for national symposiums." },
    { title: "Championship Cricket Turf & Pavilion", category: "Sports", src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80", desc: "Standard turf pitch with commentary box and pavilion." },
    { title: "Synthetic Basketball Court", category: "Sports", src: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=1000&q=80", desc: "All-weather acrylic synthetic court with LED floodlights." },
    { title: "Smart Interactive Classrooms", category: "Digital", src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80", desc: "Digital interactive flat panels with hybrid lecture recording." }
  ];

  const filteredGallery = galleryFilter === 'All'
    ? galleryImages
    : galleryImages.filter(g => g.category === galleryFilter);

  return (
    <div className="bg-[#FFFDF9] dark:bg-[#0E1626] text-gray-800 dark:text-gray-100 min-h-screen">
      
      {/* Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#0F284E] via-[#1B365D] to-[#2563EB] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-black/20 px-3 py-1 rounded-full inline-block mb-3 border border-blue-300/30">
            World-Class Infrastructure
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Campus Life & Infrastructure
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-light">
            A lush, Wi-Fi-enabled green campus in Prayagraj offering cutting-edge digital learning, expansive libraries, and championship sports facilities.
          </p>
        </div>
      </section>

      {/* Campus Core Facilities Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {campusFacilities.map((fac, idx) => (
          <div
            key={fac.id}
            id={fac.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Image (5 cols) */}
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div 
                onClick={() => openLightbox(fac)}
                className="relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer border border-blue-200/80 dark:border-blue-900/60"
              >
                <img
                  src={fac.image}
                  alt={fac.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition flex items-center justify-center">
                  <div className="p-2.5 rounded-full bg-white/90 text-blue-900 shadow-md transform scale-90 group-hover:scale-100 transition">
                    <ZoomIn size={20} />
                  </div>
                </div>
              </div>
            </div>

            {/* Description (7 cols) */}
            <div className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                {fac.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-gray-900 dark:text-white">
                {fac.title}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB] dark:text-blue-400">
                {fac.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {fac.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {fac.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300">
                    <span className="w-2 h-2 rounded-full bg-[#2563EB] flex-shrink-0"></span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Sports Excellence Gallery */}
      <section id="sports" className="bg-[#F4F8FC] dark:bg-[#0A192F] py-16 border-y border-blue-200/50 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
              Athletic Arena
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
              Sports Excellence & Championship Grounds
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2">
              Cultivating physical vigor, team spirit, and university tournament champions across Prayagraj.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sportsFacilities.map((sport, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-[#111A2E] p-6 rounded-2xl border border-blue-100 dark:border-blue-900/60 shadow-sm hover:shadow-lg transition space-y-3 hover:border-[#2563EB]"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 flex items-center justify-center font-bold border border-blue-200 dark:border-blue-800">
                  <Trophy size={22} className="text-[#2563EB]" />
                </div>
                <h3 className="text-base font-bold font-serif text-gray-900 dark:text-white">
                  {sport.name}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {sport.spec}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Full-Width Campus Photo Tour */}
      <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-[#1B365D] dark:text-blue-300 uppercase tracking-wider">
              Visual Tour
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-gray-900 dark:text-white">
              Campus Gallery & Facilities
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Academic', 'Infrastructure', 'Sports', 'Events', 'Digital'].map((f) => (
              <button
                key={f}
                onClick={() => setGalleryFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  galleryFilter === f
                    ? 'bg-[#1B365D] text-white'
                    : 'bg-blue-50 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 hover:bg-blue-100'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((img, idx) => (
            <div
              key={idx}
              onClick={() => openLightbox(img)}
              className="group relative rounded-2xl overflow-hidden shadow-md cursor-pointer border border-blue-100 dark:border-blue-900/60 bg-white dark:bg-[#111A2E]"
            >
              <div className="aspect-4/3 overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-4">
                <span className="text-[10px] font-bold text-[#2563EB] uppercase tracking-wider">
                  {img.category}
                </span>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mt-1 group-hover:text-[#1B365D] dark:group-hover:text-blue-300 transition">
                  {img.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                  {img.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
};
