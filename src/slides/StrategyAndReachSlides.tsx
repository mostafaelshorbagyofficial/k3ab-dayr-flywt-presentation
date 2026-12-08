import React, { useState } from 'react';
import {
  CheckCircle2,
  RefreshCw,
  FileEdit,
  Wallet,
  Headphones,
  TrendingDown,
  Tag,
  Sparkles,
  Layers,
  Award,
} from 'lucide-react';
import {
  AFTER_SALES_PILLARS,
  Language,
  OFFICIAL_SPONSORSHIP_POINTS,
  SERVICE_MATRIX,
} from '../data/presentationData';

interface Props {
  lang: Language;
}

/* ============================================================================
   SLIDE 13 — EPISODE 03: THE WAY BACK (STORY INTRO)
============================================================================ */
export const Slide13Episode3Intro: React.FC<Props> = ({ lang }) => {
  return (
    <div className="relative w-full h-full bg-[#0B111E] text-[#F7F5F0] flex items-center overflow-hidden">
      <img
        src="/assets/qatar/lusail.jpg"
        alt="Lusail Qatar Twilight"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B111E] via-[#101827]/88 to-[#0B111E]/75" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#F28C28] text-[#101827] text-xs font-bold tracking-[0.18em] uppercase">
              {lang === 'en' ? '13 — EPISODE 03' : '13 — الحلقة 03'}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C158]">
              {lang === 'en' ? 'AFTER-SALES & VALUE' : 'ما بعد البيع والتوفير'}
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-[1.04]">
            {lang === 'en' ? 'THE WAY BACK' : 'طريق العودة'}
          </h2>

          <p
            dir="rtl"
            className="text-xl sm:text-2xl font-bold text-[#F28C28]"
            style={{ fontFamily: "'Alexandria', sans-serif" }}
          >
            مش بس حجزنا… كمان بنوفر.
          </p>

          {lang === 'en' && (
            <p className="text-base text-[#E5C158] font-medium -mt-2">
              We Don’t Just Book… We Help You Save.
            </p>
          )}

          <p className="text-base sm:text-lg text-[#A5AAB3] max-w-2xl leading-relaxed">
            {lang === 'en'
              ? 'As the Qatar journey wraps up, Episode Three highlights what truly sets FLY WT apart — dedicated after-sales care, flight changes, booking corrections, specialized refunds, PNR fare monitoring, and a special audience promo code.'
              : 'مع ختام رحلة قطر، تسلط الحلقة الثالثة الضوء على ما يميز FLY WT حقاً — خدمات ما بعد البيع، تعديل الرحلات والبيانات، فريق الاسترداد، متابعة أسعار PNR، وكود الخصم الخاص بالجمهور.'}
          </p>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-white/[0.04] border border-white/12 backdrop-blur-md p-7 space-y-3">
          <span className="text-xs uppercase tracking-[0.22em] text-[#F28C28] font-bold">
            {lang === 'en' ? 'WHY AFTER-SALES MATTERS' : 'أهمية خدمات ما بعد الحجز'}
          </span>
          {[
            { en: 'Real support when travel plans shift', ar: 'دعم حقيقي عند تغيّر خطط السفر' },
            { en: 'Clear, transparent correction & refund paths', ar: 'إجراءات واضحة للتعديل والاسترداد' },
            { en: 'Proactive PNR lower-price monitoring', ar: 'مراقبة استباقية لانخفاض الأسعار عبر PNR' },
            { en: 'Direct audience conversion via Promo Code', ar: 'تحويل مباشر للجمهور عبر كود الخصم' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/8 text-sm font-medium text-[#F7F5F0]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#F28C28] shrink-0" />
              <span>{item[lang]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 14 — AFTER-SALES SERVICES (ALL 4 CATEGORIES + EXACT CONDITIONS)
============================================================================ */
export const Slide14AfterSales: React.FC<Props> = ({ lang }) => {
  const icons = [RefreshCw, FileEdit, Wallet, Headphones];

  return (
    <div className="w-full h-full bg-editorial-grid-light text-[#101827] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="h-px w-8 bg-[#F28C28]" />
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
            {lang === 'en' ? '14 — AFTER-SALES SERVICES' : '14 — خدمات ما بعد البيع (After Sales)'}
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#101827]">
          {lang === 'en' ? 'Care That Continues Beyond Booking' : 'دعم متكامل يستمر بعد إتمام الحجز'}
        </h2>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
          {AFTER_SALES_PILLARS.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={item.num}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#101827]/10 shadow-[0_10px_30px_rgba(16,24,39,0.05)] flex items-start gap-5"
              >
                <div className="shrink-0 flex flex-col items-center gap-2">
                  <span className="text-2xl font-display font-black text-[#F28C28]">{item.num}</span>
                  <div className="w-10 h-10 rounded-xl bg-[#101827] text-[#F7F5F0] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-[#101827]">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#4B5563] mt-2 leading-relaxed">
                    {item.desc[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 15 — PNR FEATURE (DEDICATED PREMIUM SPOTLIGHT)
============================================================================ */
export const Slide15PNRFeature: React.FC<Props> = ({ lang }) => {
  return (
    <div className="w-full h-full bg-editorial-grid-dark text-[#F7F5F0] flex items-center relative overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full bg-[#F28C28]/[0.07] blur-[140px]" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F28C28]/15 border border-[#F28C28]/35 text-[#F28C28] text-xs font-bold tracking-[0.2em] uppercase">
          <TrendingDown className="w-4 h-4" />
          <span>{lang === 'en' ? '15 — PNR FEATURE' : '15 — ميزة PNR'}</span>
        </div>

        <h2 className="mt-5 text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-[1.06] max-w-4xl">
          {lang === 'en' ? (
            <>
              WE DON’T JUST BOOK.{' '}
              <span className="text-[#F28C28]">WE HELP YOU SAVE.</span>
            </>
          ) : (
            <>
              نحن لا نحجز فقط.{' '}
              <span className="text-[#F28C28]">نحن نساعدك على التوفير.</span>
            </>
          )}
        </h2>

        <p className="mt-5 text-base sm:text-xl text-[#A5AAB3] max-w-3xl leading-relaxed">
          {lang === 'en'
            ? 'FLY WT monitors opportunities for lower prices for the same travel class and booking details. If an eligible lower fare becomes available, the team contacts the customer and offers a price reduction according to the service mechanism and conditions.'
            : 'تراقب FLY WT فرص توفر أسعار أقل لنفس درجة السفر وتفاصيل الحجز. وإذا توفر سعر أقل مؤهل، يتواصل الفريق مع العميل ويقدم له تخفيضاً في السعر وفقاً لآلية وشروط الخدمة.'}
        </p>

        <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              step: '01',
              title: { en: 'Continuous Fare Monitoring', ar: 'مراقبة مستمرة للأسعار' },
              desc: {
                en: 'Tracking price opportunities on the exact same travel class and booking details.',
                ar: 'متابعة فرص انخفاض السعر على نفس درجة السفر وتفاصيل الحجز بدقة.',
              },
            },
            {
              step: '02',
              title: { en: 'Eligible Lower Fare Detected', ar: 'رصد سعر أقل مؤهل' },
              desc: {
                en: 'Identifying qualifying price drops according to the official service mechanism.',
                ar: 'التحقق من توفر سعر أقل مؤهل وفق آلية وشروط الخدمة المعتمدة.',
              },
            },
            {
              step: '03',
              title: { en: 'Proactive Customer Offer', ar: 'تواصل وتخفيض مباشر' },
              desc: {
                en: 'The FLY WT team contacts the customer directly to offer the price reduction.',
                ar: 'يتواصل فريق FLY WT مع العميل مباشرة لتقديم تخفيض السعر.',
              },
            },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-2xl bg-[#171A20] border border-white/12 p-6 sm:p-7"
            >
              <span className="text-3xl font-display font-black text-[#F28C28]">{s.step}</span>
              <h3 className="text-lg font-display font-bold text-[#F7F5F0] mt-3">
                {s.title[lang]}
              </h3>
              <p className="text-sm text-[#A5AAB3] mt-2 leading-relaxed">{s.desc[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 16 — PROMO CODE (DEDICATED CONVERSION SLIDE)
============================================================================ */
export const Slide16PromoCode: React.FC<Props> = ({ lang }) => {
  return (
    <div className="w-full h-full bg-editorial-grid-light text-[#101827] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#F28C28]" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
              {lang === 'en' ? '16 — AUDIENCE PROMO CODE' : '16 — كود الخصم الخاص بالجمهور'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#101827] leading-[1.06]">
            {lang === 'en'
              ? 'Turning Campaign Attention Into Real Bookings.'
              : 'تحويل اهتمام الجمهور إلى حجوزات فعلية.'}
          </h2>

          <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
            {lang === 'en'
              ? 'A dedicated K3AB DAYR audience discount code gives viewers an immediate, trackable incentive to visit FLY WT and book their next trip.'
              : 'يمنح كود الخصم الخاص بجمهور كعب داير المشاهدين حافزاً فورياً وقابلاً للتتبع لزيارة موقع FLY WT وحجز رحلتهم القادمة.'}
          </p>

          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
            <Sparkles className="w-4 h-4" />
            <span>
              {lang === 'en'
                ? "YOUR JOURNEY DOESN'T END WITH A TICKET."
                : 'رحلتك لا تنتهي بإصدار التذكرة.'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-[#101827] text-[#F7F5F0] p-8 sm:p-10 border border-[#F28C28]/40 shadow-2xl text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F28C28]/15 text-[#F28C28] text-xs font-bold tracking-[0.2em] uppercase">
            <Tag className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'SPECIAL K3AB DAYR CODE' : 'كود كعب داير الخاص'}</span>
          </div>

          <div className="mt-7 p-6 rounded-2xl bg-white/[0.04] border-2 border-dashed border-[#F28C28]/65">
            <span className="block text-[11px] uppercase tracking-[0.22em] text-[#A5AAB3]">
              {lang === 'en' ? 'CONFIGURABLE UPON LAUNCH' : 'يُحدَّد ويُفعَّل عند الإطلاق'}
            </span>
            <span className="block text-2xl sm:text-3xl font-mono font-bold tracking-[0.16em] text-[#F7F5F0] mt-2">
              {lang === 'en' ? '[ CODE TO BE PROVIDED ]' : '[ يُضاف الكود الرسمي هنا ]'}
            </span>
          </div>

          <p className="mt-6 text-xs sm:text-sm text-[#A5AAB3] leading-relaxed">
            {lang === 'en'
              ? 'Featured across episodes and promotional clips to drive measurable website visits and promo code usage where tracking is available.'
              : 'يُعرض عبر الحلقات والمقاطع الترويجية لتحفيز زيارات الموقع وقياس استخدام الكود حيثما يتوفر التتبع.'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 17 — SERVICE INTEGRATION MATRIX (WITH FOLLOW-UP & REMINDER CLASSIFICATION)
============================================================================ */
export const Slide17ServiceMatrix: React.FC<Props> = ({ lang }) => {
  const [focusedEp, setFocusedEp] = useState<number | null>(null);

  return (
    <div className="w-full h-full bg-editorial-grid-dark text-[#F7F5F0] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                {lang === 'en' ? '17 — SERVICE INTEGRATION' : '17 — توزيع ودمج الخدمات'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
              {lang === 'en'
                ? 'ONE CAMPAIGN. THREE DISTINCT EXPERIENCES.'
                : 'حملة واحدة. ثلاث تجارب متكاملة.'}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFocusedEp(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                focusedEp === null
                  ? 'bg-[#F28C28] text-[#101827]'
                  : 'bg-white/5 text-[#A5AAB3] hover:text-white'
              }`}
            >
              {lang === 'en' ? 'All Episodes' : 'كل الحلقات'}
            </button>
            {SERVICE_MATRIX.map((m, idx) => (
              <button
                key={idx}
                onClick={() => setFocusedEp(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  focusedEp === idx
                    ? 'bg-[#F28C28] text-[#101827]'
                    : 'bg-white/5 text-[#A5AAB3] hover:text-white'
                }`}
              >
                {m.episode[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SERVICE_MATRIX.map((col, idx) => {
            const dimmed = focusedEp !== null && focusedEp !== idx;
            const highlighted = focusedEp === idx;
            return (
              <div
                key={idx}
                onMouseEnter={() => setFocusedEp(idx)}
                onMouseLeave={() => setFocusedEp(null)}
                className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between ${
                  highlighted
                    ? 'bg-[#171A20] border-[#F28C28] shadow-[0_0_35px_rgba(242,140,40,0.14)] -translate-y-1'
                    : dimmed
                    ? 'bg-[#171A20]/40 border-white/5 opacity-45'
                    : 'bg-[#171A20] border-white/12'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#F28C28]">
                      {col.episode[lang]}
                    </span>
                    <Layers className="w-4 h-4 text-[#A5AAB3]" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-[#F7F5F0] mt-1.5">
                    {col.name[lang]}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#E5C158] mt-0.5">
                    {col.focus[lang]}
                  </p>

                  <div className="mt-5 space-y-2">
                    {col.primary.map((srv, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/8 text-sm font-medium text-[#F7F5F0]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F28C28] shrink-0" />
                        <span>{srv[lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Follow-up / Reminder Classification */}
                <div className="mt-4 pt-3.5 border-t border-white/10">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#E5C158] font-semibold">
                    {col.secondary.label[lang]}
                  </span>
                  <p className="text-xs text-[#A5AAB3] mt-1">{col.secondary.items[lang]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 18 — OFFICIAL SPONSORSHIP & BRAND INTEGRATION
============================================================================ */
export const Slide18OfficialSponsorship: React.FC<Props> = ({ lang }) => {
  return (
    <div className="w-full h-full bg-editorial-grid-light text-[#101827] flex items-center">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                {lang === 'en' ? '18 — OFFICIAL SPONSORSHIP' : '18 — الرعاية الرسمية'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#101827]">
              {lang === 'en'
                ? 'OFFICIAL SPONSORSHIP & BRAND INTEGRATION.'
                : 'الرعاية الرسمية ودمج العلامة التجارية.'}
            </h2>
          </div>

          <div className="bg-white rounded-xl px-5 py-2.5 border border-[#101827]/12 shadow-sm flex items-center gap-3">
            <Award className="w-5 h-5 text-[#F28C28]" />
            <img src="/assets/logos/flywt.png" alt="FLY WT" className="h-7 w-auto object-contain" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {OFFICIAL_SPONSORSHIP_POINTS.map((pt, idx) => (
            <div
              key={pt.num}
              className={`rounded-2xl px-6 py-4 border flex items-center gap-4 ${
                idx === OFFICIAL_SPONSORSHIP_POINTS.length - 1
                  ? 'md:col-span-2 bg-[#101827] text-[#F7F5F0] border-[#F28C28]/40'
                  : 'bg-white border-[#101827]/10 shadow-sm text-[#101827]'
              }`}
            >
              <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg bg-[#F28C28]/15 text-[#F28C28] shrink-0">
                {pt.num}
              </span>
              <span className="text-sm sm:text-base font-display font-bold">{pt[lang]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
