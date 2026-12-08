import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Award,
  Share2,
  BarChart3,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
} from 'lucide-react';
import {
  CREATIVE_PILLARS,
  DELIVERABLES,
  Language,
  MARKETING_OBJECTIVES,
  PERFORMANCE_KPIS,
} from '../data/presentationData';
import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';

interface SectionProps {
  lang: Language;
  onOpenLightbox: (img: { src: string; title: string; subtitle?: string }) => void;
}

export const StrategyAndClosingSections: React.FC<SectionProps> = ({ lang, onOpenLightbox }) => {
  const isRtl = lang === 'ar';

  return (
    <>
      {/* =====================================================================
          19 — CREATIVE DIRECTION & CREATOR ROLES (WITH REAL GROUP MOSAIC)
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-dark text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#F28C28]" />
                <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                  {lang === 'en' ? '19 — CREATIVE DIRECTION' : '19 — التوجه الإبداعي'}
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight leading-[1.06]">
                {lang === 'en' ? 'DOCUMENTARY TRAVEL ENTERTAINMENT.' : 'ترفيه سفري بأسلوب وثائقي.'}
              </h2>

              <p className="text-base text-[#A5AAB3] leading-relaxed">
                {lang === 'en'
                  ? 'Every scene is built around natural dialogue, genuine reactions, and real service usage — never fabricated problems, fake testimonials, or forced ad reads.'
                  : 'كل مشهد مبني على الحوارات العفوية، ردود الأفعال الصادقة، والاستخدام الحقيقي للخدمات — دون أي مشكلات مفتعلة أو تجارب مصطنعة.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {CREATIVE_PILLARS.map((pillar, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-4 bg-[#171A20] border border-white/10 flex items-center gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-[#F28C28]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium text-[#F7F5F0]">{pillar[lang]}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Asymmetric 2-Photo Authentic Group Travel Mosaic */}
            <Reveal delay={0.14} className="lg:col-span-6 grid grid-cols-2 gap-4 items-center">
              <div
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/creators/group-2.jpg',
                    title: lang === 'en' ? 'K3AB DAYR — Authentic Travel Moments' : 'كعب داير — لحظات سفر حقيقية',
                  })
                }
                className="rounded-3xl overflow-hidden border border-white/12 shadow-2xl cursor-pointer group"
              >
                <img
                  src="/assets/creators/group-2.jpg"
                  alt="Mohamed Elhagan and The Zozat inside a cable car"
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/creators/group-4.jpg',
                    title: lang === 'en' ? 'K3AB DAYR — Genuine Brotherhood' : 'كعب داير — روح الأخوّة العفوية',
                  })
                }
                className="rounded-3xl overflow-hidden border border-white/12 shadow-2xl mt-8 cursor-pointer group"
              >
                <img
                  src="/assets/creators/group-4.jpg"
                  alt="Mohamed Elhagan and The Zozat laughing outdoors"
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          20 — DISTRIBUTION STRATEGY & AUDIENCE REACH (WITH ARCHIVE STRIP)
      ===================================================================== */}
      <section
        id="reach"
        className="py-24 sm:py-32 bg-[#0B111E] text-[#F7F5F0] border-t border-white/10 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                {lang === 'en' ? '20 — DISTRIBUTION & AUDIENCE REACH' : '20 — استراتيجية التوزيع والوصول'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
              {lang === 'en' ? 'A Story Built to Reach Millions.' : 'قصة تصل إلى الملايين عبر المنصات.'}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Reveal className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#171A20] to-[#101827] border border-[#F28C28]/40 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-[0.24em] text-[#C6A46A] font-semibold">
                  {lang === 'en' ? 'COMBINED CREATOR FOLLOWER BASE' : 'إجمالي قاعدة متابعي صناع المحتوى'}
                </span>
                <div className="mt-4 text-7xl sm:text-8xl font-display font-black text-[#F28C28] leading-none">
                  ~<CountUp target={12} suffix="M" />
                </div>
                <p className="mt-3 text-xl font-display font-bold tracking-[0.14em] uppercase">
                  {lang === 'en' ? 'COMBINED FOLLOWERS' : 'متابع تقريباً'}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-white/10 text-xs text-[#A5AAB3] leading-relaxed">
                {lang === 'en'
                  ? 'Note: Approximately 12M represents the combined follower audience across participating creators’ accounts — NOT guaranteed campaign views, reach, or impressions.'
                  : 'ملاحظة: يمثل رقم 12 مليون تقريباً إجمالي قاعدة المتابعين عبر حسابات صناع المحتوى المشاركين، ولا يمثل مشاهدات أو وصولاً مضموناً للحملة.'}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 flex flex-col justify-between gap-4">
              {[
                { name: 'Facebook', ar: 'فيسبوك', desc: { en: 'Full Episodes & High Shareability', ar: 'الحلقات الكاملة ومعدل مشاركة مرتفع' } },
                { name: 'Instagram', ar: 'إنستغرام', desc: { en: 'Reels, Visual Highlights & Stories', ar: 'ريلز، لقطات بصرية وتفاعل يومي' } },
                { name: 'TikTok', ar: 'تيك توك', desc: { en: 'Short-Form Clips & Rapid Discovery', ar: 'مقاطع قصيرة وانتشار سريع' } },
              ].map((p, idx) => (
                <div
                  key={p.name}
                  className="flex-1 rounded-2xl bg-white/[0.04] border border-white/10 p-6 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-11 h-11 rounded-xl bg-[#F28C28]/15 text-[#F28C28] font-display font-extrabold flex items-center justify-center text-sm">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold">
                        {lang === 'en' ? p.name : p.ar}
                      </h3>
                      <p className="text-sm text-[#A5AAB3] mt-0.5">{p.desc[lang]}</p>
                    </div>
                  </div>
                  <Share2 className="w-5 h-5 text-[#F28C28]/60 shrink-0" />
                </div>
              ))}
            </Reveal>
          </div>

          {/* Authentic Past-Adventures Editorial Strip */}
          <Reveal delay={0.16} className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { src: '/assets/creators/elhagan-2.jpg', cap: { en: 'Mohamed Elhagan — Winter Adventure Archive', ar: 'محمد الهجان — أرشيف المغامرات' } },
              { src: '/assets/creators/zozat-1.jpg', cap: { en: 'The Trio — Past Travel Memories', ar: 'الثلاثي — ذكريات رحلات سابقة' } },
              { src: '/assets/creators/zozat-4.jpg', cap: { en: 'Candid Brotherhood On Location', ar: 'لحظات عفوية أثناء التصوير' } },
            ].map((photo, idx) => (
              <div
                key={idx}
                onClick={() => onOpenLightbox({ src: photo.src, title: photo.cap[lang] })}
                className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] cursor-pointer group"
              >
                <img
                  src={photo.src}
                  alt={photo.cap[lang]}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E]/85 via-transparent to-transparent flex items-end p-4">
                  <span className="text-xs text-[#F7F5F0]/85 font-medium">{photo.cap[lang]}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          21 — CAMPAIGN DELIVERABLES (ALL 11 OFFICIAL DELIVERABLES)
      ===================================================================== */}
      <section
        id="deliverables"
        className="py-24 sm:py-32 bg-editorial-grid-light text-[#101827] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px w-8 bg-[#F28C28]" />
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                  {lang === 'en' ? '21 — CAMPAIGN DELIVERABLES' : '21 — مخرجات الحملة'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
                {lang === 'en' ? 'What This Partnership Delivers' : 'ما تقدمه هذه الشراكة'}
              </h2>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-[#101827] text-[#F7F5F0] text-xs font-mono font-semibold">
              {lang === 'en' ? '11 CORE DELIVERABLES' : '11 مخرجاً رئيسياً'}
            </span>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {DELIVERABLES.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.03}>
                <div className="bg-white rounded-2xl px-5 py-4 border border-[#101827]/10 shadow-sm flex items-center gap-4 hover:border-[#F28C28]/60 transition-colors">
                  <span className="font-mono text-sm font-bold text-[#F28C28] bg-[#F28C28]/10 px-2.5 py-1 rounded-lg shrink-0">
                    {item.num}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#101827]">
                    {item[lang]}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          22 — MARKETING OBJECTIVES & PERFORMANCE MEASUREMENT
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-dark text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                {lang === 'en' ? '22 — OBJECTIVES & PERFORMANCE' : '22 — الأهداف وقياس الأداء'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
              {lang === 'en' ? 'From Awareness to Measurable Conversion.' : 'من الوعي بالعلامة إلى تحويل قابل للقياس.'}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MARKETING_OBJECTIVES.map((obj, idx) => (
              <Reveal key={obj.step} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-[#171A20] border border-white/12 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-display font-black text-[#F28C28]">
                        {obj.step}
                      </span>
                      {idx < MARKETING_OBJECTIVES.length - 1 && (
                        <span className="hidden lg:flex w-7 h-7 rounded-full bg-white/5 items-center justify-center text-[#A5AAB3]">
                          {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-display font-extrabold tracking-wide">
                      {obj.title[lang]}
                    </h3>
                    <p className="text-sm text-[#A5AAB3] mt-2 leading-relaxed">{obj.desc[lang]}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.14} className="mt-8 rounded-3xl bg-white/[0.03] border border-white/12 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C6A46A]">
                <BarChart3 className="w-4 h-4" />
                <span>{lang === 'en' ? 'PERFORMANCE MEASUREMENT KPIs' : 'مؤشرات قياس الأداء (KPIs)'}</span>
              </div>
              <span className="text-xs text-[#A5AAB3]">
                {lang === 'en'
                  ? '* Measurement metrics only — not guaranteed views or results.'
                  : '* مؤشرات قياس وتقييم فقط — وليست مشاهدات أو نتائج مضمونة.'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PERFORMANCE_KPIS.map((kpi, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#101827] border border-white/10 text-sm text-[#F7F5F0] ${
                    idx === PERFORMANCE_KPIS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-[#F28C28] shrink-0" />
                  <span>{kpi[lang]}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          23 — EXCLUSIVITY & CAMPAIGN INVESTMENT (USD 15,000)
      ===================================================================== */}
      <section
        id="investment"
        className="py-28 sm:py-36 bg-[#0B111E] text-[#F7F5F0] relative overflow-hidden scroll-mt-16"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#C6A46A]/[0.08] blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-[#F28C28]/[0.07] blur-[130px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Reveal className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#171A20] via-[#101827] to-[#0B111E] border border-[#C6A46A]/45 p-8 sm:p-12 shadow-[0_30px_100px_rgba(0,0,0,0.6)] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.24em] uppercase text-[#C6A46A]">
                <Award className="w-4 h-4" />
                <span>{lang === 'en' ? '23 — CAMPAIGN INVESTMENT' : '23 — إجمالي استثمار الحملة'}</span>
              </div>

              <div className="mt-6">
                <div className="text-5xl sm:text-7xl font-display font-black tracking-tight leading-none">
                  <span className="text-[#C6A46A] text-3xl sm:text-4xl font-bold me-2">USD</span>
                  <span className="text-[#F28C28]">
                    <CountUp target={15000} />
                  </span>
                </div>
                <p className="mt-3 text-sm sm:text-base font-semibold tracking-[0.22em] uppercase text-[#C6A46A]">
                  {lang === 'en' ? 'FIFTEEN THOUSAND US DOLLARS.' : 'خمسة عشر ألف دولار أمريكي.'}
                </p>
              </div>

              <div className="my-7 h-px bg-gradient-to-r from-[#C6A46A]/50 via-white/15 to-transparent" />

              <p className="text-base sm:text-lg text-[#F7F5F0]/85 leading-relaxed">
                {lang === 'en'
                  ? 'This investment covers the complete three-episode Qatar collaboration, official exclusive FLY WT sponsorship, multi-platform publishing, promotional clips, audience discount code, and post-campaign performance reporting.'
                  : 'يشمل هذا الاستثمار كامل التعاون عبر الحلقات الثلاث في قطر، الرعاية الرسمية والحصرية لـ FLY WT، النشر عبر المنصات، المقاطع الترويجية، كود الخصم الخاص، وتقرير الأداء بعد الحملة.'}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 rounded-3xl bg-white/[0.03] border border-white/12 p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6A46A]/15 border border-[#C6A46A]/35 text-[#C6A46A] text-xs font-bold tracking-[0.18em] uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>{lang === 'en' ? 'SPONSORSHIP EXCLUSIVITY' : 'الحصرية التجارية'}</span>
              </div>

              <h3 className="text-2xl font-display font-bold mt-5">
                {lang === 'en' ? 'Exclusive Flight & Travel Partner' : 'الشريك الحصري لفئة الطيران والسفر'}
              </h3>

              <p className="text-sm sm:text-base text-[#A5AAB3] mt-3 leading-relaxed">
                {lang === 'en'
                  ? 'FLY WT is the official and exclusive sponsor of the flight booking and travel category across all three campaign episodes. No direct competitor from the same category will be included.'
                  : 'تكون FLY WT الراعي الرسمي والحصري في فئة حجز الطيران والسفر طوال الحلقات الثلاث، دون دمج أي منافس مباشر من نفس الفئة.'}
              </p>

              <p className="text-sm text-[#A5AAB3] mt-3 leading-relaxed">
                {lang === 'en'
                  ? 'Final scope and content usage rights are subject to the final agreement.'
                  : 'تخضع تفاصيل النطاق النهائي وحقوق استخدام المحتوى للاتفاق الرسمي النهائي.'}
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between">
              <div className="bg-white rounded-xl px-4 py-2">
                <img src="/assets/logos/flywt.png" alt="FLY WT" className="h-8 w-auto object-contain" />
              </div>
              <span className="text-xs uppercase tracking-[0.18em] text-[#F28C28] font-bold">
                {lang === 'en' ? 'Category Exclusive' : 'حصري بالكامل'}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          24 — FINAL CAMPAIGN STATEMENT
      ===================================================================== */}
      <section className="relative py-28 sm:py-36 bg-[#0B111E] text-[#F7F5F0] overflow-hidden border-t border-white/10">
        <img
          src="/assets/qatar/the-pearl.jpg"
          alt="Qatar Twilight"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B111E]/90 via-[#101827]/85 to-[#0B111E]" />

        <Reveal className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <span className="text-xs font-semibold tracking-[0.28em] uppercase text-[#F28C28]">
            {lang === 'en' ? '24 — OFFICIAL PARTNERSHIP PROPOSAL' : '24 — مقترح الشراكة الرسمي'}
          </span>

          <h2 className="mt-5 text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-[1.06]">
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

          {/* Dual Official Logos: ProMedia × FLY WT */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            <div className="bg-white rounded-2xl px-6 py-3.5 shadow-2xl">
              <img
                src="/assets/logos/promedia.jpg"
                alt="ProMedia Official Logo"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </div>
            <span className="text-2xl sm:text-3xl font-light text-[#F28C28]">×</span>
            <div className="bg-white rounded-2xl px-6 py-3.5 shadow-2xl">
              <img
                src="/assets/logos/flywt.png"
                alt="FLY WT Official Logo"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </div>
          </div>

          <div className="mt-9 space-y-2">
            <p className="text-base sm:text-lg font-display font-bold tracking-[0.16em] uppercase text-[#C6A46A]">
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
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-9 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-[#F28C28] hover:border-[#F28C28] hover:text-[#101827] text-xs font-semibold uppercase tracking-[0.2em] transition-all cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Back to Top' : 'العودة للأعلى'}</span>
          </button>
        </Reveal>
      </section>
    </>
  );
};
