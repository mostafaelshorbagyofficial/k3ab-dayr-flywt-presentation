import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Language, SLIDES } from './data/presentationData';
import { TopNav } from './components/TopNav';
import { HelperDock, LightboxModal, OverviewModal } from './components/SlideChrome';
import {
  Slide01Opening,
  Slide02CampaignCover,
  Slide03PartnershipOverview,
  Slide04BigIdea,
  Slide05CampaignMessage,
} from './slides/OpeningAndStorySlides';
import {
  Slide06Episode1Intro,
  Slide07BookingJourney,
  Slide08PaymentSupport,
  Slide09AirportSurprise,
  Slide10Episode2Intro,
  Slide11OnlineOffline,
  Slide12DiscoverQatarGallery,
} from './slides/EpisodeSlides';
import {
  Slide13Episode3Intro,
  Slide14AfterSales,
  Slide15PNRFeature,
  Slide16PromoCode,
  Slide17ServiceMatrix,
  Slide18OfficialSponsorship,
} from './slides/StrategyAndReachSlides';
import {
  Slide19CreativeDirection,
  Slide20AudienceReach,
  Slide21Deliverables,
  Slide22ObjectivesPerformance,
  Slide23ExclusivityInvestment,
  Slide24Closing,
} from './slides/CommercialAndClosingSlides';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; title: string; subtitle?: string } | null>(
    null
  );
  const wheelLockRef = useRef(0);
  const prefersReduced = useReducedMotion();

  const navigateTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, target));
      if (clamped === currentSlide) return;
      setDirection(clamped > currentSlide ? 1 : -1);
      setCurrentSlide(clamped);
    },
    [currentSlide]
  );

  const nextSlide = useCallback(() => {
    navigateTo(currentSlide + 1);
  }, [currentSlide, navigateTo]);

  const prevSlide = useCallback(() => {
    navigateTo(currentSlide - 1);
  }, [currentSlide, navigateTo]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'en'
        ? 'ProMedia Presents — K3AB DAYR × FLY WT | Qatar Trip Sponsorship Proposal'
        : 'بروميديا تقدم — كعب داير × FLY WT | مقترح رعاية رحلة قطر';
  }, [lang]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'Escape') {
        if (lightbox) {
          setLightbox(null);
          return;
        }
        if (overviewOpen) {
          setOverviewOpen(false);
          return;
        }
        if (presentationMode) {
          setPresentationMode(false);
          return;
        }
        return;
      }

      if (lightbox || overviewOpen) return;

      const isRtl = lang === 'ar';
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        isRtl ? prevSlide() : nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        isRtl ? nextSlide() : prevSlide();
      } else if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        navigateTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        navigateTo(SLIDES.length - 1);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setPresentationMode((v) => !v);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lang, lightbox, overviewOpen, presentationMode, nextSlide, prevSlide, navigateTo, toggleFullscreen]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (lightbox || overviewOpen) return;
    const target = e.currentTarget;
    const isScrollable = target.scrollHeight > target.clientHeight + 8;
    if (isScrollable) {
      const atTop = target.scrollTop <= 2;
      const atBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 2;
      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
        return;
      }
    }

    const now = Date.now();
    if (now - wheelLockRef.current < 650) return;
    if (Math.abs(e.deltaY) < 35) return;
    wheelLockRef.current = now;
    if (e.deltaY > 0) nextSlide();
    else prevSlide();
  };

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide01Opening lang={lang} onNext={nextSlide} />;
      case 1:
        return <Slide02CampaignCover lang={lang} onNext={nextSlide} />;
      case 2:
        return <Slide03PartnershipOverview lang={lang} onNext={nextSlide} />;
      case 3:
        return <Slide04BigIdea lang={lang} onNext={nextSlide} />;
      case 4:
        return <Slide05CampaignMessage lang={lang} onNext={nextSlide} />;
      case 5:
        return <Slide06Episode1Intro lang={lang} />;
      case 6:
        return <Slide07BookingJourney lang={lang} />;
      case 7:
        return <Slide08PaymentSupport lang={lang} />;
      case 8:
        return <Slide09AirportSurprise lang={lang} />;
      case 9:
        return <Slide10Episode2Intro lang={lang} />;
      case 10:
        return <Slide11OnlineOffline lang={lang} />;
      case 11:
        return <Slide12DiscoverQatarGallery lang={lang} onOpenLightbox={setLightbox} />;
      case 12:
        return <Slide13Episode3Intro lang={lang} />;
      case 13:
        return <Slide14AfterSales lang={lang} />;
      case 14:
        return <Slide15PNRFeature lang={lang} />;
      case 15:
        return <Slide16PromoCode lang={lang} />;
      case 16:
        return <Slide17ServiceMatrix lang={lang} />;
      case 17:
        return <Slide18OfficialSponsorship lang={lang} />;
      case 18:
        return <Slide19CreativeDirection lang={lang} />;
      case 19:
        return <Slide20AudienceReach lang={lang} />;
      case 20:
        return <Slide21Deliverables lang={lang} />;
      case 21:
        return <Slide22ObjectivesPerformance lang={lang} />;
      case 22:
        return <Slide23ExclusivityInvestment lang={lang} />;
      case 23:
        return <Slide24Closing lang={lang} onNavigate={navigateTo} />;
      default:
        return <Slide01Opening lang={lang} onNext={nextSlide} />;
    }
  };

  const slideOffset = prefersReduced ? 0 : direction * (lang === 'ar' ? -40 : 40);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#101827] select-none">
        <TopNav
          lang={lang}
          setLang={setLang}
          currentSlide={currentSlide}
          onNavigate={navigateTo}
          onPrev={prevSlide}
          onNext={nextSlide}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          presentationMode={presentationMode}
          onTogglePresentationMode={() => setPresentationMode((v) => !v)}
          onOpenOverview={() => setOverviewOpen(true)}
        />

        <main
          className={`w-full h-full ${presentationMode ? 'pt-0' : 'pt-16'}`}
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              key={currentSlide}
              initial={{ opacity: 0, x: slideOffset }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -slideOffset }}
              transition={{ duration: prefersReduced ? 0.15 : 0.42, ease: [0.16, 1, 0.3, 1] }}
              onWheel={handleWheel}
              className="w-full h-full overflow-y-auto slide-scroll"
            >
              <div className="min-h-full w-full flex flex-col justify-center pb-12 sm:pb-8">
                {renderSlide()}
              </div>
            </motion.section>
          </AnimatePresence>
        </main>

        <HelperDock
          lang={lang}
          currentSlide={currentSlide}
          onNavigate={navigateTo}
          hidden={presentationMode || overviewOpen || Boolean(lightbox)}
        />

        <OverviewModal
          open={overviewOpen}
          onClose={() => setOverviewOpen(false)}
          lang={lang}
          currentSlide={currentSlide}
          onSelect={navigateTo}
        />

        <LightboxModal image={lightbox} onClose={() => setLightbox(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
