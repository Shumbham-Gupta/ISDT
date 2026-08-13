import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider } from './context/ModalContext';
import { NoticeTicker } from './components/NoticeTicker';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { AdmissionModal } from './components/AdmissionModal';
import { DepartmentModal } from './components/DepartmentModal';
import { ImageLightboxModal } from './components/ImageLightboxModal';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Academics } from './pages/Academics';
import { Admissions } from './pages/Admissions';
import { Research } from './pages/Research';
import { Campus } from './pages/Campus';
import { Administration } from './pages/Administration';
import { Students } from './pages/Students';
import { Alumni } from './pages/Alumni';
import { Contact } from './pages/Contact';

// Scroll to top helper component
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
};

export default function App() {
  return (
    <ThemeProvider>
      <ModalProvider>
        <div className="min-h-screen flex flex-col bg-[#FFFDF9] dark:bg-[#12161C] text-gray-800 dark:text-gray-100 selection:bg-[#E67E22] selection:text-white">
          <ScrollToTop />
          
          {/* Top Notice Ticker */}
          <NoticeTicker />

          {/* Sticky Modern Navbar */}
          <Navbar />

          {/* Page Routing */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/academics" element={<Academics />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/research" element={<Research />} />
              <Route path="/campus" element={<Campus />} />
              <Route path="/administration" element={<Administration />} />
              <Route path="/students" element={<Students />} />
              <Route path="/alumni" element={<Alumni />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          {/* Institutional Multi-Column Footer */}
          <Footer />

          {/* Interactive Modal System */}
          <SearchModal />
          <AdmissionModal />
          <DepartmentModal />
          <ImageLightboxModal />
        </div>
      </ModalProvider>
    </ThemeProvider>
  );
}
