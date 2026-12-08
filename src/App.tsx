import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { X, ArrowUp } from 'lucide-react';
import { Language, NAV_ITEMS } from './data/presentationData';
import { TopNav } from './components/TopNav';
import { IntroAndStorySections } from './sections/IntroAndStorySections';
import { EpisodeOneAndTwoSections } from './sections/EpisodeOneAndTwoSections';
import { EpisodeThreeAndMatrixSections } from './sections/EpisodeThreeAndMatrixSections';
import { StrategyAndClosingSections } from './sections/StrategyAndClosingSections';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [showBackTop, setShowBackTop] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; title: string; subtitle?: string } | null>(
    null
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'en'
        ? 'ProMedia Presents — K3AB DAYR × FLY WT | Qatar Trip Sponsorship Proposal'
        : 'بروميديا تقدم — كعب داير × FLY WT | مقترح رعاية رحلة قطر';
  }, [lang]);

  // Track active nav chapter via IntersectionObserver + Back-to-top visibility
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const onScroll = () => setShowBackTop(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#101827] text-[#F7F5F0]">
        <TopNav lang={lang} setLang={setLang} activeSection={activeSection} />

        <main>
          <IntroAndStorySections lang={lang} onOpenLightbox={setLightbox} />
          <EpisodeOneAndTwoSections lang={lang} onOpenLightbox={setLightbox} />
          <EpisodeThreeAndMatrixSections lang={lang} onOpenLightbox={setLightbox} />
          <StrategyAndClosingSections lang={lang} onOpenLightbox={setLightbox} />
        </main>

        {/* Subtle Floating Back-to-Top Button */}
        {showBackTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={lang === 'en' ? 'Back to top' : 'العودة للأعلى'}
            className="fixed bottom-6 end-6 z-40 p-3 rounded-full bg-[#101827]/90 text-[#F28C28] border border-white/15 hover:bg-[#F28C28] hover:text-[#101827] shadow-xl backdrop-blur-md transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Editorial Photo Lightbox */}
        {lightbox && (
          <div
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close image"
              className="fixed top-6 end-6 p-2.5 rounded-full bg-white/10 text-white hover:bg-[#F28C28] hover:text-[#101827] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center gap-4"
            >
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full max-h-[80vh] object-contain rounded-2xl border border-white/15 shadow-2xl"
              />
              <div className="text-center">
                <h3 className="text-xl font-display font-bold text-[#F28C28]">{lightbox.title}</h3>
                {lightbox.subtitle && (
                  <p className="text-sm text-[#A5AAB3] mt-1">{lightbox.subtitle}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
