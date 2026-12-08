import React, { useState } from 'react';
import {
  Clock,
  CreditCard,
  Headphones,
  Building2,
  MapPin,
  ShieldCheck,
  ZoomIn,
  CheckCircle2,
  Plane,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BOOKING_JOURNEY_STEPS,
  BRANCH_NETWORK,
  Language,
  PAYMENT_METHODS,
  QATAR_DESTINATIONS,
} from '../data/presentationData';

interface EpisodeSlideProps {
  lang: Language;
  onOpenLightbox?: (img: { src: string; title: string; subtitle?: string }) => void;
}

/* ============================================================================
   SLIDE 06 — EPISODE 01: THE SURPRISE (STORY CHAPTER INTRO)
============================================================================ */
export const Slide06Episode1Intro: React.FC<EpisodeSlideProps> = ({ lang }) => {
  return (
    <div className="w-full h-full bg-editorial-grid-light text-[#101827] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#101827] text-[#F28C28] text-xs font-bold tracking-[0.18em] uppercase">
              {lang === 'en' ? '06 — EPISODE 01' : '06 — الحلقة 01'}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
              {lang === 'en' ? 'PRE-DEPARTURE & BOOKING' : 'التخطيط والحجز'}
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-[#101827] leading-[1.04]">
            {lang === 'en' ? 'THE SURPRISE' : 'المفاجأة'}
          </h2>

          <p
            dir="rtl"
            className="text-xl sm:text-2xl font-bold text-[#F28C28]"
            style={{ fontFamily: "'Alexandria', sans-serif" }}
          >
            احجز براحتك… واستعد للمفاجأة.
          </p>

          {lang === 'en' && (
            <p className="text-base text-[#4B5563] font-medium -mt-2">
              Book Your Way… and Get Ready for the Surprise.
            </p>
          )}

          <div className="border-s-4 border-[#F28C28] ps-5 py-1">
            <p className="text-base sm:text-lg text-[#171A20]/85 leading-relaxed">
              {lang === 'en'
                ? 'Episode One opens behind the scenes as Mazen and Moaz secretly plot their mission to Qatar. For the first time without Mohamed Elhagan handling logistics, they turn to FLY WT to compare flights, lock in a booking reference with Pay Later, and prepare for the big reveal.'
                : 'تبدأ الحلقة الأولى من الكواليس بينما يخطط مازن ومعاذ سراً لرحلتهما إلى قطر. وللمرة الأولى دون أن يتولى محمد الهجان الترتيبات، يعتمدان على FLY WT لمقارنة الرحلات وتثبيت رقم حجز بميزة Pay Later والاستعداد للمفاجأة الكبرى.'}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-[#101827] text-[#F7F5F0] p-7 sm:p-8 border border-[#F28C28]/30 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.22em] text-[#E5C158] font-bold">
              {lang === 'en' ? 'EPISODE 01 FOCUS' : 'محور الحلقة الأولى'}
            </span>
            <div className="bg-white rounded-lg px-3 py-1.5">
              <img src="/assets/logos/flywt.png" alt="FLY WT" className="h-6 w-auto object-contain" />
            </div>
          </div>

          <div className="space-y-3">
            {[
              { en: 'Secret Trip Planning by The Zozat', ar: 'التخطيط السري للرحلة من الزوزات' },
              { en: 'Real Online Flight Booking Experience', ar: 'تجربة حجز طيران أونلاين حقيقية' },
              { en: 'Pay Later & Flexible Payment Channels', ar: 'ميزة Pay Later ووسائل دفع متعددة' },
              { en: '24/7 Live Chat & Team Follow-up', ar: 'المحادثة الفورية 24/7 ومتابعة الفريق' },
              { en: 'The Unforgettable Airport Surprise', ar: 'لحظة المفاجأة الكبرى في المطار' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm font-medium"
              >
                <span className="font-mono text-xs text-[#F28C28] font-bold">0{idx + 1}</span>
                <span>{item[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 07 — THE BOOKING JOURNEY (8 SEQUENTIAL STEPS + PAY LATER CLARITY)
============================================================================ */
export const Slide07BookingJourney: React.FC<EpisodeSlideProps> = ({ lang }) => {
  const [activeStep, setActiveStep] = useState(3); // Highlight Pay Later by default
  const current = BOOKING_JOURNEY_STEPS[activeStep];

  return (
    <div className="w-full h-full bg-editorial-grid-dark text-[#F7F5F0] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                {lang === 'en' ? '07 — THE BOOKING JOURNEY' : '07 — رحلة الحجز'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
              {lang === 'en' ? 'Eight Seamless Steps to Takeoff' : 'ثماني خطوات سلسة حتى إصدار التذكرة'}
            </h2>
          </div>
          <span className="text-xs font-mono text-[#E5C158] px-3 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            {lang === 'en' ? 'Interactive Booking Flow' : 'مسار حجز تفاعلي'}
          </span>
        </div>

        {/* 8-Step Interactive Grid */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BOOKING_JOURNEY_STEPS.map((st, idx) => {
            const active = idx === activeStep;
            return (
              <button
                key={st.step}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-xl border text-start transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F28C28] border-[#F28C28] text-[#101827] shadow-lg'
                    : 'bg-white/[0.04] border-white/10 text-[#F7F5F0] hover:border-white/30'
                }`}
              >
                <span
                  className={`block font-mono text-xs font-bold ${
                    active ? 'text-[#101827]/75' : 'text-[#F28C28]'
                  }`}
                >
                  {st.step}
                </span>
                <span className="block text-sm font-display font-bold mt-1">{st.title[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail + Mandatory Pay Later / Ticket Issuance Distinction */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-[#171A20] border border-white/12 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#F28C28] font-bold">
                {lang === 'en' ? `STEP ${current.step} OF 08` : `الخطوة ${current.step} من 08`}
              </span>
              <h3 className="text-2xl font-display font-bold text-[#F7F5F0] mt-2">
                {current.title[lang]}
              </h3>
              <p className="text-base text-[#A5AAB3] mt-2.5 leading-relaxed">{current.desc[lang]}</p>
            </div>
            <div className="mt-5 flex items-center gap-2">
              <button
                onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                disabled={activeStep === 0}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-white/15 hover:border-[#F28C28] disabled:opacity-30 cursor-pointer"
              >
                {lang === 'en' ? 'Previous' : 'السابق'}
              </button>
              <button
                onClick={() => setActiveStep((s) => Math.min(BOOKING_JOURNEY_STEPS.length - 1, s + 1))}
                disabled={activeStep === BOOKING_JOURNEY_STEPS.length - 1}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F28C28] text-[#101827] disabled:opacity-30 cursor-pointer"
              >
                {lang === 'en' ? 'Next Step' : 'الخطوة التالية'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0B111E] border border-[#D4AF37]/35 p-6 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E5C158]">
              <Clock className="w-4 h-4" />
              <span>{lang === 'en' ? 'HOW PAY LATER WORKS' : 'آلية عمل Pay Later'}</span>
            </div>
            <ul className="mt-3 space-y-2.5 text-sm text-[#F7F5F0]/90">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] mt-2 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Complete booking details and obtain a booking reference without immediate payment.'
                    : 'استكمال بيانات الحجز والحصول على رقم حجز مرجعي دون دفع فوري.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] mt-2 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Return to complete payment within the specified time limit.'
                    : 'العودة لإتمام الدفع خلال المهلة الزمنية المحددة.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] mt-2 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Ticket issuance occurs after payment is completed.'
                    : 'يتم إصدار التذكرة الفعلية بعد إتمام الدفع.'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 08 — PAYMENT & CUSTOMER SUPPORT
============================================================================ */
export const Slide08PaymentSupport: React.FC<EpisodeSlideProps> = ({ lang }) => {
  return (
    <div className="w-full h-full bg-editorial-grid-light text-[#101827] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="h-px w-8 bg-[#F28C28]" />
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
            {lang === 'en' ? '08 — PAYMENT & CUSTOMER SUPPORT' : '08 — الدفع ودعم العملاء'}
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#101827]">
          {lang === 'en' ? 'Pay Your Way. Backed 24/7.' : 'ادفع بالطريقة التي تناسبك. بدعم متواصل 24/7.'}
        </h2>

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 7 Payment Options */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-7 border border-[#101827]/10 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[#F28C28]/15 text-[#F28C28] flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-[#101827]">
                  {lang === 'en' ? '7 Flexible Payment Channels' : '7 وسائل دفع مرنة'}
                </h3>
                <p className="text-xs text-[#6B7280]">
                  {lang === 'en' ? 'Online, mobile wallets, bank transfer, and cash' : 'أونلاين، محافظ إلكترونية، تحويل بنكي، ونقدي'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PAYMENT_METHODS.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-[#F7F5F0] border border-[#101827]/8 text-sm font-medium text-[#101827] ${
                    idx === PAYMENT_METHODS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-[#F28C28] shrink-0" />
                  <span>{m[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Chat 24/7 + Price Transparency */}
          <div className="lg:col-span-5 rounded-2xl bg-[#101827] text-[#F7F5F0] p-7 border border-[#F28C28]/35 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F28C28]/15 text-[#F28C28] text-xs font-bold tracking-[0.18em] uppercase">
                <Headphones className="w-4 h-4" />
                <span>LIVE CHAT 24/7</span>
              </div>

              <h3 className="text-2xl font-display font-bold mt-4">
                {lang === 'en' ? 'Real Human Support & Zero Hidden Fees' : 'دعم بشري حقيقي وشفافية كاملة في السعر'}
              </h3>

              <ul className="mt-5 space-y-3.5 text-sm sm:text-base text-[#F7F5F0]/90">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] mt-2 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'Live Chat available 24/7 for booking assistance and customer follow-up.'
                      : 'خدمة Live Chat متاحة على مدار 24/7 للمساعدة في الحجز ومتابعة العملاء.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] mt-2 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? 'The displayed website price is the final price without additional fees.'
                      : 'السعر المعروض على الموقع هو السعر النهائي دون أي رسوم إضافية.'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs uppercase tracking-[0.18em] text-[#E5C158] font-semibold">
              {lang === 'en' ? 'Transparent Booking Confidence' : 'ثقة كاملة ووضوح في كل خطوة'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 09 — THE AIRPORT SURPRISE (CINEMATIC STORYTELLING SLIDE)
============================================================================ */
export const Slide09AirportSurprise: React.FC<EpisodeSlideProps> = ({ lang }) => {
  return (
    <div className="relative w-full h-full bg-[#0B111E] text-[#F7F5F0] flex items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[640px] h-[340px] rounded-full bg-[#F28C28]/[0.07] blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto py-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Plane className="w-4 h-4 text-[#F28C28]" />
          <span className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F28C28]">
            {lang === 'en' ? '09 — EPISODE 01 CLIMAX' : '09 — ذروة الحلقة الأولى'}
          </span>
        </div>

        <h2 className="text-center text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-[#F7F5F0]">
          {lang === 'en' ? 'THE AIRPORT SURPRISE.' : 'مفاجأة المطار.'}
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              step: '01',
              title: { en: 'Solo Departure', ar: 'رحلة عمل فردية' },
              body: {
                en: 'Mohamed Elhagan arrives at the airport believing he is traveling to Qatar completely alone for work.',
                ar: 'يصل محمد الهجان إلى المطار معتقداً أنه مسافر إلى قطر بمفرده في رحلة عمل هادئة.',
              },
            },
            {
              step: '02',
              title: { en: 'The Unexpected Reveal', ar: 'لحظة الكشف غير المتوقعة' },
              body: {
                en: 'Mazen and Moaz appear right at the airport — tickets issued, bags packed, and cameras rolling.',
                ar: 'يظهر مازن ومعاذ فجأة في المطار — التذاكر جاهزة، الحقائب محضّرة، والكاميرات توثق اللحظة.',
              },
            },
            {
              step: '03',
              title: { en: 'Pure Authentic Reaction', ar: 'رد فعل عفوي حقيقي' },
              body: {
                en: 'Unscripted shock, laughter, and genuine emotion — setting the tone for an unforgettable Qatar adventure.',
                ar: 'دهشة حقيقية وضحك عفوي ومشاعر صادقة — تشعل بداية مغامرة استثنائية في قطر.',
              },
            },
          ].map((beat) => (
            <div
              key={beat.step}
              className="rounded-2xl bg-white/[0.03] border border-white/12 p-6 sm:p-7 flex flex-col justify-between"
            >
              <span className="text-4xl font-display font-black text-[#F28C28]/40">{beat.step}</span>
              <div className="mt-4">
                <h3 className="text-xl font-display font-bold text-[#F7F5F0]">{beat.title[lang]}</h3>
                <p className="text-sm text-[#A5AAB3] mt-2.5 leading-relaxed">{beat.body[lang]}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs uppercase tracking-[0.22em] text-[#E5C158] font-semibold">
          {lang === 'en'
            ? 'DOCUMENTARY STORYTELLING — CAPTURED LIVE ON LOCATION'
            : 'توثيق حي وعفوي — يُصوّر لحظة بلحظة في موقع الحدث'}
        </p>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 10 — EPISODE 02: DISCOVER QATAR (STORY INTRO)
============================================================================ */
export const Slide10Episode2Intro: React.FC<EpisodeSlideProps> = ({ lang }) => {
  return (
    <div className="w-full h-full bg-editorial-grid-light text-[#101827] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#101827] text-[#F28C28] text-xs font-bold tracking-[0.18em] uppercase">
              {lang === 'en' ? '10 — EPISODE 02' : '10 — الحلقة 02'}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
              {lang === 'en' ? 'ON THE GROUND IN DOHA' : 'في قلب الدوحة'}
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-[#101827] leading-[1.04]">
            {lang === 'en' ? 'DISCOVER QATAR' : 'اكتشف قطر'}
          </h2>

          <p
            dir="rtl"
            className="text-xl sm:text-2xl font-bold text-[#F28C28]"
            style={{ fontFamily: "'Alexandria', sans-serif" }}
          >
            أنت مسافر ومش لوحدك.
          </p>

          {lang === 'en' && (
            <p className="text-base text-[#4B5563] font-medium -mt-2">
              You’re Traveling, and You’re Not Alone.
            </p>
          )}

          <div className="border-s-4 border-[#F28C28] ps-5 py-1">
            <p className="text-base sm:text-lg text-[#171A20]/85 leading-relaxed">
              {lang === 'en'
                ? 'Now united in Doha, the three creators blend Mohamed Elhagan’s work commitments with iconic travel experiences, spontaneous humor, and authentic interactions — reinforcing that with FLY WT, travelers are backed both online and offline.'
                : 'الآن يجتمع الثلاثي في الدوحة لتمتزج التزامات عمل محمد الهجان بتجارب السفر المميزة والكوميديا العفوية والتفاعلات الصادقة — لترسيخ رسالة أن المسافر مع FLY WT ليس وحده أبداً، أونلاين أو أوفلاين.'}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-[#101827]">
          <img
            src="/assets/qatar/souq-waqif.jpg"
            alt="Souq Waqif Doha"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E]/90 via-transparent to-transparent flex flex-col justify-end p-6 text-[#F7F5F0]">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F28C28] font-semibold">
              <Users className="w-4 h-4" />
              <span>{lang === 'en' ? 'THREE CREATORS IN QATAR' : 'الثلاثي في قطر'}</span>
            </div>
            <p className="text-sm text-[#F7F5F0]/85 mt-1.5">
              {lang === 'en'
                ? 'Work commitments, iconic landmarks, spontaneous humor, and real brand support.'
                : 'التزامات العمل، المعالم الأيقونية، روح الدعابة العفوية، والدعم الحقيقي للعلامة.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 11 — ONLINE OR OFFLINE (REGIONAL BRANCH PRESENCE)
============================================================================ */
export const Slide11OnlineOffline: React.FC<EpisodeSlideProps> = ({ lang }) => {
  return (
    <div className="w-full h-full bg-editorial-grid-dark text-[#F7F5F0] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                {lang === 'en' ? '11 — ONLINE OR OFFLINE' : '11 — أونلاين أو أوفلاين'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
              {lang === 'en' ? 'ONLINE WHEN YOU NEED US.' : 'أونلاين وقتما تحتاجنا.'}
              <span className="block text-[#F28C28] mt-1">
                {lang === 'en' ? 'ONLINE OR OFFLINE.' : 'أونلاين أو أوفلاين.'}
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#A5AAB3] max-w-md leading-relaxed">
            {lang === 'en'
              ? 'Customers can book on the website, reach customer support anytime, or visit FLY WT’s physical branches across the region.'
              : 'يمكن للعملاء الحجز عبر الموقع الإلكتروني، أو التواصل مع خدمة العملاء في أي وقت، أو زيارة فروع FLY WT الفعلية في المنطقة.'}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {BRANCH_NETWORK.map((b, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 border ${
                b.soon
                  ? 'bg-white/[0.02] border-dashed border-[#D4AF37]/45'
                  : 'bg-[#171A20] border-white/12'
              }`}
            >
              <div className="flex items-center justify-between">
                <MapPin className={`w-5 h-5 ${b.soon ? 'text-[#E5C158]' : 'text-[#F28C28]'}`} />
                <span
                  className={`text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-full font-semibold ${
                    b.soon ? 'bg-[#D4AF37]/15 text-[#E5C158]' : 'bg-[#F28C28]/15 text-[#F28C28]'
                  }`}
                >
                  {b.status[lang]}
                </span>
              </div>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-5xl font-display font-black text-[#F7F5F0]">{b.count}</span>
                <span className="text-xs uppercase tracking-[0.14em] text-[#A5AAB3]">
                  {lang === 'en' ? (b.count === 1 ? 'Branch' : 'Branches') : 'فرع'}
                </span>
              </div>
              <h3 className="text-lg font-display font-bold text-[#F7F5F0] mt-2">
                {b.country[lang]}
              </h3>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Headphones, en: 'Live Chat 24/7', ar: 'محادثة فورية 24/7' },
            { icon: ShieldCheck, en: 'Real Customer Support', ar: 'دعم عملاء حقيقي' },
            { icon: Building2, en: 'Physical Branch Network', ar: 'شبكة فروع فعلية' },
            { icon: Sparkles, en: 'Direct Booking Follow-up', ar: 'متابعة مباشرة للحجوزات' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10"
            >
              <item.icon className="w-4 h-4 text-[#F28C28] shrink-0" />
              <span className="text-sm font-medium text-[#F7F5F0]">{item[lang]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 12 — DISCOVER QATAR (CINEMATIC TRAVEL GALLERY — ABOVE-THE-FOLD FIT)
============================================================================ */
export const Slide12DiscoverQatarGallery: React.FC<EpisodeSlideProps> = ({
  lang,
  onOpenLightbox,
}) => {
  const [selected, setSelected] = useState(0);
  const activeDest = QATAR_DESTINATIONS[selected];

  return (
    <div className="w-full h-full bg-editorial-grid-light text-[#101827] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-6">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                {lang === 'en' ? '12 — DISCOVER QATAR' : '12 — اكتشف قطر'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-[#101827]">
              {lang === 'en' ? 'Iconic Destinations Across the Journey' : 'أبرز المعالم في رحلة قطر'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {QATAR_DESTINATIONS.map((d, idx) => (
              <button
                key={d.id}
                onClick={() => setSelected(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selected === idx
                    ? 'bg-[#101827] text-[#F7F5F0]'
                    : 'bg-white border border-[#101827]/12 text-[#374151] hover:border-[#F28C28]'
                }`}
              >
                {d.name[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div
            onClick={() =>
              onOpenLightbox?.({
                src: activeDest.image,
                title: activeDest.name[lang],
                subtitle: activeDest.desc[lang],
              })
            }
            className="lg:col-span-8 relative rounded-2xl overflow-hidden group cursor-pointer shadow-xl h-[280px] sm:h-[400px] bg-[#101827]"
          >
            <img
              src={activeDest.image}
              alt={activeDest.name[lang]}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E]/90 via-[#0B111E]/25 to-transparent" />
            <div className="absolute top-4 end-4 p-2 rounded-full bg-black/45 text-white backdrop-blur-md">
              <ZoomIn className="w-4 h-4" />
            </div>
            <div className="absolute bottom-0 inset-x-0 p-6 text-[#F7F5F0]">
              <span className="text-xs uppercase tracking-[0.2em] text-[#F28C28] font-semibold">
                {activeDest.subtitle[lang]}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold mt-1">
                {activeDest.name[lang]}
              </h3>
              <p className="text-sm text-[#F7F5F0]/85 mt-1.5 max-w-xl">{activeDest.desc[lang]}</p>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2">
            {QATAR_DESTINATIONS.map((d, idx) => (
              <button
                key={d.id}
                onClick={() => setSelected(idx)}
                className={`flex items-center gap-3 p-2 rounded-xl border text-start transition-all cursor-pointer ${
                  selected === idx
                    ? 'bg-white border-[#F28C28] shadow-md'
                    : 'bg-white/75 border-[#101827]/10 hover:bg-white'
                }`}
              >
                <img
                  src={d.image}
                  alt={d.name[lang]}
                  className="w-16 h-11 rounded-lg object-cover shrink-0 bg-[#101827]"
                />
                <div className="min-w-0">
                  <h4 className="text-sm font-display font-bold text-[#101827] truncate">
                    {d.name[lang]}
                  </h4>
                  <p className="text-[11px] text-[#6B7280] truncate">{d.subtitle[lang]}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
