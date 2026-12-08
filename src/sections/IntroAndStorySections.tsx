import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Users,
  Film,
  Globe2,
  MapPin,
  DollarSign,
  Quote,
  ZoomIn,
} from 'lucide-react';
import { Language } from '../data/presentationData';
import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';

interface SectionProps {
  lang: Language;
  onOpenLightbox: (img: { src: string; title: string; subtitle?: string }) => void;
}

export const IntroAndStorySections: React.FC<SectionProps> = ({ lang, onOpenLightbox }) => {
  const scrollToOverview = () => {
    document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* =====================================================================
          01 — CINEMATIC PROMEDIA OPENING
      ===================================================================== */}
      <section
        id="top"
        className="relative min-h-[100dvh] bg-editorial-grid-dark text-[#F7F5F0] flex flex-col items-center justify-center px-6 pt-20 pb-14 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-[#F28C28]/[0.07] blur-[150px]" />
          <div className="absolute bottom-10 right-1/4 w-[420px] h-[420px] rounded-full bg-[#C6A46A]/[0.06] blur-[130px]" />
        </div>

        <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-2xl px-8 py-4 shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
          >
            <img
              src="/assets/logos/promedia.jpg"
              alt="ProMedia Official Logo"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-7 text-xs sm:text-sm font-semibold tracking-[0.32em] uppercase text-[#F28C28]"
          >
            {lang === 'en' ? 'PROMEDIA PRESENTS' : 'بروميديا تقدّم'}
          </motion.span>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35 }}
            className="mt-6 flex flex-col items-center"
          >
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#C6A46A] to-transparent mb-7" />

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-[1.05]">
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

            <div className="mt-4 inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#C6A46A]/40 bg-[#C6A46A]/10">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#C6A46A]">
                {lang === 'en' ? 'QATAR TRIP' : 'رحلة قطر'}
              </span>
            </div>

            <p className="mt-5 text-xs sm:text-sm tracking-[0.22em] uppercase text-[#A5AAB3] font-medium">
              {lang === 'en'
                ? 'OFFICIAL SPONSORSHIP & PARTNERSHIP PROPOSAL'
                : 'مقترح الرعاية الرسمية والشراكة'}
            </p>

            <p className="mt-3 text-lg sm:text-2xl text-[#F7F5F0]/90 font-light">
              {lang === 'en'
                ? 'From Booking to Unforgettable Memories.'
                : 'من لحظة الحجز إلى ذكريات لا تُنسى.'}
            </p>

            <button
              onClick={scrollToOverview}
              className="mt-10 group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#F28C28]/50 bg-[#F28C28]/15 hover:bg-[#F28C28] text-[#F7F5F0] hover:text-[#101827] text-xs font-display font-bold tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
            >
              <span>{lang === 'en' ? 'SCROLL TO EXPLORE' : 'تصفح العرض التقديمي'}</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          02 — CAMPAIGN COVER (FULL-BLEED DOHA + OFFICIAL K3AB DAYR POSTER)
      ===================================================================== */}
      <section
        id="overview"
        className="relative py-24 sm:py-32 bg-[#0B111E] text-[#F7F5F0] overflow-hidden scroll-mt-16"
      >
        <img
          src="/assets/qatar/doha-skyline.jpg"
          alt="Doha Skyline Twilight"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B111E] via-[#101827]/88 to-[#0B111E]/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Official K3AB DAYR Poster */}
          <Reveal className="lg:col-span-5 flex justify-center">
            <div
              onClick={() =>
                onOpenLightbox({
                  src: '/assets/creators/k3ab-dayr-poster.jpg',
                  title: lang === 'en' ? 'K3AB DAYR — Official Program Identity' : 'كعب داير — الهوية الرسمية للبرنامج',
                })
              }
              className="relative group cursor-pointer max-w-[320px] sm:max-w-[360px] w-full rounded-3xl overflow-hidden border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
            >
              <img
                src="/assets/creators/k3ab-dayr-poster.jpg"
                alt="K3AB DAYR Official Show Poster"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute top-3 end-3 p-2 rounded-full bg-black/50 text-white backdrop-blur-md opacity-80 group-hover:opacity-100">
                <ZoomIn className="w-4 h-4" />
              </div>
            </div>
          </Reveal>

          {/* Editorial Campaign Cover Copy */}
          <Reveal delay={0.12} className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                {lang === 'en' ? '02 — CAMPAIGN COVER' : '02 — غلاف الحملة'}
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-[1.04]">
              {lang === 'en' ? 'K3AB DAYR × FLY WT' : 'كعب داير × FLY WT'}
              <span className="block text-[#F28C28] mt-1.5">
                {lang === 'en' ? 'QATAR TRIP' : 'رحلة قطر'}
              </span>
            </h2>

            <p className="text-xl sm:text-2xl text-[#F7F5F0]/85 font-light leading-relaxed max-w-2xl">
              {lang === 'en'
                ? 'Three Episodes. One Unforgettable Journey. Documentary travel entertainment uniting authentic creators with a real full-service travel partner.'
                : 'ثلاث حلقات. رحلة واحدة لا تُنسى. تجربة ترفيه سفري وثائقي تجمع بين صناع محتوى حقيقيين وشريك سفر متكامل.'}
            </p>

            {/* Official Sponsor Lockup */}
            <div className="pt-3 flex flex-wrap items-center gap-5">
              <div className="bg-white rounded-2xl px-6 py-3.5 shadow-xl">
                <img
                  src="/assets/logos/flywt.png"
                  alt="FLY WT Official Sponsor"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </div>
              <div className="space-y-0.5">
                <span className="block text-[11px] uppercase tracking-[0.22em] text-[#C6A46A] font-semibold">
                  {lang === 'en' ? 'OFFICIAL SPONSOR & TRAVEL PARTNER' : 'الراعي الرسمي وشريك السفر'}
                </span>
                <span className="block text-sm text-[#A5AAB3]">
                  {lang === 'en' ? 'Presented & Produced by ProMedia' : 'تقديم وإنتاج بروميديا'}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          03 — CAMPAIGN OVERVIEW & CREATOR PORTRAITS
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-light text-[#101827]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                {lang === 'en' ? '03 — CAMPAIGN OVERVIEW' : '03 — نظرة عامة على الحملة'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#101827] max-w-3xl">
              {lang === 'en' ? 'The Creators & Campaign Snapshot' : 'أبطال الرحلة وملخص الحملة'}
            </h2>
          </Reveal>

          {/* Creator Portraits + Key Commercial Figures */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Portrait 1: Mohamed Elhagan */}
            <Reveal delay={0.05} className="lg:col-span-4">
              <div className="bg-white rounded-3xl overflow-hidden border border-[#101827]/10 shadow-[0_14px_40px_rgba(16,24,39,0.06)] h-full flex flex-col">
                <div
                  onClick={() =>
                    onOpenLightbox({
                      src: '/assets/creators/elhagan-3.jpg',
                      title: lang === 'en' ? 'Mohamed Elhagan' : 'محمد الهجان',
                      subtitle: lang === 'en' ? 'Travel Expert & Co-Star' : 'خبير السفر ونجم الرحلة',
                    })
                  }
                  className="aspect-[4/4.6] overflow-hidden cursor-pointer group bg-[#101827]"
                >
                  <img
                    src="/assets/creators/elhagan-3.jpg"
                    alt="Mohamed Elhagan"
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F28C28]">
                      {lang === 'en' ? 'THE TRAVEL EXPERT' : 'خبير السفر'}
                    </span>
                    <h3 className="text-2xl font-display font-extrabold text-[#101827] mt-1">
                      {lang === 'en' ? 'Mohamed Elhagan' : 'محمد الهجان'}
                    </h3>
                    <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                      {lang === 'en'
                        ? 'Central personality and seasoned traveler who usually orchestrates every journey — this time, the heart of the Qatar surprise.'
                        : 'خبير السفر والشخصية المحورية الذي اعتاد تنظيم كل رحلة — وهذه المرة يصبح هو قلب المفاجأة في قطر.'}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Portrait 2: The Zozat (Mazen & Moaz) */}
            <Reveal delay={0.12} className="lg:col-span-4">
              <div className="bg-white rounded-3xl overflow-hidden border border-[#101827]/10 shadow-[0_14px_40px_rgba(16,24,39,0.06)] h-full flex flex-col">
                <div
                  onClick={() =>
                    onOpenLightbox({
                      src: '/assets/creators/zozat-2.jpg',
                      title: lang === 'en' ? 'The Zozat — Mazen & Moaz Adly' : 'الزوزات — مازن ومعاذ عدلي',
                      subtitle: lang === 'en' ? 'Initiators of the Qatar Surprise' : 'أصحاب مبادرة مفاجأة قطر',
                    })
                  }
                  className="aspect-[4/4.6] overflow-hidden cursor-pointer group bg-[#101827]"
                >
                  <img
                    src="/assets/creators/zozat-2.jpg"
                    alt="The Zozat — Mazen and Moaz"
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F28C28]">
                      {lang === 'en' ? 'THE INITIATORS' : 'أصحاب المبادرة'}
                    </span>
                    <h3 className="text-2xl font-display font-extrabold text-[#101827] mt-1">
                      {lang === 'en' ? 'The Zozat (Mazen & Moaz)' : 'الزوزات (مازن ومعاذ)'}
                    </h3>
                    <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                      {lang === 'en'
                        ? 'Beloved duo driving the humor, authentic brotherhood, and secret FLY WT booking mission to Qatar.'
                        : 'الثنائي المحبوب صاحب الكوميديا العفوية والأخوّة الصادقة ومهمة الحجز السرية إلى قطر عبر FLY WT.'}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Key Facts & Commercial Snapshot */}
            <Reveal delay={0.18} className="lg:col-span-4 flex flex-col gap-4">
              <div className="bg-white rounded-2xl p-6 border border-[#101827]/10 shadow-sm space-y-4">
                {[
                  { icon: MapPin, k: { en: 'Destination', ar: 'الوجهة' }, v: { en: 'Qatar', ar: 'قطر' } },
                  { icon: Film, k: { en: 'Structure', ar: 'الهيكل' }, v: { en: 'Three Main Episodes', ar: 'ثلاث حلقات رئيسية' } },
                  { icon: Globe2, k: { en: 'Platforms', ar: 'المنصات' }, v: { en: 'Facebook, Instagram & TikTok', ar: 'فيسبوك، إنستغرام وتيك توك' } },
                  { icon: Users, k: { en: 'Agency / Sponsor', ar: 'الوكالة / الراعي' }, v: { en: 'ProMedia × FLY WT', ar: 'بروميديا × FLY WT' } },
                ].map((row, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <row.icon className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-[#6B7280] font-semibold">
                        {row.k[lang]}
                      </span>
                      <span className="text-sm font-display font-bold text-[#101827]">
                        {row.v[lang]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* ~12M Follower Base */}
              <div className="rounded-2xl bg-[#101827] text-[#F7F5F0] p-6 border border-[#F28C28]/35">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A46A] font-semibold">
                  {lang === 'en' ? 'COMBINED CREATOR AUDIENCE' : 'إجمالي جمهور صناع المحتوى'}
                </span>
                <div className="text-4xl sm:text-5xl font-display font-black text-[#F28C28] mt-1.5">
                  ~<CountUp target={12} suffix="M" />
                </div>
                <p className="text-xs text-[#F7F5F0]/90 font-medium mt-1">
                  {lang === 'en' ? 'Approximately 12 Million Followers' : 'حوالي 12 مليون متابع تقريباً'}
                </p>
                <p className="text-[11px] text-[#A5AAB3] mt-2 leading-relaxed">
                  {lang === 'en'
                    ? '* Approximate combined follower count, NOT guaranteed campaign views, reach, or impressions.'
                    : '* إجمالي عدد المتابعين التقريبي، ولا يمثل مشاهدات أو وصولاً مضموناً للحملة.'}
                </p>
              </div>

              {/* USD 15,000 Investment */}
              <div className="rounded-2xl bg-white p-5 border-2 border-[#101827] flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B7280] font-semibold">
                    {lang === 'en' ? 'TOTAL CAMPAIGN INVESTMENT' : 'إجمالي استثمار الحملة'}
                  </span>
                  <div className="text-3xl font-display font-black text-[#101827] mt-0.5">
                    USD 15,000
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#F28C28]/15 text-[#F28C28] flex items-center justify-center">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 — THE BIG IDEA (SPLIT EDITORIAL + AUTHENTIC GROUP TRAVEL PHOTO)
      ===================================================================== */}
      <section
        id="big-idea"
        className="py-24 sm:py-32 bg-editorial-grid-dark text-[#F7F5F0] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                {lang === 'en' ? '04 — THE BIG IDEA' : '04 — الفكرة الرئيسية'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight leading-[1.08]">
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

            <p className="text-base sm:text-lg text-[#A5AAB3] leading-relaxed">
              {lang === 'en'
                ? 'Mohamed Elhagan usually arranges every trip and adventure for Mazen and Moaz. This time, he travels to Qatar for work without them. Determined to flip the script, The Zozat decide to organize their own trip through FLY WT and pull off a real surprise at the airport.'
                : 'اعتاد محمد الهجان أن يرتّب كل رحلة ومغامرة لمازن ومعاذ. لكن هذه المرة يسافر إلى قطر في رحلة عمل بدونهما. فيقرر الزوزات قلب المعادلة وتنظيم رحلتهما بالكامل عبر FLY WT لتنفيذ مفاجأة حقيقية في المطار.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                {
                  num: '01',
                  name: lang === 'en' ? 'THE ZOZAT' : 'الزوزات',
                  role: lang === 'en' ? 'THE INITIATORS' : 'أصحاب المبادرة',
                },
                {
                  num: '02',
                  name: lang === 'en' ? 'ELHAGAN' : 'الهجان',
                  role: lang === 'en' ? 'TRAVEL EXPERT' : 'خبير السفر',
                },
                {
                  num: '03',
                  name: 'FLY WT',
                  role: lang === 'en' ? 'TRAVEL PARTNER' : 'شريك السفر',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl bg-[#171A20] border border-white/10 p-5"
                >
                  <span className="text-xl font-display font-black text-[#F28C28]">{item.num}</span>
                  <h3 className="text-base font-display font-extrabold mt-2">{item.name}</h3>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#C6A46A] mt-1">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Shared Authentic Travel Photograph */}
          <Reveal delay={0.14} className="lg:col-span-5">
            <div
              onClick={() =>
                onOpenLightbox({
                  src: '/assets/creators/group-6.jpg',
                  title: lang === 'en' ? 'The Usual Dynamic — K3AB DAYR Archive' : 'الكيمياء الحقيقية — من رحلات كعب داير',
                })
              }
              className="relative rounded-3xl overflow-hidden border border-white/12 shadow-2xl cursor-pointer group"
            >
              <img
                src="/assets/creators/group-6.jpg"
                alt="Mohamed Elhagan and The Zozat traveling with luggage"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E]/85 via-transparent to-transparent flex items-end p-6">
                <p className="text-xs text-[#F7F5F0]/85 font-medium">
                  {lang === 'en'
                    ? 'Authentic K3AB DAYR travel chemistry — real humor, real luggage, real adventures.'
                    : 'كيمياء كعب داير الحقيقية في السفر — روح عفوية ومغامرات واقعية.'}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          05 — THE MAIN CAMPAIGN MESSAGE
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-[#0B111E] text-[#F7F5F0] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-white/12 shadow-2xl">
              <img
                src="/assets/creators/zozat-3.jpg"
                alt="The Zozat on an international trip"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F28C28]/15 border border-[#F28C28]/35 text-[#F28C28] text-xs font-bold tracking-[0.22em] uppercase">
              <Quote className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? '05 — MAIN CAMPAIGN LINE' : '05 — العبارة الرئيسية للحملة'}</span>
            </div>

            <blockquote
              dir="rtl"
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#F7F5F0] leading-snug"
              style={{ fontFamily: "'Alexandria', sans-serif" }}
            >
              «مش محتاجين الهجان… لقينا <span className="text-[#F28C28]">FLY WT</span>!»
            </blockquote>

            {lang === 'en' && (
              <p className="text-xl text-[#A5AAB3] italic font-light">
                “We don’t need Elhagan… we found FLY WT!”
              </p>
            )}

            <div className="w-20 h-px bg-[#C6A46A]" />

            <p className="text-sm font-semibold tracking-[0.22em] uppercase text-[#C6A46A]">
              {lang === 'en'
                ? 'FROM BOOKING TO UNFORGETTABLE MEMORIES.'
                : 'من لحظة الحجز إلى ذكريات لا تُنسى.'}
            </p>

            <p className="text-base text-[#A5AAB3] leading-relaxed max-w-2xl">
              {lang === 'en'
                ? 'A memorable, humorous campaign expression born organically from K3AB DAYR’s personality — positioning FLY WT as the effortless travel partner anyone can rely on.'
                : 'جملة إبداعية عفوية نابعة من شخصية كعب داير الطبيعية — تضع FLY WT كشريك السفر الذكي الذي يمكن لأي مسافر الاعتماد عليه بسهولة.'}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
};
