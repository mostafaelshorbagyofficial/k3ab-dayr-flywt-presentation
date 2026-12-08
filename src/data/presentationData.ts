export type Language = 'en' | 'ar';

export type NavSectionId =
  | 'overview'
  | 'big-idea'
  | 'episodes'
  | 'integration'
  | 'audience'
  | 'deliverables'
  | 'investment';

export interface SlideMeta {
  id: string;
  index: number;
  theme: 'dark' | 'light';
  section: NavSectionId | 'intro' | 'closing';
  title: { en: string; ar: string };
}

export const SLIDES: SlideMeta[] = [
  { id: 'opening', index: 0, theme: 'dark', section: 'intro', title: { en: 'Opening — ProMedia Presents', ar: 'البداية — بروميديا تقدم' } },
  { id: 'cover', index: 1, theme: 'dark', section: 'overview', title: { en: 'Campaign Cover', ar: 'غلاف الحملة' } },
  { id: 'overview', index: 2, theme: 'light', section: 'overview', title: { en: 'Partnership Overview', ar: 'نظرة عامة على الشراكة' } },
  { id: 'big-idea', index: 3, theme: 'dark', section: 'big-idea', title: { en: 'The Big Idea', ar: 'الفكرة الرئيسية' } },
  { id: 'campaign-message', index: 4, theme: 'dark', section: 'big-idea', title: { en: 'The Campaign Message', ar: 'رسالة الحملة' } },
  { id: 'ep1-surprise', index: 5, theme: 'light', section: 'episodes', title: { en: 'Episode 01 — The Surprise', ar: 'الحلقة 01 — المفاجأة' } },
  { id: 'booking-journey', index: 6, theme: 'dark', section: 'episodes', title: { en: 'The Booking Journey', ar: 'رحلة الحجز' } },
  { id: 'payment-support', index: 7, theme: 'light', section: 'episodes', title: { en: 'Payment & Customer Support', ar: 'الدفع ودعم العملاء' } },
  { id: 'airport-surprise', index: 8, theme: 'dark', section: 'episodes', title: { en: 'The Airport Surprise', ar: 'مفاجأة المطار' } },
  { id: 'ep2-discover', index: 9, theme: 'light', section: 'episodes', title: { en: 'Episode 02 — Discover Qatar', ar: 'الحلقة 02 — اكتشف قطر' } },
  { id: 'online-offline', index: 10, theme: 'dark', section: 'episodes', title: { en: 'Online or Offline', ar: 'أونلاين أو أوفلاين' } },
  { id: 'qatar-gallery', index: 11, theme: 'light', section: 'episodes', title: { en: 'Discover Qatar Gallery', ar: 'جولة بصرية في قطر' } },
  { id: 'ep3-wayback', index: 12, theme: 'dark', section: 'episodes', title: { en: 'Episode 03 — The Way Back', ar: 'الحلقة 03 — طريق العودة' } },
  { id: 'after-sales', index: 13, theme: 'light', section: 'episodes', title: { en: 'After-Sales Services', ar: 'خدمات ما بعد البيع' } },
  { id: 'pnr-feature', index: 14, theme: 'dark', section: 'episodes', title: { en: 'PNR Feature', ar: 'ميزة PNR لمتابعة الأسعار' } },
  { id: 'promo-code', index: 15, theme: 'light', section: 'episodes', title: { en: 'Special Promo Code', ar: 'كود الخصم الخاص' } },
  { id: 'service-matrix', index: 16, theme: 'dark', section: 'integration', title: { en: 'Service Integration Matrix', ar: 'توزيع الخدمات عبر الحلقات' } },
  { id: 'official-sponsorship', index: 17, theme: 'light', section: 'integration', title: { en: 'Official Sponsorship', ar: 'الرعاية الرسمية ودمج العلامة' } },
  { id: 'creative-direction', index: 18, theme: 'dark', section: 'integration', title: { en: 'Creative Direction', ar: 'التوجه الإبداعي' } },
  { id: 'audience-reach', index: 19, theme: 'dark', section: 'audience', title: { en: 'Distribution & Audience Reach', ar: 'التوزيع والوصول الجماهيري' } },
  { id: 'deliverables', index: 20, theme: 'light', section: 'deliverables', title: { en: 'Campaign Deliverables', ar: 'مخرجات الحملة' } },
  { id: 'objectives-kpi', index: 21, theme: 'dark', section: 'deliverables', title: { en: 'Objectives & Performance', ar: 'الأهداف وقياس الأداء' } },
  { id: 'exclusivity-investment', index: 22, theme: 'dark', section: 'investment', title: { en: 'Exclusivity & Investment', ar: 'الحصرية والاستثمار' } },
  { id: 'closing', index: 23, theme: 'dark', section: 'closing', title: { en: 'Final Partnership Closing', ar: 'الختام والشراكة' } },
];

export const NAV_SECTIONS: { id: NavSectionId; slideIndex: number; label: { en: string; ar: string } }[] = [
  { id: 'overview', slideIndex: 1, label: { en: 'Overview', ar: 'نظرة عامة' } },
  { id: 'big-idea', slideIndex: 3, label: { en: 'The Big Idea', ar: 'الفكرة' } },
  { id: 'episodes', slideIndex: 5, label: { en: 'Episodes', ar: 'الحلقات' } },
  { id: 'integration', slideIndex: 16, label: { en: 'Brand Integration', ar: 'دمج العلامة' } },
  { id: 'audience', slideIndex: 19, label: { en: 'Audience & Reach', ar: 'الجمهور والوصول' } },
  { id: 'deliverables', slideIndex: 20, label: { en: 'Deliverables', ar: 'المخرجات' } },
  { id: 'investment', slideIndex: 22, label: { en: 'Investment', ar: 'الاستثمار' } },
];

export const BOOKING_JOURNEY_STEPS = [
  {
    step: '01',
    title: { en: 'Flight Search', ar: 'البحث عن الرحلة' },
    desc: {
      en: 'Search flights to Doha matching Mohamed Elhagan’s work travel window.',
      ar: 'البحث عن رحلات إلى الدوحة في نفس توقيت رحلة عمل محمد الهجان.',
    },
  },
  {
    step: '02',
    title: { en: 'Flight Comparison', ar: 'مقارنة الرحلات' },
    desc: {
      en: 'Compare available airlines, timings, and transparent final website fares.',
      ar: 'مقارنة شركات الطيران والمواعيد والأسعار النهائية الواضحة على الموقع.',
    },
  },
  {
    step: '03',
    title: { en: 'Passenger Information', ar: 'بيانات المسافرين' },
    desc: {
      en: 'Enter passenger details smoothly without friction.',
      ar: 'إدخال بيانات المسافرين بسهولة وسلاسة تامة.',
    },
  },
  {
    step: '04',
    title: { en: 'Pay Later', ar: 'ادفع لاحقاً (Pay Later)' },
    desc: {
      en: 'Choose Pay Later to complete booking details without immediate payment.',
      ar: 'اختيار ميزة Pay Later لاستكمال تفاصيل الحجز دون الحاجة للدفع الفوري.',
    },
  },
  {
    step: '05',
    title: { en: 'Booking Reference', ar: 'رقم الحجز المرجعي' },
    desc: {
      en: 'Receive an official booking reference while returning to pay within the specified time limit.',
      ar: 'الحصول على رقم حجز مرجعي مع إمكانية العودة لإتمام الدفع خلال المهلة الزمنية المحددة.',
    },
  },
  {
    step: '06',
    title: { en: 'Team Follow-up', ar: 'متابعة الفريق' },
    desc: {
      en: 'FLY WT’s customer support team follows up on the reservation and answers questions.',
      ar: 'يتابع فريق خدمة العملاء في FLY WT تفاصيل الحجز ويجيب عن جميع الاستفسارات.',
    },
  },
  {
    step: '07',
    title: { en: 'Payment', ar: 'إتمام الدفع' },
    desc: {
      en: 'Complete payment through any of 7 flexible online or offline channels.',
      ar: 'إتمام السداد عبر أي وسيلة من وسائل الدفع السبع المرنة أونلاين أو أوفلاين.',
    },
  },
  {
    step: '08',
    title: { en: 'Ticket Issuance', ar: 'إصدار التذكرة' },
    desc: {
      en: 'Official ticket issuance occurs after payment is completed — ready for takeoff.',
      ar: 'يتم إصدار التذكرة رسمياً بعد إتمام الدفع — والانطلاق نحو المفاجأة.',
    },
  },
];

export const PAYMENT_METHODS = [
  { en: 'InstaPay', ar: 'إنستاباي (InstaPay)' },
  { en: 'Vodafone Cash', ar: 'فودافون كاش (Vodafone Cash)' },
  { en: 'Fawry', ar: 'فوري (Fawry)' },
  { en: 'Bank Transfer', ar: 'التحويل البنكي' },
  { en: 'Debit & Credit Cards', ar: 'بطاقات الخصم والائتمان' },
  { en: 'Cash at FLY WT Branches', ar: 'الدفع النقدي في فروع FLY WT' },
  { en: 'Cash collection through Fawry Plus branches', ar: 'التحصيل النقدي عبر فروع فوري بلس' },
];

export const BRANCH_NETWORK = [
  { country: { en: 'Egypt', ar: 'مصر' }, count: 11, status: { en: 'Active Branches', ar: 'فرعاً عاملاً' }, soon: false },
  { country: { en: 'UAE', ar: 'الإمارات' }, count: 3, status: { en: 'Active Branches', ar: 'فروع عاملة' }, soon: false },
  { country: { en: 'Saudi Arabia', ar: 'السعودية' }, count: 2, status: { en: 'Active Branches', ar: 'فرعان عاملان' }, soon: false },
  { country: { en: 'Turkey', ar: 'تركيا' }, count: 1, status: { en: 'Coming Soon', ar: 'قريباً' }, soon: true },
];

export const QATAR_DESTINATIONS = [
  {
    id: 'souq-waqif',
    name: { en: 'Souq Waqif', ar: 'سوق واقف' },
    subtitle: { en: 'Heritage & Lantern-Lit Alleyways', ar: 'التراث والأجواء التقليدية' },
    image: '/assets/qatar/souq-waqif.jpg',
    desc: {
      en: 'Authentic Qatari culture, traditional sandstone alleys, and spontaneous street moments.',
      ar: 'الثقافة القطرية الأصيلة، الأزقة التراثية المضاءة بالفوانيس، ولحظات عفوية وسط السوق.',
    },
  },
  {
    id: 'katara',
    name: { en: 'Katara', ar: 'كتارا' },
    subtitle: { en: 'Cultural Village & Amphitheater', ar: 'الحي الثقافي والمسرح المفتوح' },
    image: '/assets/qatar/katara.jpg',
    desc: {
      en: 'Iconic architectural arches and cultural landmarks crafted for documentary cinematography.',
      ar: 'معالم ثقافية وأقواس معمارية أيقونية تصنع خلفية سينمائية مبهرة.',
    },
  },
  {
    id: 'the-pearl',
    name: { en: 'The Pearl', ar: 'اللؤلؤة قطر' },
    subtitle: { en: 'Waterfront Luxury & Marina', ar: 'الواجهة البحرية والمارينا' },
    image: '/assets/qatar/the-pearl.jpg',
    desc: {
      en: 'Mediterranean-inspired waterfront promenades and golden marina reflections at twilight.',
      ar: 'ممشى بحري فاخر وإطلالات مسائية ساحرة على المارينا تعكس أناقة الدوحة.',
    },
  },
  {
    id: 'lusail',
    name: { en: 'Lusail', ar: 'لوسيل' },
    subtitle: { en: 'Future-Forward Architecture', ar: 'العمارة المستقبلية الحديثة' },
    image: '/assets/qatar/lusail.jpg',
    desc: {
      en: 'Bold contemporary skyline icons capturing the vibrant modern energy of Qatar.',
      ar: 'أبراج معمارية استثنائية ومساحات حديثة تبرز الوجه المعاصر لقطر.',
    },
  },
  {
    id: 'desert-safari',
    name: { en: 'Desert Safari', ar: 'سفاري الصحراء' },
    subtitle: { en: 'Golden Dunes & Adventure', ar: 'الكثبان الذهبية والمغامرة' },
    image: '/assets/qatar/desert-safari.jpg',
    desc: {
      en: 'Sweeping golden dunes meeting the sea in an exhilarating sunset desert adventure.',
      ar: 'كثبان رملية ذهبية تلتقي بالبحر في مغامرة صحراوية حقيقية وقت الغروب.',
    },
  },
];

export const AFTER_SALES_PILLARS = [
  {
    num: '01',
    title: { en: 'Flight Changes', ar: 'تعديل الرحلات' },
    desc: {
      en: 'Assistance with changing travel dates — subject to ticket conditions, airline policies, and applicable charges.',
      ar: 'المساعدة في تعديل مواعيد السفر — وفقاً لشروط التذكرة، سياسات شركة الطيران، والرسوم المطبقة.',
    },
  },
  {
    num: '02',
    title: { en: 'Booking Data Corrections', ar: 'تعديل بيانات الحجز' },
    desc: {
      en: 'Certain booking data corrections may be available free of charge within the first 24 hours, subject to the specified conditions and deadline before midnight.',
      ar: 'قد تتوفر بعض تعديلات بيانات الحجز مجاناً خلال أول 24 ساعة، وفقاً للشروط المحددة وبشرط الطلب قبل منتصف الليل.',
    },
  },
  {
    num: '03',
    title: { en: 'Refund Team', ar: 'فريق الاسترداد (Refund)' },
    desc: {
      en: 'A specialized team handles refund requests and follows up until confirmation; refunds are processed through the original payment method according to approved procedures.',
      ar: 'فريق متخصص يتولى طلبات الاسترداد ويتابعها حتى التأكيد؛ ويتم الاسترداد عبر نفس وسيلة الدفع الأصلية وفق الإجراءات المعتمدة.',
    },
  },
  {
    num: '04',
    title: { en: 'After-Sales Support', ar: 'دعم ما بعد البيع (After Sales)' },
    desc: {
      en: 'Dedicated customer support available 24/7 after booking for continuous peace of mind.',
      ar: 'دعم عملاء متخصص متاح على مدار الساعة 24/7 بعد الحجز لراحة بال مستمرة.',
    },
  },
];

export const SERVICE_MATRIX = [
  {
    episode: { en: 'Episode 01', ar: 'الحلقة 01' },
    name: { en: 'The Surprise', ar: 'المفاجأة' },
    focus: { en: 'Booking & Pre-Departure', ar: 'الحجز وما قبل السفر' },
    primary: [
      { en: 'Online Booking', ar: 'الحجز الأونلاين' },
      { en: 'Pay Later', ar: 'ادفع لاحقاً (Pay Later)' },
      { en: 'Payment Methods', ar: 'طرق الدفع المتعددة' },
      { en: 'Booking Follow-up', ar: 'متابعة الحجز' },
      { en: 'Live Chat', ar: 'المحادثة الفورية (Live Chat)' },
    ],
    secondary: {
      label: { en: 'Follow-up / Reminder', ar: 'متابعة / تذكير' },
      items: { en: 'Transparent final website price', ar: 'السعر النهائي الواضح على الموقع' },
    },
  },
  {
    episode: { en: 'Episode 02', ar: 'الحلقة 02' },
    name: { en: 'Discover Qatar', ar: 'اكتشف قطر' },
    focus: { en: 'Trust & Physical Presence', ar: 'الثقة والتواجد الفعلي' },
    primary: [
      { en: 'Live Chat 24/7', ar: 'محادثة فورية 24/7 (Live Chat)' },
      { en: 'Branch Network', ar: 'شبكة الفروع الإقليمية' },
      { en: 'Online or Offline', ar: 'تجربة أونلاين أو أوفلاين' },
      { en: 'Customer Support', ar: 'دعم العملاء المباشر' },
    ],
    secondary: {
      label: { en: 'Follow-up / Reminder', ar: 'متابعة / تذكير' },
      items: { en: 'Seamless booking & support continuity', ar: 'استمرارية المتابعة والدعم أثناء السفر' },
    },
  },
  {
    episode: { en: 'Episode 03', ar: 'الحلقة 03' },
    name: { en: 'The Way Back', ar: 'طريق العودة' },
    focus: { en: 'After-Sales & Savings', ar: 'ما بعد البيع والتوفير' },
    primary: [
      { en: 'Booking Corrections', ar: 'تعديل بيانات الحجز' },
      { en: 'Refunds', ar: 'الاسترداد (Refund)' },
      { en: 'After-Sales', ar: 'خدمات ما بعد البيع (After Sales)' },
      { en: 'PNR', ar: 'ميزة PNR لمتابعة الأسعار' },
      { en: 'Promo Code', ar: 'كود الخصم الخاص بالجمهور' },
    ],
    secondary: {
      label: { en: 'Follow-up / Reminder', ar: 'متابعة / تذكير' },
      items: { en: '24/7 support & conversion call-to-action', ar: 'الدعم 24/7 والدعوة للحجز عبر الكود' },
    },
  },
];

export const OFFICIAL_SPONSORSHIP_POINTS = [
  { num: '01', en: 'Official sponsorship in all three episodes', ar: 'رعاية رسمية كاملة في جميع الحلقات الثلاث' },
  { num: '02', en: 'FLY WT logo in episode openings and endings', ar: 'ظهور شعار FLY WT في شارات البداية والنهاية' },
  { num: '03', en: 'Clear brand mentions throughout the journey', ar: 'ذكر واضح وطبيعي للعلامة التجارية طوال الرحلة' },
  { num: '04', en: 'Creative integration of FLY WT services', ar: 'دمج إبداعي لخدمات FLY WT داخل السياق الدرامي' },
  { num: '05', en: 'Website visibility across campaign touchpoints', ar: 'إبراز الموقع الإلكتروني خلال محطات الحملة' },
  { num: '06', en: 'Promotional campaign materials & video clips', ar: 'مواد ترويجية ومقاطع فيديو داعمة للحملة' },
  { num: '07', en: 'Special audience discount code', ar: 'كود خصم خاص لجمهور كعب داير' },
];

export const CREATIVE_PILLARS = [
  { en: 'Natural conversations', ar: 'حوارات طبيعية عفوية' },
  { en: 'Genuine reactions', ar: 'ردود أفعال حقيقية وصادقة' },
  { en: 'Real booking experience', ar: 'تجربة حجز واقعية بالكامل' },
  { en: 'Authentic service integration', ar: 'دمج أصيل للخدمات داخل القصة' },
  { en: 'Cinematic Qatar footage', ar: 'تصوير سينمائي لمعالم قطر' },
  { en: 'Spontaneous humor', ar: 'كوميديا عفوية غير مفتعلة' },
  { en: 'Natural brand presence', ar: 'حضور طبيعي للعلامة التجارية' },
  { en: 'No fabricated problems or experiences', ar: 'دون أي مشكلات أو تجارب مفتعلة' },
];

export const DELIVERABLES = [
  { num: '01', en: 'Three main Qatar episodes.', ar: 'إنتاج ثلاث حلقات رئيسية في قطر.' },
  { num: '02', en: 'Collaboration between The Zozat and Mohamed Elhagan.', ar: 'تعاون مشترك بين الزوزات ومحمد الهجان.' },
  { num: '03', en: 'Official FLY WT sponsorship.', ar: 'رعاية رسمية من FLY WT.' },
  { num: '04', en: 'Brand mentions in all episodes.', ar: 'ذكر العلامة التجارية في جميع الحلقات.' },
  { num: '05', en: 'Logo placement in opening and ending sequences.', ar: 'ظهور الشعار في شارات البداية والنهاية.' },
  { num: '06', en: 'Creative integration of FLY WT services.', ar: 'دمج إبداعي لخدمات FLY WT داخل المحتوى.' },
  { num: '07', en: 'Publishing on Facebook, Instagram and TikTok.', ar: 'النشر عبر فيسبوك وإنستغرام وتيك توك.' },
  { num: '08', en: 'Promotional video clips.', ar: 'مقاطع فيديو ترويجية للحملة.' },
  { num: '09', en: 'Brand and service exposure.', ar: 'إبراز العلامة التجارية والخدمات بشكل متكامل.' },
  { num: '10', en: 'Special K3AB DAYR promo code.', ar: 'كود خصم خاص لجمهور كعب داير.' },
  { num: '11', en: 'Post-campaign performance report.', ar: 'تقرير أداء شامل بعد انتهاء الحملة.' },
];

export const MARKETING_OBJECTIVES = [
  {
    step: '01',
    title: { en: 'AWARENESS', ar: 'الوعي بالعلامة' },
    desc: { en: 'Increase brand visibility.', ar: 'تعزيز انتشار وظهور العلامة التجارية.' },
  },
  {
    step: '02',
    title: { en: 'TRUST', ar: 'بناء الثقة' },
    desc: {
      en: 'Build customer confidence through real support and physical presence.',
      ar: 'ترسيخ الثقة عبر الدعم الحقيقي والفروع الفعلية.',
    },
  },
  {
    step: '03',
    title: { en: 'CONSIDERATION', ar: 'الاهتمام والتفضيل' },
    desc: {
      en: 'Showcase booking flexibility and customer benefits.',
      ar: 'إبراز مرونة الحجز ومزايا المسافرين.',
    },
  },
  {
    step: '04',
    title: { en: 'CONVERSION', ar: 'التحويل والمبيعات' },
    desc: {
      en: 'Drive website visits, bookings, and promo code usage.',
      ar: 'تحفيز زيارات الموقع والحجوزات واستخدام كود الخصم.',
    },
  },
];

export const PERFORMANCE_KPIS = [
  { en: 'Total views per episode', ar: 'إجمالي المشاهدات لكل حلقة' },
  { en: 'Reach and Impressions', ar: 'الوصول ومرات الظهور' },
  { en: 'Engagement', ar: 'معدل التفاعل الكلي' },
  { en: 'Comments and Shares', ar: 'التعليقات والمشاركات' },
  { en: 'Platform performance', ar: 'أداء الحملة عبر كل منصة' },
  { en: 'Promotional content performance', ar: 'أداء المقاطع الترويجية' },
  { en: 'Promo code usage, where tracking is available', ar: 'استخدام كود الخصم (حيثما يتوفر التتبع)' },
];
