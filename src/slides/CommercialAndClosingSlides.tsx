import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  RotateCcw,
  Award,
  Film,
  Share2,
  BarChart3,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import {
  CREATIVE_PILLARS,
  DELIVERABLES,
  Language,
  MARKETING_OBJECTIVES,
  PERFORMANCE_KPIS,
} from '../data/presentationData';
import { CountUp } from '../components/CountUp';

interface Props {
  lang: Language;
  onNavigate?: (index: number) => void;
}

/* ============================================================================
   SLIDE 19 — CREATIVE DIRECTION (DOCUMENTARY TRAVEL ENTERTAINMENT)
============================================================================ */
export const Slide19CreativeDirection: React.FC<Props> = ({ lang }) => {
  return (
    <div className="w-full h-full bg-editorial-grid-dark text-[#F7F5F0] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#F28C28]" />
            <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
              {lang === 'en' ? '19 — CREATIVE DIRECTION' : '19 — التوجه الإبداعي'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight leading-[1.06]">
            {lang === 'en' ? 'DOCUMENTARY TRAVEL ENTERTAINMENT.' : 'ترفيه سفري بأسلوب وثائقي.'}
          </h2>

          {/* Creative Relationship Triad */}
          <div className="space-y-2.5 pt-1">
            {[
              { role: lang === 'en' ? 'Elhagan' : 'الهجان', eq: lang === 'en' ? 'Travel Expert' : 'خبير السفر' },
              { role: lang === 'en' ? 'The Zozat' : 'الزوزات', eq: lang === 'en' ? 'Surprise & Entertainment' : 'المفاجأة والترفيه' },
              { role: 'FLY WT', eq: lang === 'en' ? 'Travel Partner' : 'شريك السفر' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10"
              >
                <span className="font-display font-bold text-[#F28C28]">{item.role}</span>
                <span className="text-xs uppercase tracking-[0.16em] text-[#F7F5F0] font-semibold">
                  = {item.eq}
                </span>
              </div>
            ))}
          </div>

          <div className="relative rounded-2xl overflow-hidden aspect-[16/8] bg-[#0B111E] border border-white/10">
            <img src="/assets/qatar/katara.jpg" alt="Katara Documentary" className="w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E]/85 via-transparent to-transparent flex items-end p-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F5F0]">
                <Film className="w-3.5 h-3.5 text-[#F28C28]" />
                {lang === 'en'
                  ? 'Preserving the natural personalities & humor of K3AB DAYR'
                  : 'الحفاظ على الشخصيات الطبيعية والكوميديا العفوية لكعب داير'}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {CREATIVE_PILLARS.map((pillar, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 bg-[#171A20] border border-white/10 flex items-center gap-4 hover:border-[#F28C28]/45 transition-colors"
            >
              <span className="text-lg font-display font-black text-[#F28C28] shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-sm sm:text-base font-display font-bold text-[#F7F5F0]">
                {pillar[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 20 — DISTRIBUTION & AUDIENCE REACH
============================================================================ */
export const Slide20AudienceReach: React.FC<Props> = ({ lang }) => {
  const platforms = [
    { name: 'FACEBOOK', ar: 'فيسبوك (FACEBOOK)', role: { en: 'Full Episodes & High Shareability', ar: 'الحلقات الكاملة ومشاركات واسعة' } },
    { name: 'INSTAGRAM', ar: 'إنستغرام (INSTAGRAM)', role: { en: 'Reels, Highlights & Visual Storytelling', ar: 'ريلز، لقطات مختارة وسرد بصري' } },
    { name: 'TIKTOK', ar: 'تيك توك (TIKTOK)', role: { en: 'Viral Moments & Rapid Discovery', ar: 'لحظات سريعة الانتشار واكتشاف واسع' } },
  ];

  return (
    <div className="w-full h-full bg-[#0B111E] text-[#F7F5F0] flex items-center relative overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-[#F28C28]/[0.06] blur-[130px]" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="h-px w-8 bg-[#F28C28]" />
          <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
            {lang === 'en' ? '20 — DISTRIBUTION & AUDIENCE REACH' : '20 — التوزيع والوصول الجماهيري'}
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
          {lang === 'en' ? 'A STORY THAT REACHES MILLIONS.' : 'قصة تصل إلى الملايين.'}
        </h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#171A20] to-[#101827] border border-[#F28C28]/40 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#E5C158] font-semibold">
                {lang === 'en' ? 'PARTICIPATING CREATORS AUDIENCE' : 'قاعدة متابعي صناع المحتوى المشاركين'}
              </span>
              <div className="mt-4 text-7xl sm:text-8xl font-display font-black text-[#F28C28] leading-none tracking-tight">
                ~<CountUp target={12} suffix="M" />
              </div>
              <p className="mt-3 text-xl font-display font-bold tracking-[0.14em] uppercase text-[#F7F5F0]">
                {lang === 'en' ? 'MILLION FOLLOWERS' : 'مليون متابع تقريباً'}
              </p>
            </div>
            <p className="mt-6 pt-4 border-t border-white/10 text-xs text-[#A5AAB3] leading-relaxed">
              {lang === 'en'
                ? 'Represents the approximate combined follower base of participating creators across platforms, not guaranteed campaign views or reach.'
                : 'يمثل هذا الرقم قاعدة المتابعين الإجمالية التقريبية لصناع المحتوى المشاركين عبر المنصات، ولا يمثل مشاهدات أو وصولاً مضموناً للحملة.'}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {platforms.map((p, idx) => (
              <div
                key={p.name}
                className="flex-1 rounded-2xl bg-white/[0.04] border border-white/10 p-6 flex items-center justify-between gap-4 hover:border-[#F28C28]/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="w-11 h-11 rounded-xl bg-[#F28C28]/15 text-[#F28C28] font-display font-extrabold flex items-center justify-center text-sm">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-[#F7F5F0]">
                      {lang === 'en' ? p.name : p.ar}
                    </h3>
                    <p className="text-sm text-[#A5AAB3] mt-0.5">{p.role[lang]}</p>
                  </div>
                </div>
                <Share2 className="w-5 h-5 text-[#F28C28]/60 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 21 — CAMPAIGN DELIVERABLES (ALL 11 OFFICIAL DELIVERABLES)
============================================================================ */
export const Slide21Deliverables: React.FC<Props> = ({ lang }) => {
  return (
    <div className="w-full h-full bg-editorial-grid-light text-[#101827] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                {lang === 'en' ? '21 — CAMPAIGN DELIVERABLES' : '21 — مخرجات الحملة الرسمية'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-[#101827]">
              {lang === 'en' ? 'WHAT THE PARTNERSHIP DELIVERS.' : 'ما تقدمه هذه الشراكة.'}
            </h2>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-[#101827] text-[#F7F5F0] text-xs font-mono font-semibold">
            {lang === 'en' ? '11 OFFICIAL DELIVERABLES' : '11 مخرجاً رسمياً'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {DELIVERABLES.map((item) => (
            <div
              key={item.num}
              className="bg-white rounded-xl px-5 py-3.5 border border-[#101827]/10 shadow-[0_4px_16px_rgba(16,24,39,0.04)] flex items-center gap-4 hover:border-[#F28C28]/60 transition-colors"
            >
              <span className="font-mono text-sm font-bold text-[#F28C28] bg-[#F28C28]/10 px-2.5 py-1 rounded-lg shrink-0">
                {item.num}
              </span>
              <span className="text-sm sm:text-[15px] font-medium text-[#101827] leading-snug">
                {item[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 22 — MARKETING OBJECTIVES & PERFORMANCE MEASUREMENT
============================================================================ */
export const Slide22ObjectivesPerformance: React.FC<Props> = ({ lang }) => {
  const isRtl = lang === 'ar';

  return (
    <div className="w-full h-full bg-editorial-grid-dark text-[#F7F5F0] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="h-px w-8 bg-[#F28C28]" />
          <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
            {lang === 'en' ? '22 — MARKETING OBJECTIVES & PERFORMANCE' : '22 — الأهداف التسويقية وقياس الأداء'}
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
          {lang === 'en' ? 'FROM AWARENESS TO MEASURABLE IMPACT.' : 'من الوعي بالعلامة إلى أثر قابل للقياس.'}
        </h2>

        {/* 4-Stage Marketing Funnel */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {MARKETING_OBJECTIVES.map((obj, idx) => (
            <div
              key={obj.step}
              className="rounded-2xl bg-[#171A20] border border-white/12 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-display font-black text-[#F28C28]">{obj.step}</span>
                  {idx < MARKETING_OBJECTIVES.length - 1 && (
                    <span className="hidden lg:flex w-6 h-6 rounded-full bg-white/5 items-center justify-center text-[#A5AAB3]">
                      {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-display font-extrabold tracking-wide text-[#F7F5F0]">
                  {obj.title[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-[#A5AAB3] mt-1.5 leading-relaxed">{obj.desc[lang]}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Performance Measurement KPIs */}
        <div className="mt-6 rounded-2xl bg-white/[0.03] border border-white/12 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E5C158]">
              <BarChart3 className="w-4 h-4" />
              <span>{lang === 'en' ? 'PERFORMANCE MEASUREMENT PLAN (KPIs)' : 'خطة قياس الأداء (KPIs)'}</span>
            </div>
            <span className="text-[11px] text-[#A5AAB3]">
              {lang === 'en'
                ? '* Measurement indicators only — not guaranteed performance results.'
                : '* مؤشرات قياس وتقييم فقط — وليست نتائج مضمونة مسبقاً.'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {PERFORMANCE_KPIS.map((kpi, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#101827] border border-white/10 text-xs sm:text-sm text-[#F7F5F0] ${
                  idx === PERFORMANCE_KPIS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#F28C28] shrink-0" />
                <span>{kpi[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 23 — EXCLUSIVITY & PARTNERSHIP INVESTMENT (USD 15,000)
============================================================================ */
export const Slide23ExclusivityInvestment: React.FC<Props> = ({ lang }) => {
  const includedScope = [
    { en: 'Full 3-episode Qatar production & collaboration', ar: 'إنتاج 3 حلقات رئيسية في قطر بالتعاون الكامل' },
    { en: 'Official exclusive FLY WT sponsorship & brand mentions', ar: 'رعاية رسمية وحصرية وذكر العلامة في جميع الحلقات' },
    { en: 'Publishing across Facebook, Instagram & TikTok + promo clips', ar: 'النشر عبر فيسبوك وإنستغرام وتيك توك + مقاطع ترويجية' },
    { en: 'Special K3AB DAYR audience discount code', ar: 'كود خصم خاص لجمهور كعب داير' },
    { en: 'Post-campaign performance report', ar: 'تقرير أداء شامل بعد انتهاء الحملة' },
  ];

  return (
    <div className="w-full h-full bg-[#0B111E] text-[#F7F5F0] flex items-center relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#D4AF37]/[0.08] blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#F28C28]/[0.07] blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Financial Proposal Centerpiece */}
        <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#171A20] via-[#101827] to-[#0B111E] border border-[#D4AF37]/45 p-7 sm:p-10 shadow-[0_30px_100px_rgba(0,0,0,0.6)] flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.24em] uppercase text-[#E5C158]">
              <Award className="w-4 h-4" />
              <span>
                {lang === 'en' ? '23 — TOTAL PARTNERSHIP INVESTMENT' : '23 — إجمالي استثمار الشراكة'}
              </span>
            </div>

            <div className="mt-5">
              <div className="text-5xl sm:text-7xl font-display font-black tracking-tight text-[#F7F5F0] leading-none">
                <span className="text-[#E5C158] text-3xl sm:text-4xl font-bold me-2">USD</span>
                <span className="text-[#F28C28]">
                  <CountUp target={15000} />
                </span>
              </div>
              <p className="mt-3 text-sm sm:text-base font-semibold tracking-[0.22em] uppercase text-[#E5C158]">
                {lang === 'en' ? 'FIFTEEN THOUSAND US DOLLARS.' : 'خمسة عشر ألف دولار أمريكي.'}
              </p>
            </div>

            <div className="my-6 h-px bg-gradient-to-r from-[#D4AF37]/50 via-white/15 to-transparent" />

            <ul className="space-y-2.5">
              {includedScope.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F7F5F0]/90">
                  <CheckCircle2 className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Brand Exclusivity Panel */}
        <div className="lg:col-span-5 rounded-3xl bg-white/[0.03] border border-white/12 p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#E5C158] text-xs font-bold tracking-[0.18em] uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>{lang === 'en' ? 'BRAND EXCLUSIVITY' : 'الحصرية التجارية'}</span>
            </div>

            <h3 className="text-2xl font-display font-bold text-[#F7F5F0] mt-5">
              {lang === 'en' ? 'One Official Travel Partner' : 'شريك سفر رسمي وحيد'}
            </h3>

            <p className="text-sm sm:text-base text-[#A5AAB3] mt-3 leading-relaxed">
              {lang === 'en'
                ? 'FLY WT will be the official and exclusive sponsor in the flight booking and travel category throughout the three episodes.'
                : 'ستكون FLY WT الراعي الرسمي والحصري ضمن فئة حجز الطيران والسفر طوال الحلقات الثلاث.'}
            </p>

            <p className="text-sm text-[#A5AAB3] mt-3 leading-relaxed">
              {lang === 'en'
                ? 'The final agreement will define the scope of exclusivity and additional content usage rights.'
                : 'سيحدد الاتفاق النهائي نطاق الحصرية وحقوق الاستخدام الإضافي للمحتوى.'}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
            <div className="bg-white rounded-xl px-4 py-2">
              <img src="/assets/logos/flywt.png" alt="FLY WT" className="h-8 w-auto object-contain" />
            </div>
            <span className="text-xs uppercase tracking-[0.18em] text-[#F28C28] font-bold">
              {lang === 'en' ? 'Category Exclusive' : 'حصري في الفئة'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 24 — FINAL PARTNERSHIP CLOSING
============================================================================ */
export const Slide24Closing: React.FC<Props> = ({ lang, onNavigate }) => {
  return (
    <div className="relative w-full h-full bg-[#0B111E] text-[#F7F5F0] flex items-center justify-center overflow-hidden px-6">
      <img
        src="/assets/qatar/the-pearl.jpg"
        alt="Qatar Twilight"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B111E]/90 via-[#101827]/85 to-[#0B111E]" />

      <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center">
        <span className="text-xs font-semibold tracking-[0.28em] uppercase text-[#F28C28]">
          {lang === 'en' ? '24 — OFFICIAL PARTNERSHIP PROPOSAL' : '24 — مقترح الشراكة الرسمي'}
        </span>

        <h2 className="mt-4 text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-[1.06] text-[#F7F5F0]">
          {lang === 'en' ? (
            <>
              THREE EPISODES.
              <span className="block text-[#F28C28]">ONE JOURNEY.</span>
              <span className="block">UNFORGETTABLE MEMORIES.</span>
            </>
          ) : (
            <>
              ثلاث حلقات.
              <span className="block text-[#F28C28]">رحلة واحدة.</span>
              <span className="block">ذكريات لا تُنسى.</span>
            </>
          )}
        </h2>

        {/* Dual Official Logos Lockup: ProMedia × FLY WT */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
          <div className="bg-white rounded-2xl px-6 py-3.5 shadow-2xl">
            <img
              src="/assets/logos/promedia.jpg"
              alt="ProMedia Official Logo"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>
          <span className="text-2xl sm:text-3xl font-light text-[#F28C28]">×</span>
          <div className="bg-white rounded-2xl px-6 py-3.5 shadow-2xl">
            <img
              src="/assets/logos/flywt.png"
              alt="FLY WT Official Logo"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>
        </div>

        {/* Final Bilingual Signature */}
        <div className="mt-7 space-y-2">
          <p className="text-base sm:text-lg font-display font-bold tracking-[0.16em] uppercase text-[#E5C158]">
            YOUR JOURNEY, OUR COMMITMENT.
          </p>
          <p
            dir="rtl"
            className="text-xl sm:text-2xl font-bold text-[#F7F5F0]"
            style={{ fontFamily: "'Alexandria', sans-serif" }}
          >
            معاك من أول قرار السفر لحد ما ترجع.
          </p>
          <p className="pt-2 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#A5AAB3]">
            {lang === 'en'
              ? "LET'S TURN A SURPRISE INTO AN UNFORGETTABLE JOURNEY."
              : 'دعونا نحول المفاجأة إلى رحلة لا تُنسى.'}
          </p>
        </div>

        <button
          onClick={() => onNavigate?.(0)}
          className="mt-7 inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-[#F28C28] hover:border-[#F28C28] hover:text-[#101827] text-xs font-semibold uppercase tracking-[0.2em] transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{lang === 'en' ? 'Replay Presentation' : 'إعادة العرض من البداية'}</span>
        </button>
      </div>
    </div>
  );
};
