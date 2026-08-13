import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, BookOpen, Award, Users, 
  ArrowRight, Sparkles, Building2, ShieldCheck, 
  Landmark, Trophy, ChevronRight, ChevronLeft, Calendar, 
  CheckCircle, FileText, Download, ExternalLink,
  Search, BookCheck, Clock, Image as ImageIcon, ZoomIn, 
  Layers, Eye, Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { collegeInfo, statistics, timelineEvents, visionMission, faculties, quickNotices } from '../data/collegeData';
import { useModals } from '../context/ModalContext';

export const Home = () => {
  const { openAdmission, openDepartment, openLightbox } = useModals();

  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [galleryCategory, setGalleryCategory] = useState('All');
  const [homeLightboxImage, setHomeLightboxImage] = useState(null);

  const heroSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80",
      badge: "University of Allahabad Constituent PG College",
      title: "Heritage Meets Innovation",
      subtitle: "More than five decades of academic excellence, research, discipline, and student development.",
      primaryCtaText: "Explore Admissions 2026",
      primaryAction: "admission",
      secondaryCtaText: "Academic Programs",
      secondaryLink: "/academics"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1920&q=80",
      badge: "Central Automated Library & Digital OPAC",
      title: "Knowledge Without Boundaries",
      subtitle: "Access over 78,000+ volumes, international refereed journals, DELNET, and Shodhganga e-repositories.",
      primaryCtaText: "Explore Central Library",
      primaryLink: "/campus#library",
      secondaryCtaText: "Campus Tour",
      secondaryLink: "/campus"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80",
      badge: "Sports & Physical Excellence",
      title: "Championship Turf Cricket & Athletics",
      subtitle: "State-of-the-art sports complex with turf cricket wicket, synthetic basketball courts and athletic tracks.",
      primaryCtaText: "Sports Facilities",
      primaryLink: "/campus#sports",
      secondaryCtaText: "Photo Gallery",
      secondaryLink: "/gallery"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1920&q=80",
      badge: "NEP 2020 Aligned Multidisciplinary Studies",
      title: "Modern Classrooms & Research Labs",
      subtitle: "Interactive smart podiums, digital simulation labs, and doctoral research guidance under eminent professors.",
      primaryCtaText: "Doctoral Research",
      primaryLink: "/research",
      secondaryCtaText: "View Departments",
      secondaryLink: "/academics"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=80",
      badge: "Faculty of Law • Bar Council of India Approved",
      title: "Legal Jurisprudence & Moot Courts",
      subtitle: "5-Year Integrated B.A. LL.B. (Hons.) curriculum with active legal aid clinics and mock courtroom trials.",
      primaryCtaText: "Law Admissions 2026",
      primaryAction: "admission",
      secondaryCtaText: "Faculty of Law",
      secondaryLink: "/academics#law"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const slide = heroSlides[currentSlide];

  // Homepage Image Sections Data
  const campusFeaturedImages = [
    {
      id: 1,
      title: "Main Administrative & Academic Building",
      category: "Academic",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80",
      desc: "Historic foundation block established in 1970 with green lawns and council chambers."
    },
    {
      id: 2,
      title: "Central Reference Library & E-Reading Hall",
      category: "Library",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80",
      desc: "Fully automated OPAC library housing 78,000+ titles, thesis repositories and e-journals."
    },
    {
      id: 3,
      title: "Championship Turf Cricket Pavilion",
      category: "Sports",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80",
      desc: "Standard turf pitch and sports pavilion for University of Allahabad cricket leagues."
    },
    {
      id: 4,
      title: "Synthetic Basketball & Tennis Courts",
      category: "Sports",
      image: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=1000&q=80",
      desc: "All-weather acrylic synthetic court with LED floodlights for night tournaments."
    },
    {
      id: 5,
      title: "Smart Hybrid Classrooms & Lecture Halls",
      category: "Academic",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
      desc: "Digital smart boards with lecture capture capability for NEP 2020 blended learning."
    },
    {
      id: 6,
      title: "Advanced Computing & Science Research Labs",
      category: "Research",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80",
      desc: "High-speed networked computing nodes, instrumentation and science simulation suites."
    }
  ];

  const recentEventGlimpses = [
    {
      title: "Annual Convocation & Degree Distribution",
      date: "Academic Session 2025-26",
      src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80",
      tag: "Convocation"
    },
    {
      title: "National Conference on Gandhian Philosophy & Society",
      date: "Auditorium Hall",
      src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80",
      tag: "National Seminar"
    },
    {
      title: "Tarang Inter-College Annual Cultural Fest",
      date: "Main Amphitheatre",
      src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
      tag: "Cultural Fest"
    },
    {
      title: "Moot Court Competition - Faculty of Law",
      date: "Legal Trial Hall",
      src: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80",
      tag: "Law Moot"
    }
  ];

  const filteredFeatured = galleryCategory === 'All'
    ? campusFeaturedImages
    : campusFeaturedImages.filter(img => img.category === galleryCategory);

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      
      {/* 1. HERO SECTION WITH IMAGE CAROUSEL (LIGHT & BLUE THEME) */}
      <section className="relative min-h-[85vh] sm:min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#0A192F]">
        
        {/* Animated Carousel Slide Background */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-0"
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Elegant Deep Blue Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F]/95 via-[#0F274A]/80 to-[#1E40AF]/40"></div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 text-center text-white">
          
          <motion.div
            key={`content-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            {/* Affiliation Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-900/80 backdrop-blur-md border border-blue-400/40 text-blue-200 text-xs sm:text-sm font-semibold mb-6 shadow-lg">
              <Sparkles size={14} className="text-blue-300" />
              <span>{slide.badge}</span>
            </div>

            {/* College Identification */}
            <div className="flex justify-center mb-5">
              <div className="w-18 h-18 sm:w-22 sm:h-22 p-2 bg-white rounded-2xl shadow-2xl border-2 border-blue-400">
                <img src="/logo.svg" alt="ISDC Crest" className="w-full h-full object-contain" />
              </div>
            </div>

            <span className="block text-xs sm:text-sm font-bold text-blue-300 tracking-[0.25em] uppercase mb-2">
              ईश्वर शरण डिग्री कॉलेज, प्रयागराज (Estd. 1970)
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-serif tracking-tight leading-tight text-white drop-shadow-md">
              {slide.title}
            </h1>

            <div className="h-1 w-32 bg-blue-400 mx-auto my-5 rounded-full"></div>

            <p className="text-base sm:text-lg md:text-xl text-blue-100 font-light max-w-3xl mx-auto leading-relaxed">
              “{slide.subtitle}”
            </p>

            {/* Slide Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {slide.primaryAction === 'admission' ? (
                <button
                  onClick={openAdmission}
                  className="px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-xl transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{slide.primaryCtaText}</span>
                  <ArrowRight size={16} />
                </button>
              ) : (
                <Link
                  to={slide.primaryLink || '/admissions'}
                  className="px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-xl transition-all flex items-center gap-2"
                >
                  <span>{slide.primaryCtaText}</span>
                  <ArrowRight size={16} />
                </Link>
              )}

              <Link
                to={slide.secondaryLink || '/academics'}
                className="px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-md border border-white/25 transition-all flex items-center gap-1.5"
              >
                <span>{slide.secondaryCtaText}</span>
                <ChevronRight size={15} />
              </Link>
            </div>
          </motion.div>

        </div>

        {/* Carousel Prev / Next Controls */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/40 hover:bg-blue-600/80 text-white backdrop-blur-sm transition cursor-pointer border border-white/20"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={handleNextSlide}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/40 hover:bg-blue-600/80 text-white backdrop-blur-sm transition cursor-pointer border border-white/20"
          aria-label="Next Slide"
        >
          <ChevronRight size={20} />
        </button>

        {/* Carousel Indicator Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentSlide === idx 
                  ? 'w-8 bg-blue-400' 
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </section>

      {/* 2. CLEAN BLUE STATISTICS BAR */}
      <section className="relative z-20 -mt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#0F274A] rounded-2xl shadow-xl border border-blue-100 dark:border-blue-900/60 p-6 sm:p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-blue-50 dark:divide-blue-900/40">
            {statistics.map((stat, idx) => (
              <div key={idx} className="pt-4 sm:pt-0 sm:px-2">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E40AF] dark:text-blue-400 font-serif">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100 mt-1">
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

      {/* 3. NEW IMAGE SECTION 1: CAMPUS INFRASTRUCTURE & LIFE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E40AF] dark:text-blue-400 uppercase tracking-wider mb-1">
              <Camera size={14} className="text-[#2563EB]" /> Visual Campus Tour
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 dark:text-white">
              Campus Infrastructure & Highlights
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Explore our historic heritage structures, modern research laboratories, central library, and championship athletic facilities.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar flex-shrink-0">
            {['All', 'Academic', 'Library', 'Sports', 'Research'].map((cat) => (
              <button
                key={cat}
                onClick={() => setGalleryCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  galleryCategory === cat
                    ? 'bg-[#1E40AF] text-white shadow-xs'
                    : 'bg-blue-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-100'
                }`}
              >
                {cat}
              </button>
            ))}
            <Link
              to="/gallery"
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-[#1E40AF] dark:text-blue-300 bg-blue-100/70 dark:bg-blue-900/40 hover:bg-blue-200 transition flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>

        {/* 6-Card Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeatured.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox({ title: item.title, category: item.category, image: item.image, description: item.desc })}
              className="group relative bg-white dark:bg-[#0F274A] rounded-2xl overflow-hidden border border-blue-100 dark:border-blue-900/60 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              {/* Image with Zoom Overlay */}
              <div className="aspect-16/10 overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                <img
                  src={item.image}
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
                  {item.category}
                </span>
              </div>

              {/* Caption */}
              <div className="p-4">
                <h3 className="text-sm font-bold font-serif text-slate-900 dark:text-white group-hover:text-[#1E40AF] dark:group-hover:text-blue-300 transition line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-3 pt-2 border-t border-blue-50 dark:border-blue-900/40 flex items-center justify-between text-[11px] font-semibold text-[#2563EB]">
                  <span className="flex items-center gap-1">
                    <Eye size={12} /> View Details
                  </span>
                  <span>ISDC Campus →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. NEW IMAGE SECTION 2: GLIMPSES OF ISDC (ACADEMIC EVENTS, CONVOCATION & SPORTS) */}
      <section className="bg-gradient-to-b from-[#F0F7FF] to-white dark:from-[#0A192F] dark:to-[#0B1120] py-16 border-y border-blue-100 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-[#1E40AF] dark:text-blue-400 uppercase tracking-wider">
                Photo Archive
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 dark:text-white mt-1">
                Glimpses of ISDC & Academic Life
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Snapshots from annual convocations, national symposia, youth cultural fests, and student achievements.
              </p>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-xs transition"
            >
              <ImageIcon size={14} />
              <span>Explore Complete Gallery</span>
            </Link>
          </div>

          {/* 4 Featured Event Cards with High-Res Photos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recentEventGlimpses.map((evt, idx) => (
              <div
                key={idx}
                onClick={() => openLightbox({ title: evt.title, category: evt.tag, image: evt.src, description: `${evt.title} held at ${evt.date}.` })}
                className="group bg-white dark:bg-[#0F274A] rounded-2xl overflow-hidden border border-blue-100 dark:border-blue-900/60 shadow-xs hover:shadow-lg transition cursor-pointer"
              >
                <div className="aspect-4/3 overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                  <img
                    src={evt.src}
                    alt={evt.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition"></div>
                  <span className="absolute bottom-2 left-2 bg-[#1E40AF]/90 text-white text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-xs">
                    {evt.tag}
                  </span>
                </div>

                <div className="p-3.5">
                  <div className="text-[11px] text-slate-400 font-medium">{evt.date}</div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1 group-hover:text-[#1E40AF] dark:group-hover:text-blue-300 transition line-clamp-2">
                    {evt.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. ABOUT THE INSTITUTION & TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-[#1E40AF] dark:text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-200 dark:border-blue-900">
              <Landmark size={14} className="text-[#2563EB]" />
              Heritage Meets Innovation
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-slate-900 dark:text-white leading-tight">
              A Respected Academic Beacon of Prayagraj Since 1970
            </h2>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              Established in 1970, <strong className="text-slate-900 dark:text-white">Iswar Saran Degree College (ISDC)</strong> is a premier constituent postgraduate college of the illustrious <strong className="text-[#1E40AF] dark:text-blue-400">University of Allahabad</strong>. Situated in Salori–Govindpur, Prayagraj, the college is named in holy reverence of Mahatma Gandhi’s devoted disciple and national social reformer <strong>Babu Iswar Saran</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-[#0F274A] border border-blue-100 dark:border-blue-900/60 shadow-xs">
                <CheckCircle size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 dark:text-white">Academic Discipline</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-xs">Structured curriculum under University of Allahabad norms.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-[#0F274A] border border-blue-100 dark:border-blue-900/60 shadow-xs">
                <CheckCircle size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 dark:text-white">Research Culture</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-xs">Doctoral centers, ICSSR projects and refereed journals.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-[#0F274A] border border-blue-100 dark:border-blue-900/60 shadow-xs">
                <CheckCircle size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 dark:text-white">Public Service Ethos</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-xs">NSS, NCC, and Legal Aid clinics for societal development.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-[#0F274A] border border-blue-100 dark:border-blue-900/60 shadow-xs">
                <CheckCircle size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 dark:text-white">Holistic Sports</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-xs">Turf cricket, tennis, basketball, and athletic tracks.</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1E40AF] dark:text-blue-400 hover:underline"
              >
                <span>Read Full Institutional History & Accreditation</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#0F274A] p-6 rounded-2xl border border-blue-100 dark:border-blue-900/60 shadow-md">
            <h3 className="text-base font-bold font-serif text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-blue-50 dark:border-blue-900/40 pb-3">
              <Clock size={16} className="text-[#2563EB]" />
              Historical Milestones
            </h3>

            <div className="space-y-4">
              {timelineEvents.slice(0, 4).map((evt, idx) => (
                <div key={idx} className="flex items-start gap-3 relative">
                  <div className="flex flex-col items-center">
                    <span className="w-7 h-7 rounded-full bg-[#1E40AF] text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                      {evt.year.slice(2)}'
                    </span>
                    {idx !== 3 && <div className="w-0.5 h-12 bg-blue-200 dark:bg-slate-700 my-1"></div>}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1E40AF] dark:text-blue-300">
                      {evt.year} — {evt.title}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                      {evt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-blue-50 dark:border-blue-900/40 text-center">
              <Link to="/about#timeline" className="text-xs text-[#2563EB] font-bold hover:underline">
                View Complete 50+ Year Journey →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 6. VISION & MISSION */}
      <section id="vision" className="bg-[#F0F7FF] dark:bg-[#0A192F] py-16 border-y border-blue-100 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#1E40AF] dark:text-blue-300 uppercase tracking-wider">
              Strategic Foundation
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-slate-900 dark:text-white mt-1">
              Our Vision & Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-[#0F274A] p-8 rounded-2xl shadow-sm border border-blue-100 dark:border-blue-900/60">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1E40AF] dark:text-blue-300 flex items-center justify-center mb-4">
                <Sparkles size={22} />
              </div>
              <h3 className="text-xl font-bold font-serif text-[#1E40AF] dark:text-blue-300 mb-3">
                Our Institutional Vision
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-serif italic">
                "{visionMission.vision}"
              </p>
            </div>

            <div className="bg-white dark:bg-[#0F274A] p-8 rounded-2xl shadow-sm border border-blue-100 dark:border-blue-900/60">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1E40AF] dark:text-blue-300 flex items-center justify-center mb-4">
                <ShieldCheck size={22} />
              </div>
              <h3 className="text-xl font-bold font-serif text-[#1E40AF] dark:text-blue-300 mb-3">
                Our Mission Directives
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {visionMission.mission.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E40AF] mt-2 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* 7. PRINCIPAL'S DESK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white dark:bg-[#0F274A] rounded-2xl border border-blue-100 dark:border-blue-900/60 p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4 text-center">
              <div className="w-48 h-56 sm:w-56 sm:h-64 mx-auto rounded-2xl overflow-hidden shadow-md border-2 border-blue-300 p-1 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                  alt="Principal Prof. Anand Kumar Srivastava"
                  className="w-full h-full object-cover grayscale contrast-125 rounded-xl"
                />
              </div>

              <div className="mt-4">
                <h4 className="text-base sm:text-lg font-bold font-serif text-slate-900 dark:text-white">
                  {collegeInfo.principalName}
                </h4>
                <p className="text-xs text-[#1E40AF] dark:text-blue-400 font-semibold mt-0.5">
                  {collegeInfo.principalDesignation}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E40AF] dark:text-blue-400 uppercase tracking-widest">
                <Award size={14} /> Leadership Address
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 dark:text-white">
                Principal’s Welcome Note
              </h3>

              <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-3 leading-relaxed">
                <p className="font-serif italic text-base text-slate-800 dark:text-slate-200 border-l-3 border-[#1E40AF] pl-3 py-1">
                  “Welcome to Iswar Saran Degree College, where tradition meets modern education. Our institution is committed to nurturing academic excellence, research aptitude, ethical values, and leadership qualities among students.”
                </p>
                <p>
                  As a proud constituent college of the University of Allahabad, ISDC takes immense pride in providing a dynamic ecosystem where learners blossom. We blend time-honored humanities scholarship with modern science simulations, legal jurisprudence, and career skills.
                </p>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <Link
                  to="/about#principal"
                  className="px-5 py-2.5 rounded-xl bg-[#1E40AF] hover:bg-[#1D4ED8] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
                >
                  <span>Read Full Profile</span>
                  <ChevronRight size={14} />
                </Link>
                <a
                  href={`mailto:${collegeInfo.email}`}
                  className="text-xs text-slate-600 dark:text-slate-300 hover:text-[#1E40AF] font-semibold"
                >
                  Write to Principal →
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. ACADEMIC FACULTIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-[#1E40AF] dark:text-blue-300 uppercase tracking-wider">
              Centers of Scholarship
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-slate-900 dark:text-white mt-1">
              Academic Faculties & Departments
            </h2>
          </div>

          <Link
            to="/academics"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E40AF] dark:text-blue-400 hover:underline"
          >
            <span>Explore All 22+ Departments</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculties.map((fac) => (
            <div
              key={fac.id}
              className="bg-white dark:bg-[#0F274A] rounded-2xl border border-blue-100 dark:border-blue-900/60 shadow-xs hover:shadow-md transition p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950 text-[#1E40AF] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {fac.code}
                  </span>
                  <span className="text-xs text-slate-500">
                    Dean: {fac.dean}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white">
                  {fac.name}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed line-clamp-2">
                  {fac.description}
                </p>

                <div className="mt-4 pt-3 border-t border-blue-50 dark:border-blue-900/40">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Key Departments ({fac.departments.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {fac.departments.slice(0, 4).map((d, i) => (
                      <span
                        key={i}
                        onClick={() => openDepartment({ ...d, facultyName: fac.name })}
                        className="cursor-pointer text-[11px] bg-blue-50/50 dark:bg-slate-800 hover:bg-blue-100 text-slate-700 dark:text-slate-300 px-2 py-1 rounded-md border border-blue-100 dark:border-slate-700 transition"
                      >
                        {d.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-blue-50 dark:border-blue-900/40 flex items-center justify-between">
                <Link
                  to={`/academics#${fac.id}`}
                  className="text-xs font-bold text-[#1E40AF] dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  Faculty Portal <ChevronRight size={13} />
                </Link>
                <button
                  onClick={openAdmission}
                  className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. ADMISSIONS CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#1E40AF] rounded-3xl p-8 sm:p-12 text-white text-center shadow-lg relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20">
              University of Allahabad Admissions 2026-27
            </span>

            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-white">
              Begin Your Academic Journey at ISDC Prayagraj
            </h2>

            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed font-light">
              Explore our Undergraduate, Postgraduate, Integrated Law (B.A. LL.B.), and Doctoral research opportunities with top faculty mentorship.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={openAdmission}
                className="px-8 py-3.5 rounded-xl bg-white text-[#1E40AF] font-bold text-sm shadow hover:bg-blue-50 transition cursor-pointer"
              >
                Apply Online Now
              </button>

              <Link
                to="/gallery"
                className="px-8 py-3.5 rounded-xl bg-blue-900/60 hover:bg-blue-900 text-white font-semibold text-sm border border-white/30 transition flex items-center gap-1.5"
              >
                <ImageIcon size={15} /> Campus Photo Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
