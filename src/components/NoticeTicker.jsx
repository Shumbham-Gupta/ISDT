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
    <div className="bg-[#1E40AF] text-white text-xs sm:text-sm py-2 px-4 shadow-xs border-b border-blue-400/20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 overflow-hidden w-full sm:w-auto">
          <span className="flex items-center gap-1.5 bg-[#2563EB] text-white px-3 py-0.5 rounded-full font-bold text-xs uppercase tracking-wider flex-shrink-0">
            <Bell size={12} />
            Notice
          </span>
          
          <div className="flex items-center gap-2 overflow-hidden truncate">
            <span className="text-blue-200 font-bold flex-shrink-0">[{activeNotice.category}]:</span>
            <Link
              to={activeNotice.link}
              className="text-white hover:text-blue-200 font-medium transition-colors truncate underline-offset-2 hover:underline inline-flex items-center gap-1"
            >
              {activeNotice.title}
              {activeNotice.isNew && (
                <span className="bg-blue-500 text-[10px] uppercase font-bold px-1.5 py-0.2 rounded text-white ml-1">
                  NEW
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3.5 text-xs text-blue-100 flex-shrink-0 font-medium">
          <span className="flex items-center gap-1 bg-white/10 px-2.5 py-0.5 rounded-md text-blue-100 border border-white/20">
            <Sparkles size={12} /> NAAC B+ Grade
          </span>
          <span className="opacity-40">•</span>
          <span>Estd. 1970</span>
          <span className="opacity-40">•</span>
          <Link to="/admissions" className="text-white hover:underline font-semibold flex items-center gap-1">
            Admissions 2026-27 <ChevronRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
};
