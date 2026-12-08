import React from 'react';
import {
  Clock,
  CreditCard,
  Headphones,
  Building2,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Plane,
  ZoomIn,
} from 'lucide-react';
import {
  BOOKING_JOURNEY_STEPS,
  BRANCH_NETWORK,
  Language,
  PAYMENT_METHODS,
  QATAR_DESTINATIONS,
} from '../data/presentationData';
import { Reveal } from '../components/Reveal';

interface SectionProps {
  lang: Language;
  onOpenLightbox: (img: { src: string; title: string; subtitle?: string }) => void;
}

export const EpisodeOneAndTwoSections: React.FC<SectionProps> = ({ lang, onOpenLightbox }) => {
  return (
    <>
      {/* =====================================================================
          06 — EPISODE 01: THE SURPRISE (WITH REAL AIRPORT LUGGAGE PHOTO)
      ===================================================================== */}
      <section
        id="episodes"
        className="py-24 sm:py-32 bg-editorial-grid-light text-[#101827] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#101827] text-[#F28C28] text-xs font-bold tracking-[0.18em] uppercase">
                {lang === 'en' ? '06 — EPISODE 01' : '06 — الحلقة 01'}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
                {lang === 'en' ? 'BOOKING & PRE-DEPARTURE' : 'الحجز وما قبل السفر'}
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-[#101827]">
              {lang === 'en' ? 'THE SURPRISE' : 'المفاجأة'}
            </h2>

            <p
              dir="rtl"
              className="text-xl sm:text-2xl font-bold text-[#F28C28]"
              style={{ fontFamily: "'Alexandria', sans-serif" }}
            >
              احجز براحتك… واستعد للمفاجأة.
            </p>

            <div className="border-s-4 border-[#F28C28] ps-5 py-1">
              <p className="text-base sm:text-lg text-[#171A20]/85 leading-relaxed">
                {lang === 'en'
                  ? 'The Zozat discover that Elhagan has traveled to Qatar without them. They decide to take matters into their own hands — searching flights, booking through FLY WT, using Pay Later, and heading straight to the airport to surprise him.'
                  : 'يكتشف الزوزات أن الهجان سافر إلى قطر بدونهما. فيقرران تولي زمام المبادرة — البحث عن الرحلات، الحجز عبر FLY WT، الاستفادة من ميزة Pay Later، والتوجه إلى المطار لتنفيذ المفاجأة.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                { en: 'Online Flight Search & Booking', ar: 'البحث والحجز الأونلاين' },
                { en: 'Pay Later & Booking Reference', ar: 'ميزة Pay Later ورقم الحجز' },
                { en: '7 Flexible Payment Options', ar: '7 وسائل دفع مرنة' },
                { en: '24/7 Live Chat & Transparent Fare', ar: 'دعم Live Chat 24/7 وسعر نهائي واضح' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#101827]/10 text-sm font-semibold text-[#101827]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#F28C28] shrink-0" />
                  <span>{item[lang]}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-5">
            <div
              onClick={() =>
                onOpenLightbox({
                  src: '/assets/creators/zozat-5.jpg',
                  title: lang === 'en' ? 'The Zozat at the Airport — Travel Archive' : 'الزوزات في المطار — من أرشيف الرحلات',
                })
              }
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#101827]/10 cursor-pointer group"
            >
              <img
                src="/assets/creators/zozat-5.jpg"
                alt="The Zozat at the airport with luggage"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/80 via-transparent to-transparent flex items-end p-5">
                <span className="text-xs text-[#F7F5F0]/90 font-medium">
                  {lang === 'en'
                    ? 'The Zozat ready for departure — authentic travel archive moment.'
                    : 'الزوزات على أهبة الاستعداد للسفر — لقطة حقيقية من أرشيف رحلاتهم.'}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          07 — THE FLY WT BOOKING JOURNEY (8 SEQUENTIAL STEPS)
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-dark text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px w-8 bg-[#F28C28]" />
                <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                  {lang === 'en' ? '07 — THE FLY WT BOOKING JOURNEY' : '07 — رحلة الحجز عبر FLY WT'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
                {lang === 'en' ? 'From Search to Ticket Issuance' : 'من البحث عن الرحلة حتى إصدار التذكرة'}
              </h2>
            </div>
            <div className="bg-white rounded-xl px-4 py-2">
              <img src="/assets/logos/flywt.png" alt="FLY WT" className="h-7 w-auto object-contain" />
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BOOKING_JOURNEY_STEPS.map((st, idx) => (
              <Reveal key={st.step} delay={idx * 0.04}>
                <div className="h-full rounded-2xl bg-[#171A20] border border-white/10 p-6 hover:border-[#F28C28]/50 transition-colors flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#F28C28] bg-[#F28C28]/10 px-2.5 py-1 rounded-md">
                      {st.step}
                    </span>
                    <h3 className="text-lg font-display font-bold text-[#F7F5F0] mt-4">
                      {st.title[lang]}
                    </h3>
                    <p className="text-sm text-[#A5AAB3] mt-2 leading-relaxed">{st.desc[lang]}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Accurate Pay Later & Ticket Issuance Callout */}
          <Reveal delay={0.15} className="mt-8 rounded-2xl bg-[#0B111E] border border-[#C6A46A]/40 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-[#C6A46A]/15 text-[#C6A46A] flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-display font-bold text-[#C6A46A]">
                {lang === 'en' ? 'Pay Later — Exact Operational Clarity' : 'ميزة Pay Later — دقة ووضوح في الخطوات'}
              </h3>
              <p className="text-sm sm:text-base text-[#F7F5F0]/85 mt-1.5 leading-relaxed">
                {lang === 'en'
                  ? 'Booking details are completed and a booking reference is created without immediate payment. The customer must return within the specified time limit and complete payment before ticket issuance occurs.'
                  : 'يتم استكمال بيانات الحجز وإنشاء رقم حجز مرجعي دون دفع فوري، ويجب على العميل العودة خلال المهلة الزمنية المحددة وإتمام الدفع قبل إصدار التذكرة الفعلية.'}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          08 — PAY LATER & PAYMENT OPTIONS + LIVE CHAT 24/7
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-light text-[#101827]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                {lang === 'en' ? '08 — PAYMENT OPTIONS & SUPPORT' : '08 — وسائل الدفع ودعم العملاء'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
              {lang === 'en' ? 'Flexible Payments. Zero Hidden Fees.' : 'طرق دفع مرنة. دون رسوم إضافية.'}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <Reveal className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-[#101827]/10 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#F28C28]/15 text-[#F28C28] flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-display font-bold text-[#101827]">
                  {lang === 'en' ? '7 Available Payment Methods' : '7 وسائل دفع متاحة'}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_METHODS.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#F7F5F0] border border-[#101827]/8 text-sm font-semibold text-[#101827] ${
                      idx === PAYMENT_METHODS.length - 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F28C28] shrink-0" />
                    <span>{m[lang]}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5 rounded-3xl bg-[#101827] text-[#F7F5F0] p-8 border border-[#F28C28]/35 shadow-xl flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F28C28]/15 text-[#F28C28] text-xs font-bold tracking-[0.18em] uppercase">
                  <Headphones className="w-4 h-4" />
                  <span>LIVE CHAT 24/7</span>
                </div>
                <h3 className="text-2xl font-display font-bold mt-5">
                  {lang === 'en' ? 'Always-On Support & Final Price Guarantee' : 'دعم متواصل وسعر نهائي واضح'}
                </h3>
                <ul className="mt-5 space-y-4 text-sm sm:text-base text-[#F7F5F0]/90">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] mt-2 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? 'Live Chat support available 24/7 for real-time booking assistance and follow-up.'
                        : 'دعم Live Chat متاح على مدار 24/7 للمساعدة الفورية ومتابعة الحجز.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] mt-2 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? 'Final displayed website price without extra fees.'
                        : 'السعر المعروض على الموقع هو السعر النهائي دون أي رسوم إضافية.'}
                    </span>
                  </li>
                </ul>
              </div>
              <p className="mt-8 pt-4 border-t border-white/10 text-xs uppercase tracking-[0.2em] text-[#C6A46A] font-semibold">
                {lang === 'en' ? 'Built for Traveler Confidence' : 'تجربة مصممة لثقة المسافر'}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          09 — THE AIRPORT SURPRISE (WITH ARCHIVE BOARDING-PASS PHOTO)
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-[#0B111E] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <div
              onClick={() =>
                onOpenLightbox({
                  src: '/assets/creators/group-1.jpg',
                  title: lang === 'en' ? 'K3AB DAYR Airport Archive Moment' : 'لقطة أرشيفية للثلاثي في المطار',
                })
              }
              className="relative rounded-3xl overflow-hidden border border-white/12 shadow-2xl cursor-pointer group"
            >
              <img
                src="/assets/creators/group-1.jpg"
                alt="Mohamed Elhagan and The Zozat inside an airport terminal"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E]/90 via-transparent to-transparent flex items-end p-5">
                <span className="text-[11px] text-[#C6A46A] font-medium">
                  {lang === 'en'
                    ? 'Archive travel moment — illustrating K3AB DAYR’s real airport chemistry.'
                    : 'لقطة أرشيفية من رحلات سابقة تعكس أجواء كعب داير الحقيقية في المطار.'}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
              <Plane className="w-4 h-4" />
              <span>{lang === 'en' ? '09 — THE AIRPORT SURPRISE' : '09 — مفاجأة المطار'}</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight leading-[1.06]">
              {lang === 'en' ? 'Unscripted Shock. Pure Authenticity.' : 'مفاجأة حقيقية. رد فعل عفوي بالكامل.'}
            </h2>

            <p className="text-base sm:text-lg text-[#A5AAB3] leading-relaxed">
              {lang === 'en'
                ? 'Mohamed Elhagan arrives at the airport expecting a quiet solo work flight. Suddenly, Mazen and Moaz step into frame — tickets booked through FLY WT, bags packed, and cameras rolling. Zero forced reactions, zero scripted drama.'
                : 'يصل محمد الهجان إلى المطار متوقعاً رحلة عمل هادئة بمفرده. وفجأة يظهر مازن ومعاذ أمامه بتذاكر محجوزة عبر FLY WT وحقائب جاهزة — دون أي تمثيل أو ردود أفعال مصطنعة.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                { step: '01', en: 'Solo Work Departure', ar: 'رحلة عمل فردية' },
                { step: '02', en: 'The Zozat Reveal', ar: 'ظهور الزوزات المفاجئ' },
                { step: '03', en: 'Authentic Reaction', ar: 'رد فعل عفوي حقيقي' },
              ].map((b) => (
                <div key={b.step} className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                  <span className="font-mono text-xs text-[#F28C28] font-bold">{b.step}</span>
                  <p className="text-sm font-display font-bold mt-2">{b[lang]}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          10 — EPISODE 02: DISCOVER QATAR (WITH REAL IN-FLIGHT PHOTO)
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-light text-[#101827]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#101827] text-[#F28C28] text-xs font-bold tracking-[0.18em] uppercase">
                {lang === 'en' ? '10 — EPISODE 02' : '10 — الحلقة 02'}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
                {lang === 'en' ? 'TRAVELING TOGETHER' : 'المغامرة في قطر'}
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-[#101827]">
              {lang === 'en' ? 'DISCOVER QATAR' : 'اكتشف قطر'}
            </h2>

            <p
              dir="rtl"
              className="text-xl sm:text-2xl font-bold text-[#F28C28]"
              style={{ fontFamily: "'Alexandria', sans-serif" }}
            >
              أنت مسافر ومش لوحدك.
            </p>

            <div className="border-s-4 border-[#F28C28] ps-5 py-1">
              <p className="text-base sm:text-lg text-[#171A20]/85 leading-relaxed">
                {lang === 'en'
                  ? 'Together on the ground in Qatar, the three creators combine Elhagan’s work moments with travel discoveries, spontaneous humor, and authentic interactions — reinforcing FLY WT’s real-world presence both online and offline.'
                  : 'معاً في قطر، يجمع الثلاثي بين لحظات عمل الهجان واستكشاف المعالم والكوميديا العفوية والتفاعلات الحقيقية — لإبراز تواجد FLY WT الفعلي أونلاين وأوفلاين.'}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-5">
            <div
              onClick={() =>
                onOpenLightbox({
                  src: '/assets/creators/group-3.jpg',
                  title: lang === 'en' ? 'All Three Creators On Board — Travel Archive' : 'الثلاثي على متن الطائرة — أرشيف الرحلات',
                })
              }
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#101827]/10 cursor-pointer group"
            >
              <img
                src="/assets/creators/group-3.jpg"
                alt="Mohamed Elhagan and The Zozat smiling on board an airplane"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          11 — FLY WT ONLINE & OFFLINE NETWORK
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-dark text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px w-8 bg-[#F28C28]" />
                <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F28C28]">
                  {lang === 'en' ? '11 — ONLINE & OFFLINE NETWORK' : '11 — شبكة التواجد أونلاين وأوفلاين'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
                {lang === 'en' ? 'Online When You Need Us.' : 'أونلاين وقتما تحتاجنا.'}
                <span className="block text-[#F28C28] mt-1">
                  {lang === 'en' ? 'Real Branches Across the Region.' : 'وفروع حقيقية في المنطقة.'}
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#A5AAB3] max-w-md">
              {lang === 'en'
                ? 'Travelers can book online, connect via 24/7 Live Chat, or walk into a physical FLY WT branch.'
                : 'يمكن للمسافر الحجز أونلاين، أو التواصل عبر Live Chat 24/7، أو زيارة أي فرع فعلي لـ FLY WT.'}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {BRANCH_NETWORK.map((b, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div
                  className={`rounded-2xl p-7 border h-full ${
                    b.soon
                      ? 'bg-white/[0.02] border-dashed border-[#C6A46A]/45'
                      : 'bg-[#171A20] border-white/12'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <MapPin className={`w-5 h-5 ${b.soon ? 'text-[#C6A46A]' : 'text-[#F28C28]'}`} />
                    <span
                      className={`text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full font-semibold ${
                        b.soon ? 'bg-[#C6A46A]/15 text-[#C6A46A]' : 'bg-[#F28C28]/15 text-[#F28C28]'
                      }`}
                    >
                      {b.status[lang]}
                    </span>
                  </div>
                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-5xl font-display font-black text-[#F7F5F0]">{b.count}</span>
                    <span className="text-xs uppercase tracking-[0.14em] text-[#A5AAB3]">
                      {lang === 'en' ? (b.count === 1 ? 'Branch' : 'Branches') : 'فرع'}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-[#F7F5F0] mt-2">
                    {b.country[lang]}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Headphones, en: 'Live Chat 24/7', ar: 'محادثة فورية 24/7 (Live Chat)' },
              { icon: Building2, en: 'Online & Offline Services', ar: 'خدمات متكاملة أونلاين وأوفلاين' },
              { icon: ShieldCheck, en: 'Trusted Customer Support', ar: 'دعم عملاء موثوق ومباشر' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-white/[0.04] border border-white/10"
              >
                <item.icon className="w-4 h-4 text-[#F28C28] shrink-0" />
                <span className="text-sm font-semibold text-[#F7F5F0]">{item[lang]}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          12 — QATAR DESTINATIONS & EXPERIENCES (ASYMMETRIC EDITORIAL GRID)
      ===================================================================== */}
      <section className="py-24 sm:py-32 bg-editorial-grid-light text-[#101827]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <Reveal className="max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-8 bg-[#F28C28]" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F28C28]">
                {lang === 'en' ? '12 — QATAR DESTINATIONS' : '12 — وجهات ومعالم قطر'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#101827]">
              {lang === 'en' ? 'Cinematic Qatar Experiences' : 'تجارب ومعالم قطر السينمائية'}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] mt-3">
              {lang === 'en'
                ? 'Featured campaign locations planned for the Qatar filming itinerary — blending heritage, architecture, and desert adventure.'
                : 'المواقع والوجهات المخطط تصويرها ضمن رحلة قطر — مزيج بين التراث والعمارة الحديثة ومغامرة الصحراء.'}
            </p>
          </Reveal>

          {/* Asymmetric 5-Photo Editorial Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5">
            {QATAR_DESTINATIONS.map((dest, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7 aspect-[16/10]'
                  : idx === 1
                  ? 'md:col-span-5 aspect-[16/10]'
                  : 'md:col-span-4 aspect-[4/3]';
              return (
                <Reveal key={dest.id} delay={idx * 0.06} className={spanClass}>
                  <div
                    onClick={() =>
                      onOpenLightbox({
                        src: dest.image,
                        title: dest.name[lang],
                        subtitle: dest.desc[lang],
                      })
                    }
                    className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg group cursor-pointer bg-[#101827]"
                  >
                    <img
                      src={dest.image}
                      alt={dest.name[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E]/90 via-[#0B111E]/25 to-transparent" />
                    <div className="absolute top-3.5 end-3.5 p-2 rounded-full bg-black/45 text-white backdrop-blur-md opacity-80 group-hover:opacity-100">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-[#F7F5F0]">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#F28C28] font-semibold">
                        {dest.subtitle[lang]}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-display font-extrabold mt-0.5">
                        {dest.name[lang]}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#F7F5F0]/80 mt-1 line-clamp-2">
                        {dest.desc[lang]}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
