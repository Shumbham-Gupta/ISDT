import React, { useState, useEffect } from 'react';
import { Bell, ChevronRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { quickNotices } from '../data/collegeData';

export const NoticeTicker = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quickNotices.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const activeNotice = quickNotices[currentIndex];

  return (
    <div className="bg-gradient-to-r from-[#1E40AF] via-[#1D4ED8] to-[#EA580C] text-white text-xs sm:text-sm py-2 px-4 shadow-sm border-b border-blue-300/30">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 overflow-hidden w-full sm:w-auto">
          <span className="flex items-center gap-1.5 bg-[#FF6B00] text-white px-3 py-0.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-md flex-shrink-0 animate-pulse">
            <Bell size={13} />
            Live Alert
          </span>
          
          <div className="flex items-center gap-2 overflow-hidden truncate">
            <span className="text-amber-200 font-bold flex-shrink-0">[{activeNotice.category}]:</span>
            <Link
              to={activeNotice.link}
              className="text-white hover:text-amber-200 font-medium transition-colors truncate underline-offset-2 hover:underline inline-flex items-center gap-1"
            >
              {activeNotice.title}
              {activeNotice.isNew && (
                <span className="bg-red-500 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full text-white ml-1.5 shadow-sm">
                  NEW
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3.5 text-xs text-white/95 flex-shrink-0 font-semibold">
          <span className="flex items-center gap-1 bg-white/15 px-2.5 py-0.5 rounded-md text-amber-300 border border-white/20">
            <Sparkles size={13} className="text-yellow-300" /> NAAC B+ Grade
          </span>
          <span className="opacity-40">•</span>
          <span className="text-blue-100">Estd. 1970</span>
          <span className="opacity-40">•</span>
          <Link to="/admissions" className="text-yellow-300 hover:text-white font-bold flex items-center gap-1 hover:translate-x-0.5 transition">
            Admissions 2026-27 <ChevronRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
};
