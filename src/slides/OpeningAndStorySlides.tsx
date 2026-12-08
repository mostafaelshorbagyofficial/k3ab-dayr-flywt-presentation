import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  Users,
  Film,
  Globe2,
  Compass,
  MapPin,
  DollarSign,
  Sparkles,
  Quote,
} from 'lucide-react';
import { Language } from '../data/presentationData';
import { CountUp } from '../components/CountUp';

interface SlideProps {
  lang: Language;
  onNext: () => void;
  onNavigate?: (index: number) => void;
}

/* ============================================================================
   SLIDE 01 — OPENING EXPERIENCE (2-STAGE CINEMATIC REVEAL)
============================================================================ */
export const Slide01Opening: React.FC<SlideProps> = ({ lang, onNext }) => {
  const [stage, setStage] = useState<1 | 2>(1);
  const isRtl = lang === 'ar';

  useEffect(() => {
    const timer = setTimeout(() => setStage(2), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full bg-editorial-grid-dark flex flex-col items-center justify-center px-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[660px] h-[660px] rounded-full bg-[#F28C28]/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/[0.05] blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center text-center">
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl px-7 py-4 shadow-[0_24px_80px_rgba(0,0,0,0.55)] border border-white/20"
        >
          <img
            src="/assets/logos/promedia.jpg"
            alt="ProMedia Official Logo"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 flex flex-col items-center gap-1"
        >
          <span className="text-xs sm:text-sm font-semibold tracking-[0.32em] uppercase text-[#F28C28]">
            {lang === 'en' ? 'PROMEDIA PRESENTS' : 'بروميديا تقدّم'}
          </span>
        </motion.div>

        <motion.div
          initial={false}
          animate={
            stage === 2
              ? { opacity: 1, y: 0, height: 'auto', marginTop: 28 }
              : { opacity: 0, y: 20, height: 0, marginTop: 0 }
          }
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden flex flex-col items-center w-full"
        >
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#F28C28] to-transparent mb-6" />

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-[#F7F5F0] leading-[1.06]">
            {lang === 'en' ? (
              <>
                K3AB DAYR <span className="text-[#F28C28] font-light">×</span> FLY WT
              </>
            ) : (
              <>
                كعب داير <span className="text-[#F28C28] font-light">×</span> FLY WT
              </>
            )}
          </h1>

          <div className="mt-4 inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#E5C158]">
              {lang === 'en' ? 'QATAR TRIP' : 'رحلة قطر'}
            </span>
          </div>

          <p className="mt-5 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#A5AAB3] font-medium">
            {lang === 'en'
              ? 'OFFICIAL SPONSORSHIP & PARTNERSHIP PROPOSAL'
              : 'مقترح الرعاية الرسمية والشراكة'}
          </p>

          <p className="mt-2.5 text-lg sm:text-xl text-[#F7F5F0]/90 font-light max-w-2xl">
            {lang === 'en'
              ? 'From Booking to Unforgettable Memories.'
              : 'من لحظة الحجز إلى ذكريات لا تُنسى.'}
          </p>

          <div className="mt-8">
            <button
              onClick={onNext}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#F28C28] hover:bg-[#ff9c3b] text-[#101827] font-display font-bold text-sm tracking-[0.14em] uppercase shadow-[0_12px_40px_rgba(242,140,40,0.35)] transition-all duration-300 cursor-pointer"
            >
              <span>{lang === 'en' ? 'ENTER PRESENTATION' : 'ابدأ العرض التقديمي'}</span>
              {isRtl ? (
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              ) : (
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              )}
            </button>
          </div>
        </motion.div>

        {stage === 1 && (
          <button
            onClick={() => setStage(2)}
            className="mt-10 text-xs uppercase tracking-[0.25em] text-[#A5AAB3]/70 hover:text-[#F28C28] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Continue →' : 'متابعة ←'}
          </button>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 02 — CAMPAIGN COVER (FULL-BLEED DOHA EDITORIAL COVER)
============================================================================ */
export const Slide02CampaignCover: React.FC<SlideProps> = ({ lang }) => {
  return (
    <div className="relative w-full h-full bg-[#0B111E] overflow-hidden flex items-center">
      <img
        src="/assets/qatar/doha-skyline.jpg"
        alt="Doha Skyline Twilight"
        className="absolute inset-0 w-full h-full object-cover opacity-45 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B111E] via-[#101827]/80 to-[#0B111E]/55" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#F28C28]" />
            <span className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F28C28]">
              {lang === 'en' ? '02 — CAMPAIGN COVER' : '02 — غلاف الحملة'}
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold text-[#F7F5F0] leading-[1.03] tracking-tight">
            {lang === 'en' ? 'K3AB DAYR × FLY WT' : 'كعب داير × FLY WT'}
            <span className="block text-[#F28C28] mt-2">
              {lang === 'en' ? 'QATAR TRIP' : 'رحلة قطر'}
            </span>
          </h2>

          <p className="text-xl sm:text-2xl text-[#F7F5F0]/90 font-light max-w-2xl">
            {lang === 'en'
              ? 'Three Episodes. One Unforgettable Journey.'
              : 'ثلاث حلقات. رحلة واحدة لا تُنسى.'}
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
          <div className="p-5 rounded-2xl bg-[#0B111E]/80 border border-white/15 backdrop-blur-md w-full max-w-xs">
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#A5AAB3] mb-3">
              {lang === 'en' ? 'OFFICIAL SPONSORSHIP PARTNER' : 'شريك الرعاية الرسمي'}
            </span>
            <div className="bg-white rounded-xl px-5 py-3 inline-block">
              <img
                src="/assets/logos/flywt.png"
                alt="FLY WT Official Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-[#E5C158] mt-3 font-medium">
              {lang === 'en'
                ? 'From Booking to Unforgettable Memories'
                : 'من لحظة الحجز إلى ذكريات لا تُنسى'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 03 — PARTNERSHIP OVERVIEW (EXECUTIVE DATA LEDGER)
============================================================================ */
export const Slide03PartnershipOverview: React.FC<SlideProps> = ({ lang }) => {
  const rows = [
    {
      icon: Film,
      label: { en: 'Campaign', ar: 'الحملة' },
      value: { en: 'K3AB DAYR – Qatar Trip', ar: 'كعب داير – رحلة قطر' },
    },
    {
      icon: MapPin,
      label: { en: 'Destination', ar: 'الوجهة' },
      value: { en: 'Qatar', ar: 'قطر' },
    },
    {
      icon: Sparkles,
      label: { en: 'Format', ar: 'الهيكل' },
      value: { en: 'Three Main Episodes', ar: 'ثلاث حلقات رئيسية' },
    },
    {
      icon: Users,
      label: { en: 'Creators', ar: 'صناع المحتوى' },
      value: { en: 'The Zozat (Mazen & Moaz) & Mohamed Elhagan', ar: 'الزوزات (مازن ومعاذ) ومحمد الهجان' },
    },
    {
      icon: Globe2,
      label: { en: 'Distribution Platforms', ar: 'منصات النشر' },
      value: { en: 'Facebook, Instagram & TikTok', ar: 'فيسبوك، إنستغرام وتيك توك' },
    },
    {
      icon: Compass,
      label: { en: 'Official Sponsor', ar: 'الراعي الرسمي' },
      value: { en: 'FLY WT', ar: 'FLY WT' },
    },
  ];

  return (
    <div className="w-full h-full bg-editorial-grid-light text-[#101827] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                {lang === 'en' ? '03 — PARTNERSHIP OVERVIEW' : '03 — نظرة عامة على الشراكة'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#101827]">
              {lang === 'en' ? 'Campaign Snapshot' : 'ملخص الحملة والشراكة'}
            </h2>
          </div>

          <div className="bg-white rounded-xl px-4 py-2 border border-[#101827]/10 shadow-sm">
            <img src="/assets/logos/flywt.png" alt="FLY WT" className="h-8 w-auto object-contain" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Structured Overview Ledger */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {rows.map((r, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-[#101827]/10 shadow-[0_6px_22px_rgba(16,24,39,0.04)] flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
                  <r.icon className="w-4 h-4 text-[#F28C28]" />
                  <span>{r.label[lang]}</span>
                </div>
                <p className="text-base sm:text-lg font-display font-bold text-[#101827] mt-2.5 leading-snug">
                  {r.value[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Key Commercial & Audience Highlights */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex-1 rounded-2xl bg-[#101827] text-[#F7F5F0] p-6 border border-[#F28C28]/35 flex flex-col justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#E5C158] font-semibold">
                {lang === 'en' ? 'AUDIENCE REACH BASE' : 'قاعدة الجمهور الإجمالية'}
              </span>
              <div className="mt-2">
                <div className="text-4xl sm:text-5xl font-display font-black text-[#F28C28]">
                  ~<CountUp target={12} suffix="M" />
                </div>
                <p className="text-sm font-semibold text-[#F7F5F0] mt-1">
                  {lang === 'en'
                    ? 'Approximately 12 Million Combined Followers'
                    : 'حوالي 12 مليون متابع إجمالاً'}
                </p>
                <p className="text-[11px] text-[#A5AAB3] mt-2">
                  {lang === 'en'
                    ? '* Approximate combined follower base across platforms, not guaranteed campaign views.'
                    : '* قاعدة متابعين تقريبية عبر المنصات، وليست مشاهدات مضمونة.'}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 border-2 border-[#101827] flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#6B7280] font-semibold">
                  {lang === 'en' ? 'TOTAL INVESTMENT' : 'إجمالي الاستثمار'}
                </span>
                <div className="text-3xl sm:text-4xl font-display font-black text-[#101827] mt-1">
                  USD <CountUp target={15000} />
                </div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#F28C28]/15 text-[#F28C28] flex items-center justify-center shrink-0">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 04 — THE BIG IDEA (COMPLETE STORY + THREE ROLES)
============================================================================ */
export const Slide04BigIdea: React.FC<SlideProps> = ({ lang }) => {
  const roles = [
    {
      num: '01',
      name: lang === 'en' ? 'THE ZOZAT' : 'الزوزات',
      tag: lang === 'en' ? 'THE INITIATORS' : 'أصحاب المبادرة',
      desc:
        lang === 'en'
          ? 'Mazen & Moaz organize their own trip through FLY WT and secretly follow Elhagan to Qatar.'
          : 'ينظم مازن ومعاذ رحلتهما عبر FLY WT ويلحقان بالهجان إلى قطر سراً.',
    },
    {
      num: '02',
      name: lang === 'en' ? 'MOHAMED ELHAGAN' : 'محمد الهجان',
      tag: lang === 'en' ? 'THE TRAVEL EXPERT' : 'خبير السفر',
      desc:
        lang === 'en'
          ? 'Usually plans every adventure — this time he travels to Qatar for work alone, unaware of the surprise.'
          : 'عادةً يخطط لكل رحلة — وهذه المرة يسافر إلى قطر للعمل بمفرده دون أن يعلم بالمفاجأة.',
    },
    {
      num: '03',
      name: 'FLY WT',
      tag: lang === 'en' ? 'THE TRAVEL PARTNER' : 'شريك السفر',
      desc:
        lang === 'en'
          ? 'Enables the entire travel preparation, flight booking, support, and airport surprise.'
          : 'يمكّنهما من كامل تجهيزات السفر وحجز الطيران والدعم حتى لحظة المفاجأة في المطار.',
    },
  ];

  return (
    <div className="w-full h-full bg-editorial-grid-dark text-[#F7F5F0] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="h-px w-8 bg-[#F28C28]" />
          <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
            {lang === 'en' ? '04 — THE BIG IDEA' : '04 — الفكرة الرئيسية'}
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight leading-[1.08] max-w-4xl">
          {lang === 'en' ? (
            <>
              FROM BOOKING TO <span className="text-[#F28C28]">UNFORGETTABLE MEMORIES.</span>
            </>
          ) : (
            <>
              من لحظة الحجز إلى <span className="text-[#F28C28]">ذكريات لا تُنسى.</span>
            </>
          )}
        </h2>

        <p className="mt-4 text-base sm:text-lg text-[#A5AAB3] max-w-4xl leading-relaxed">
          {lang === 'en'
            ? 'Mohamed Elhagan is usually the travel expert who organizes trips and adventures for Mazen and Moaz. This time, he travels to Qatar for work without them. The Zozat decide to flip the script — arranging their travel preparations, flights, and booking through FLY WT to secretly follow him and surprise him at the airport.'
            : 'محمد الهجان هو عادةً خبير السفر الذي ينظم الرحلات والمغامرات لمازن ومعاذ. لكن هذه المرة يسافر إلى قطر في رحلة عمل بدونهما. فيقرر الزوزات قلب المعادلة وتنظيم رحلتهما وحجز الطيران عبر FLY WT للحاق به سراً ومفاجأته في المطار.'}
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {roles.map((r) => (
            <div
              key={r.num}
              className="rounded-2xl bg-[#171A20] border border-white/12 p-6 flex flex-col justify-between hover:border-[#F28C28]/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-2xl font-display font-black text-[#F28C28]">{r.num}</span>
                  <span className="text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 rounded-full bg-white/[0.06] text-[#E5C158]">
                    {r.tag}
                  </span>
                </div>
                <h3 className="text-xl font-display font-extrabold text-[#F7F5F0] mt-4">
                  {r.name}
                </h3>
                <p className="text-sm text-[#A5AAB3] mt-2.5 leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 05 — THE CAMPAIGN MESSAGE (SIGNATURE CREATIVE EXPRESSION)
============================================================================ */
export const Slide05CampaignMessage: React.FC<SlideProps> = ({ lang }) => {
  return (
    <div className="relative w-full h-full bg-[#0B111E] text-[#F7F5F0] flex items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full bg-[#F28C28]/[0.08] blur-[140px]" />

      <div className="relative z-10 max-w-5xl w-full text-center flex flex-col items-center">
        <span className="text-xs font-semibold tracking-[0.28em] uppercase text-[#F28C28]">
          {lang === 'en' ? '05 — THE CAMPAIGN MESSAGE' : '05 — رسالة الحملة الإبداعية'}
        </span>

        <div className="mt-7 w-12 h-12 rounded-2xl bg-[#F28C28]/15 border border-[#F28C28]/35 flex items-center justify-center text-[#F28C28]">
          <Quote className="w-6 h-6" />
        </div>

        {/* Authentic Arabic Campaign Line */}
        <blockquote
          dir="rtl"
          className="mt-7 text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#F7F5F0] leading-snug tracking-normal"
          style={{ fontFamily: "'Alexandria', sans-serif" }}
        >
          «مش محتاجين الهجان… لقينا <span className="text-[#F28C28]">FLY WT</span>!»
        </blockquote>

        {lang === 'en' && (
          <p className="mt-4 text-lg sm:text-xl text-[#A5AAB3] italic font-light">
            “We don’t need Elhagan… we found FLY WT!”
          </p>
        )}

        <div className="my-8 w-24 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        <p className="text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-[#E5C158]">
          {lang === 'en'
            ? 'FROM BOOKING TO UNFORGETTABLE MEMORIES.'
            : 'من لحظة الحجز إلى ذكريات لا تُنسى.'}
        </p>

        <p className="mt-4 text-sm sm:text-base text-[#A5AAB3] max-w-2xl leading-relaxed">
          {lang === 'en'
            ? 'A playful, authentic campaign hook born directly from K3AB DAYR’s natural chemistry — proving that booking your own trip with FLY WT is effortless.'
            : 'عبارة عفوية نابعة من روح وكيمياء كعب داير الحقيقية — تثبت للجمهور أن تنظيم رحلتك وحجزها عبر FLY WT أصبح أسهل مما تتخيل.'}
        </p>
      </div>
    </div>
  );
};
