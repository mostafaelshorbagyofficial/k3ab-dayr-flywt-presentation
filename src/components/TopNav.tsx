import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Language, NAV_ITEMS } from '../data/presentationData';

interface TopNavProps {
  lang: Language;
  setLang: (l: Language) => void;
  activeSection: string;
}

export const TopNav: React.FC<TopNavProps> = ({ lang, setLang, activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#101827]/88 backdrop-blur-xl border-b border-white/10 text-[#F7F5F0]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: ProMedia Logo + Campaign Name */}
        <button
          onClick={() => scrollTo('top')}
          className="flex items-center gap-3 shrink-0 cursor-pointer text-start"
          aria-label="Scroll to top"
        >
          <div className="bg-white rounded-md px-2 py-1 shadow-sm flex items-center justify-center">
            <img
              src="/assets/logos/promedia.jpg"
              alt="ProMedia"
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-[#F28C28]">
              {lang === 'en' ? 'PROMEDIA PRESENTS' : 'بروميديا تقدّم'}
            </span>
            <span className="text-xs font-display font-semibold mt-0.5 tracking-wide text-[#F7F5F0]/90">
              {lang === 'en' ? 'K3AB DAYR × FLY WT' : 'كعب داير × FLY WT'}
            </span>
          </div>
        </button>

        {/* Center: Smooth Anchor Section Links */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Campaign sections">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#F28C28] text-[#101827] font-semibold'
                    : 'text-[#A5AAB3] hover:text-[#F7F5F0] hover:bg-white/5'
                }`}
              >
                {item.label[lang]}
              </button>
            );
          })}
        </nav>

        {/* Right: Language Switcher + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center p-0.5 rounded-full border border-white/15 bg-white/5 text-[11px] font-semibold">
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#F28C28] text-[#101827]'
                  : 'text-[#A5AAB3] hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('ar')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'ar'
                  ? 'bg-[#F28C28] text-[#101827]'
                  : 'text-[#A5AAB3] hover:text-white'
              }`}
            >
              عربي
            </button>
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-1.5 rounded-lg border border-white/15 bg-white/5 text-[#F7F5F0] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Anchor Menu */}
      {mobileOpen && (
        <div className="xl:hidden px-4 py-3 bg-[#101827] border-t border-white/10 flex flex-wrap gap-2">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                  active ? 'bg-[#F28C28] text-[#101827] font-semibold' : 'bg-white/5 text-[#A5AAB3]'
                }`}
              >
                {item.label[lang]}
              </button>
            );
          })}
        </div>
      )}

      {/* Minimal Scroll Progress Bar */}
      <div className="h-[2.5px] w-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#F28C28] via-[#C6A46A] to-[#F28C28] origin-left rtl:origin-right"
          style={{ scaleX }}
        />
      </div>
    </header>
  );
};
