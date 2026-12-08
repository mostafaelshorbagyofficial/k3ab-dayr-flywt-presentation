import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  MonitorPlay,
  Grid2x2,
  Menu,
  X,
} from 'lucide-react';
import { Language, NAV_SECTIONS, SLIDES } from '../data/presentationData';

interface TopNavProps {
  lang: Language;
  setLang: (l: Language) => void;
  currentSlide: number;
  onNavigate: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  presentationMode: boolean;
  onTogglePresentationMode: () => void;
  onOpenOverview: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  lang,
  setLang,
  currentSlide,
  onNavigate,
  onPrev,
  onNext,
  isFullscreen,
  onToggleFullscreen,
  presentationMode,
  onTogglePresentationMode,
  onOpenOverview,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const slide = SLIDES[currentSlide];
  const isDark = slide.theme === 'dark';
  const isRtl = lang === 'ar';
  const progress = ((currentSlide + 1) / SLIDES.length) * 100;

  if (presentationMode) {
    return (
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 opacity-20 hover:opacity-100 transition-opacity duration-300">
        <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-[#101827]/85 text-[#F7F5F0] border border-white/15 backdrop-blur-md">
          {String(currentSlide + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
        </span>
        <button
          onClick={onTogglePresentationMode}
          title={lang === 'en' ? 'Exit Presentation Mode' : 'إنهاء وضع العرض'}
          className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#101827]/90 text-[#F7F5F0] border border-white/15 hover:border-[#F28C28] backdrop-blur-md cursor-pointer"
        >
          {lang === 'en' ? 'Exit Focus' : 'إظهار الشريط'}
        </button>
      </div>
    );
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-500 backdrop-blur-xl border-b ${
        isDark
          ? 'bg-[#101827]/90 border-white/10 text-[#F7F5F0]'
          : 'bg-[#F7F5F0]/92 border-[#101827]/10 text-[#101827]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left: ProMedia Logo + PRESENTS */}
        <button
          onClick={() => onNavigate(0)}
          className="flex items-center gap-3 shrink-0 group cursor-pointer text-start"
          aria-label="Return to opening slide"
        >
          <div className="bg-white rounded-md px-2 py-1 shadow-sm border border-black/5 flex items-center justify-center">
            <img
              src="/assets/logos/promedia.jpg"
              alt="ProMedia"
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-[#F28C28]">
              {lang === 'en' ? 'PRESENTS' : 'تقدّم'}
            </span>
            <span
              className={`text-xs font-display font-semibold mt-0.5 tracking-wide ${
                isDark ? 'text-[#F7F5F0]/90' : 'text-[#101827]/90'
              }`}
            >
              {lang === 'en' ? 'K3AB DAYR × FLY WT' : 'كعب داير × FLY WT'}
            </span>
          </div>
        </button>

        {/* Center: Section Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Presentation sections">
          {NAV_SECTIONS.map((sec) => {
            const isActive = slide.section === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => onNavigate(sec.slideIndex)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#F28C28] text-[#101827] font-semibold shadow-sm'
                    : isDark
                    ? 'text-[#A5AAB3] hover:text-[#F7F5F0] hover:bg-white/5'
                    : 'text-[#4B5563] hover:text-[#101827] hover:bg-[#101827]/5'
                }`}
              >
                {sec.label[lang]}
              </button>
            );
          })}
        </nav>

        {/* Right: Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Toggle */}
          <div
            className={`flex items-center p-0.5 rounded-full border text-[11px] font-semibold ${
              isDark ? 'border-white/15 bg-white/5' : 'border-[#101827]/15 bg-[#101827]/5'
            }`}
          >
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#F28C28] text-[#101827]'
                  : isDark
                  ? 'text-[#A5AAB3] hover:text-white'
                  : 'text-[#4B5563] hover:text-[#101827]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('ar')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'ar'
                  ? 'bg-[#F28C28] text-[#101827]'
                  : isDark
                  ? 'text-[#A5AAB3] hover:text-white'
                  : 'text-[#4B5563] hover:text-[#101827]'
              }`}
            >
              عربي
            </button>
          </div>

          {/* Slide Counter / Overview Trigger */}
          <button
            onClick={onOpenOverview}
            title={lang === 'en' ? 'Slide Overview' : 'عرض جميع الشرائح'}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
              isDark
                ? 'border-white/10 bg-white/5 hover:border-[#F28C28]/60 text-[#F7F5F0]'
                : 'border-[#101827]/12 bg-white hover:border-[#F28C28]/60 text-[#101827]'
            }`}
          >
            <Grid2x2 className="w-3.5 h-3.5 text-[#F28C28]" />
            <span>
              <strong className="text-[#F28C28]">{String(currentSlide + 1).padStart(2, '0')}</strong>
              <span className="opacity-50">/{String(SLIDES.length).padStart(2, '0')}</span>
            </span>
          </button>

          {/* Prev / Next */}
          <div className="flex items-center gap-1">
            <button
              onClick={onPrev}
              disabled={currentSlide === 0}
              aria-label={lang === 'en' ? 'Previous slide' : 'الشريحة السابقة'}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                isDark
                  ? 'border-white/10 bg-white/5 hover:bg-white/10 text-[#F7F5F0]'
                  : 'border-[#101827]/12 bg-white hover:bg-[#101827]/5 text-[#101827]'
              }`}
            >
              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              onClick={onNext}
              disabled={currentSlide === SLIDES.length - 1}
              aria-label={lang === 'en' ? 'Next slide' : 'الشريحة التالية'}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                isDark
                  ? 'border-[#F28C28]/40 bg-[#F28C28]/15 hover:bg-[#F28C28] hover:text-[#101827] text-[#F28C28]'
                  : 'border-[#101827] bg-[#101827] hover:bg-[#F28C28] hover:border-[#F28C28] hover:text-[#101827] text-[#F7F5F0]'
              }`}
            >
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Presentation Mode */}
          <button
            onClick={onTogglePresentationMode}
            title={lang === 'en' ? 'Presentation Focus Mode (P)' : 'وضع العرض الكامل (P)'}
            className={`hidden md:flex p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isDark
                ? 'border-white/10 bg-white/5 hover:border-[#F28C28]/60 text-[#A5AAB3] hover:text-white'
                : 'border-[#101827]/12 bg-white hover:border-[#F28C28]/60 text-[#4B5563] hover:text-[#101827]'
            }`}
          >
            <MonitorPlay className="w-4 h-4" />
          </button>

          {/* Fullscreen */}
          <button
            onClick={onToggleFullscreen}
            title={lang === 'en' ? 'Fullscreen (F)' : 'ملء الشاشة (F)'}
            className={`hidden sm:flex p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isDark
                ? 'border-white/10 bg-white/5 hover:border-[#F28C28]/60 text-[#A5AAB3] hover:text-white'
                : 'border-[#101827]/12 bg-white hover:border-[#F28C28]/60 text-[#4B5563] hover:text-[#101827]'
            }`}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Mobile Section Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle section menu"
            className={`xl:hidden p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isDark
                ? 'border-white/10 bg-white/5 text-[#F7F5F0]'
                : 'border-[#101827]/12 bg-white text-[#101827]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          className={`xl:hidden px-4 py-3 border-t flex flex-wrap gap-2 ${
            isDark ? 'bg-[#101827] border-white/10' : 'bg-[#F7F5F0] border-[#101827]/10'
          }`}
        >
          {NAV_SECTIONS.map((sec) => {
            const isActive = slide.section === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => {
                  onNavigate(sec.slideIndex);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                  isActive
                    ? 'bg-[#F28C28] text-[#101827] font-semibold'
                    : isDark
                    ? 'bg-white/5 text-[#A5AAB3]'
                    : 'bg-[#101827]/5 text-[#101827]'
                }`}
              >
                {sec.label[lang]}
              </button>
            );
          })}
        </div>
      )}

      {/* Sleek Presentation Progress Bar */}
      <div className="h-[2.5px] w-full bg-black/10 relative overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#F28C28] via-[#E5C158] to-[#F28C28] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
};
