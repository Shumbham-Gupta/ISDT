import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider } from './context/ModalContext';
import { NoticeTicker } from './components/NoticeTicker';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AdmissionModal } from './components/AdmissionModal';
import { SearchModal } from './components/SearchModal';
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
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';

// Scroll to top on navigation
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);
  return null;
};

export const App = () => {
  return (
    <ThemeProvider>
      <ModalProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors duration-200">
            {/* Live Ticker Ribbon */}
            <NoticeTicker />

            {/* Sticky Navigation */}
            <Navbar />

            {/* Main Content Viewport */}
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
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>

            {/* Standard Footer */}
            <Footer />

            {/* Global Modals */}
            <AdmissionModal />
            <SearchModal />
            <DepartmentModal />
            <ImageLightboxModal />
          </div>
        </Router>
      </ModalProvider>
    </ThemeProvider>
  );
};

export default App;
