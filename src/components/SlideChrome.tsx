import React from 'react';
import { X, ArrowUp } from 'lucide-react';
import { Language, SLIDES } from '../data/presentationData';

interface HelperDockProps {
  lang: Language;
  currentSlide: number;
  onNavigate: (index: number) => void;
  hidden: boolean;
}

export const HelperDock: React.FC<HelperDockProps> = ({
  lang,
  currentSlide,
  onNavigate,
  hidden,
}) => {
  if (hidden) return null;

  return (
    <div className="fixed bottom-4 inset-x-0 z-30 pointer-events-none flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#101827]/85 text-[#A5AAB3] border border-white/10 backdrop-blur-md text-[11px] shadow-xl">
        <span className="hidden sm:inline">
          {lang === 'en' ? (
            <>
              Navigate: <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">←</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">→</kbd> or{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">Space</kbd>
              <span className="mx-2 opacity-30">|</span>
              Focus: <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">P</kbd>
              <span className="mx-2 opacity-30">|</span>
              Fullscreen: <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">F</kbd>
            </>
          ) : (
            <>
              التنقل: <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">←</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">→</kbd> أو{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">مسافة</kbd>
              <span className="mx-2 opacity-30">|</span>
              وضع التركيز: <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">P</kbd>
              <span className="mx-2 opacity-30">|</span>
              ملء الشاشة: <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white mx-0.5">F</kbd>
            </>
          )}
        </span>
        {currentSlide > 0 && (
          <button
            onClick={() => onNavigate(0)}
            className="flex items-center gap-1 text-[#F28C28] hover:text-white transition-colors cursor-pointer font-medium"
          >
            <ArrowUp className="w-3 h-3" />
            <span>{lang === 'en' ? 'Start' : 'البداية'}</span>
          </button>
        )}
      </div>
    </div>
  );
};

interface OverviewModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  currentSlide: number;
  onSelect: (index: number) => void;
}

export const OverviewModal: React.FC<OverviewModalProps> = ({
  open,
  onClose,
  lang,
  currentSlide,
  onSelect,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B111E]/95 backdrop-blur-xl flex flex-col p-6 sm:p-10 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="max-w-6xl w-full mx-auto">
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#F28C28] font-semibold">
              {lang === 'en' ? 'PRESENTATION NAVIGATOR' : 'فهرس شرائح العرض'}
            </p>
            <h2 className="text-2xl font-display font-bold text-[#F7F5F0] mt-1">
              {lang === 'en' ? `K3AB DAYR × FLY WT — ${SLIDES.length} Slides` : `كعب داير × FLY WT — ${SLIDES.length} شريحة`}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-white hover:bg-[#F28C28] hover:text-[#101827] transition-colors cursor-pointer"
            aria-label="Close navigator"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SLIDES.map((s) => {
            const active = s.index === currentSlide;
            return (
              <button
                key={s.id}
                onClick={() => {
                  onSelect(s.index);
                  onClose();
                }}
                className={`text-start p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  active
                    ? 'bg-[#F28C28]/15 border-[#F28C28] text-white'
                    : 'bg-white/[0.03] border-white/10 text-[#F7F5F0]/85 hover:border-white/30 hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono text-xs px-2 py-1 rounded-md shrink-0 ${
                      active ? 'bg-[#F28C28] text-[#101827] font-bold' : 'bg-white/10 text-[#A5AAB3]'
                    }`}
                  >
                    {String(s.index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium truncate">{s.title[lang]}</span>
                </div>
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    s.theme === 'dark' ? 'bg-[#101827] border border-white/40' : 'bg-[#F7F5F0]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface LightboxProps {
  image: { src: string; title: string; subtitle?: string } | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxProps> = ({ image, onClose }) => {
  if (!image) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={onClose}
        className="fixed top-6 right-6 p-2.5 rounded-full bg-white/10 text-white hover:bg-[#F28C28] hover:text-[#101827] transition-colors cursor-pointer"
        aria-label="Close image"
      >
        <X className="w-5 h-5" />
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl w-full flex flex-col items-center gap-4"
      >
        <img
          src={image.src}
          alt={image.title}
          className="w-full max-h-[78vh] object-contain rounded-xl border border-white/15 shadow-2xl"
        />
        <div className="text-center">
          <h3 className="text-xl font-display font-bold text-[#F28C28]">{image.title}</h3>
          {image.subtitle && <p className="text-sm text-[#A5AAB3] mt-1">{image.subtitle}</p>}
        </div>
      </div>
    </div>
  );
};
