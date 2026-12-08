import React from 'react';
import {
  RefreshCw,
  FileEdit,
  Wallet,
  Headphones,
  TrendingDown,
  Tag,
  Sparkles,
  Award,
  CheckCircle2,
} from 'lucide-react';
import {
  AFTER_SALES_PILLARS,
  Language,
  MatrixLevel,
  OFFICIAL_SPONSORSHIP_POINTS,
  SERVICE_MATRIX_ROWS,
} from '../data/presentationData';
import { Reveal } from '../components/Reveal';

interface SectionProps {
  lang: Language;
  onOpenLightbox: (img: { src: string; title: string; subtitle?: string }) => void;
}

const MatrixBadge: React.FC<{ level: MatrixLevel; lang: Language }> = ({ level, lang }) => {
  if (level === 'none') {
    return <span className="text-[#A5AAB3]/30 font-mono text-sm">—</span>;
  }
  if (level === 'main') {
    return (
      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F28C28] text-[#101827] text-xs font-bold tracking-wide">
        {lang === 'en' ? 'Main' : 'أساسي'}
      </span>
    );
  }
  if (level === 'reminder') {
    return (
      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#C6A46A]/20 border border-[#C6A46A]/50 text-[#C6A46A] text-xs font-semibold">
        {lang === 'en' ? 'Reminder' : 'تذكير'}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#F7F5F0]/85 text-xs font-medium">
      {lang === 'en' ? 'Appearance' : 'ظهور'}
    </span>
  );
};

export const EpisodeThreeAndMatrixSections: React.FC<SectionProps> = ({ lang, onOpenLightbox }) => {
  const afterSalesIcons = [RefreshCw, FileEdit, Wallet, Headphones];

  return (
    <>
      {/* =====================================================================
          13 — EPISODE 03: THE WAY BACK (WITH AUTHENTIC RETURN-JOURNEY PHOTO)
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-[#0B111E] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <div
              onClick={() =>
                onOpenLightbox({
                  src: '/assets/creators/group-5.jpg',
                  title: lang === 'en' ? 'On the Way Back — Travel Archive' : 'طريق العودة — أرشيف الرحلات',
                })
              }
              className="relative rounded-3xl overflow-hidden border border-white/12 shadow-2xl cursor-pointer group"
            >
              <img
                src="/assets/creators/group-5.jpg"
                alt="Mohamed Elhagan resting on luggage with The Zozat at station"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#F28C28] text-[#101827] text-xs font-bold tracking-[0.18em] uppercase">
                {lang === 'en' ? '13 — EPISODE 03' : '13 — الحلقة 03'}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46A]">
                {lang === 'en' ? 'AFTER-SALES & REASSURANCE' : 'ما بعد الحجز والتوفير'}
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight">
              {lang === 'en' ? 'THE WAY BACK' : 'طريق العودة'}
            </h2>

            <p
              dir="rtl"
              className="text-xl sm:text-2xl font-bold text-[#F28C28]"
              style={{ fontFamily: "'Alexandria', sans-serif" }}
            >
              مش بس حجزنا… كمان بنوفر.
            </p>

            <p className="text-base sm:text-lg text-[#A5AAB3] leading-relaxed">
              {lang === 'en'
                ? 'Episode Three focuses on post-booking reassurance and real traveler savings — showcasing flight changes, booking corrections, the specialized refund team, 24/7 after-sales support, PNR price tracking, and the special K3AB DAYR audience promo code.'
                : 'تركز الحلقة الثالثة على راحة البال بعد الحجز والتوفير الحقيقي للمسافر — من خلال تعديل الرحلات والبيانات، فريق الاسترداد المتخصص، دعم ما بعد البيع 24/7، ميزة تتبع أسعار PNR، وكود الخصم الخاص بالجمهور.'}
            </p>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          14 — AFTER-SALES SERVICES (ALL 4 CATEGORIES + EXACT CONDITIONS)
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-light text-[#101827]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                {lang === 'en' ? '14 — AFTER-SALES SERVICES' : '14 — خدمات ما بعد البيع (After Sales)'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
              {lang === 'en' ? 'Support That Stays With You' : 'دعم حقيقي يستمر بعد الحجز'}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {AFTER_SALES_PILLARS.map((item, idx) => {
              const Icon = afterSalesIcons[idx];
              return (
                <Reveal key={item.num} delay={idx * 0.06}>
                  <div className="h-full bg-white rounded-3xl p-7 sm:p-8 border border-[#101827]/10 shadow-[0_12px_36px_rgba(16,24,39,0.05)] flex items-start gap-5">
                    <div className="shrink-0 flex flex-col items-center gap-2.5">
                      <span className="text-2xl font-display font-black text-[#F28C28]">
                        {item.num}
                      </span>
                      <div className="w-11 h-11 rounded-xl bg-[#101827] text-[#F7F5F0] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-[#101827]">
                        {item.title[lang]}
                      </h3>
                      <p className="text-sm sm:text-base text-[#4B5563] mt-2 leading-relaxed">
                        {item.desc[lang]}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          15 — PNR PRICE TRACKING
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-dark text-[#F7F5F0] relative overflow-hidden">
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#F28C28]/[0.07] blur-[140px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F28C28]/15 border border-[#F28C28]/35 text-[#F28C28] text-xs font-bold tracking-[0.2em] uppercase">
              <TrendingDown className="w-4 h-4" />
              <span>{lang === 'en' ? '15 — PNR PRICE TRACKING' : '15 — ميزة تتبع أسعار PNR'}</span>
            </div>

            <h2 className="mt-5 text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-[1.06] max-w-4xl">
              {lang === 'en' ? (
                <>
                  WE DON’T JUST BOOK. <span className="text-[#F28C28]">WE HELP YOU SAVE.</span>
                </>
              ) : (
                <>
                  نحن لا نحجز فقط. <span className="text-[#F28C28]">نحن نساعدك على التوفير.</span>
                </>
              )}
            </h2>

            <p className="mt-5 text-base sm:text-xl text-[#A5AAB3] max-w-3xl leading-relaxed">
              {lang === 'en'
                ? 'The PNR service tracks possible lower prices for the same booking details and travel class. If an eligible lower price becomes available, the FLY WT team contacts the customer and offers a reduction subject to applicable terms.'
                : 'تتبع ميزة PNR فرص توفر أسعار أقل لنفس تفاصيل الحجز ودرجة السفر. وعند توفر سعر أقل مؤهل، يتواصل فريق FLY WT مع العميل ويقدم له تخفيضاً وفقاً للشروط المطبقة.'}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                title: { en: 'Same Class & Booking Details', ar: 'نفس الدرجة وتفاصيل الحجز' },
                desc: {
                  en: 'Monitors fare movements matching the customer’s exact itinerary and cabin class.',
                  ar: 'متابعة تغيّرات الأسعار لنفس مسار الرحلة ودرجة السفر المحجوزة.',
                },
              },
              {
                step: '02',
                title: { en: 'Eligible Lower Fare Detected', ar: 'رصد سعر أقل مؤهل' },
                desc: {
                  en: 'Identifies qualifying price drops according to the official PNR service terms.',
                  ar: 'التحقق من توفر سعر أقل مؤهل وفق آلية وشروط الخدمة.',
                },
              },
              {
                step: '03',
                title: { en: 'Direct Customer Contact', ar: 'تواصل وتخفيض مباشر' },
                desc: {
                  en: 'The team proactively reaches out to offer the eligible price reduction.',
                  ar: 'يتواصل الفريق مع العميل مباشرة لتقديم التخفيض المؤهل.',
                },
              },
            ].map((s, idx) => (
              <Reveal key={s.step} delay={idx * 0.08}>
                <div className="h-full rounded-2xl bg-[#171A20] border border-white/12 p-7">
                  <span className="text-3xl font-display font-black text-[#F28C28]">{s.step}</span>
                  <h3 className="text-lg font-display font-bold mt-3">{s.title[lang]}</h3>
                  <p className="text-sm text-[#A5AAB3] mt-2 leading-relaxed">{s.desc[lang]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          16 — PROMOTIONAL CODE (CONFIGURABLE PLACEHOLDER)
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-light text-[#101827]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                {lang === 'en' ? '16 — PROMOTIONAL CODE' : '16 — كود الخصم الترويجي'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight leading-[1.06]">
              {lang === 'en'
                ? 'Converting Attention Into Real Bookings.'
                : 'تحويل اهتمام الجمهور إلى حجوزات فعلية.'}
            </h2>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              {lang === 'en'
                ? 'Introduced in Episode 03 and amplified across promotional clips, the configurable K3AB DAYR audience code creates a direct, measurable bridge from story to checkout.'
                : 'يُقدَّم في الحلقة الثالثة والمقاطع الترويجية كود خصم خاص قابل للتخصيص لجمهور كعب داير لتحفيز الزيارات والحجوزات القابلة للقياس.'}
            </p>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
              <Sparkles className="w-4 h-4" />
              <span>
                {lang === 'en'
                  ? "YOUR JOURNEY DOESN'T END WITH A TICKET."
                  : 'رحلتك لا تنتهي بإصدار التذكرة.'}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="rounded-3xl bg-[#101827] text-[#F7F5F0] p-8 sm:p-10 border border-[#F28C28]/40 shadow-2xl text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F28C28]/15 text-[#F28C28] text-xs font-bold tracking-[0.2em] uppercase">
                <Tag className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'K3AB DAYR AUDIENCE CODE' : 'كود جمهور كعب داير'}</span>
              </div>
              <div className="mt-7 p-6 rounded-2xl bg-white/[0.04] border-2 border-dashed border-[#F28C28]/65">
                <span className="block text-[11px] uppercase tracking-[0.22em] text-[#A5AAB3]">
                  {lang === 'en' ? 'EDITABLE PLACEHOLDER UNTIL LAUNCH' : 'مساحة مخصصة للكود الرسمي عند الإطلاق'}
                </span>
                <span className="block text-2xl sm:text-3xl font-mono font-bold tracking-[0.16em] text-[#F7F5F0] mt-2">
                  {lang === 'en' ? '[ CODE TO BE SUPPLIED ]' : '[ يُضاف الكود عند التفعيل ]'}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          17 — SERVICE INTEGRATION ACROSS EPISODES (EXACT 11-ROW MATRIX)
      ===================================================================== */}
      <section
        id="services"
        className="py-24 sm:py-32 bg-[#0B111E] text-[#F7F5F0] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px w-8 bg-[#F28C28]" />
                <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                  {lang === 'en' ? '17 — SERVICE INTEGRATION MATRIX' : '17 — مصفوفة توزيع الخدمات'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
                {lang === 'en'
                  ? 'One Campaign. Eleven Integrated Services.'
                  : 'حملة واحدة. إحدى عشرة خدمة مدمجة.'}
              </h2>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <MatrixBadge level="main" lang={lang} />
              <MatrixBadge level="reminder" lang={lang} />
              <MatrixBadge level="appearance" lang={lang} />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 rounded-3xl bg-[#101827] border border-white/12 overflow-hidden shadow-2xl">
            {/* Header Row */}
            <div className="grid grid-cols-12 px-5 sm:px-7 py-4 bg-white/[0.04] border-b border-white/10 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#C6A46A]">
              <div className="col-span-6 sm:col-span-5">
                {lang === 'en' ? 'FLY WT Service' : 'خدمة FLY WT'}
              </div>
              <div className="col-span-2 text-center">{lang === 'en' ? 'Ep 01' : 'ح 01'}</div>
              <div className="col-span-2 text-center">{lang === 'en' ? 'Ep 02' : 'ح 02'}</div>
              <div className="col-span-2 sm:col-span-3 text-center">
                {lang === 'en' ? 'Ep 03' : 'ح 03'}
              </div>
            </div>

            {/* 11 Service Rows */}
            <div className="divide-y divide-white/[0.06]">
              {SERVICE_MATRIX_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 items-center px-5 sm:px-7 py-3.5 hover:bg-white/[0.025] transition-colors"
                >
                  <div className="col-span-6 sm:col-span-5 text-sm sm:text-base font-display font-semibold text-[#F7F5F0]">
                    {row.service[lang]}
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <MatrixBadge level={row.ep1} lang={lang} />
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <MatrixBadge level={row.ep2} lang={lang} />
                  </div>
                  <div className="col-span-2 sm:col-span-3 flex justify-center">
                    <MatrixBadge level={row.ep3} lang={lang} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          18 — SPONSORSHIP INTEGRATION & BRAND ROLES
      ===================================================================== */}
      <section
        id="sponsorship"
        className="py-24 sm:py-32 bg-editorial-grid-light text-[#101827] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px w-8 bg-[#F28C28]" />
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                  {lang === 'en' ? '18 — SPONSORSHIP INTEGRATION' : '18 — دمج الرعاية التجارية'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
                {lang === 'en' ? 'Natural, High-Visibility Brand Presence' : 'حضور طبيعي ومؤثر للعلامة التجارية'}
              </h2>
            </div>

            <div className="bg-white rounded-xl px-5 py-2.5 border border-[#101827]/12 shadow-sm flex items-center gap-3">
              <Award className="w-5 h-5 text-[#F28C28]" />
              <img src="/assets/logos/flywt.png" alt="FLY WT" className="h-7 w-auto object-contain" />
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            {OFFICIAL_SPONSORSHIP_POINTS.map((pt, idx) => (
              <Reveal key={pt.num} delay={idx * 0.04} className={idx === OFFICIAL_SPONSORSHIP_POINTS.length - 1 ? 'md:col-span-2' : ''}>
                <div
                  className={`rounded-2xl px-6 py-4 border flex items-center gap-4 ${
                    idx === OFFICIAL_SPONSORSHIP_POINTS.length - 1
                      ? 'bg-[#101827] text-[#F7F5F0] border-[#F28C28]/40'
                      : 'bg-white border-[#101827]/10 shadow-sm text-[#101827]'
                  }`}
                >
                  <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg bg-[#F28C28]/15 text-[#F28C28] shrink-0">
                    {pt.num}
                  </span>
                  <span className="text-sm sm:text-base font-display font-bold">{pt[lang]}</span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Clear Role Distinction Strip */}
          <Reveal delay={0.15} className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                tag: 'ProMedia',
                desc: {
                  en: 'Presenting & Producing Creative Agency',
                  ar: 'الوكالة الإبداعية المنتجة والمقدمة للعرض',
                },
              },
              {
                tag: 'FLY WT',
                desc: {
                  en: 'Official Sponsor & Exclusive Travel Partner',
                  ar: 'الراعي الرسمي وشريك السفر الحصري',
                },
              },
              {
                tag: lang === 'en' ? 'The Zozat & Mohamed Elhagan' : 'الزوزات ومحمد الهجان',
                desc: {
                  en: 'Campaign Personalities & Travel Creators',
                  ar: 'أبطال الحملة وصناع المحتوى المشاركون',
                },
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white p-5 border border-[#101827]/10 flex items-center gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F28C28] shrink-0" />
                <div>
                  <span className="block font-display font-bold text-[#101827]">{item.tag}</span>
                  <span className="text-xs text-[#4B5563]">{item.desc[lang]}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
};
