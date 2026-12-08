export type Language = 'en' | 'ar';

export interface NavItem {
  id: string;
  label: { en: string; ar: string };
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: { en: 'Overview', ar: 'نظرة عامة' } },
  { id: 'big-idea', label: { en: 'The Big Idea', ar: 'الفكرة' } },
  { id: 'episodes', label: { en: 'Episodes', ar: 'الحلقات' } },
  { id: 'services', label: { en: 'Services', ar: 'الخدمات' } },
  { id: 'sponsorship', label: { en: 'Sponsorship', ar: 'الرعاية' } },
  { id: 'reach', label: { en: 'Reach', ar: 'الوصول' } },
  { id: 'deliverables', label: { en: 'Deliverables', ar: 'المخرجات' } },
  { id: 'investment', label: { en: 'Investment', ar: 'الاستثمار' } },
];

export const BOOKING_JOURNEY_STEPS = [
  {
    step: '01',
    title: { en: 'Flight Search', ar: 'البحث عن الرحلة' },
    desc: {
      en: 'Search flights to Doha aligned with Mohamed Elhagan’s work schedule.',
      ar: 'البحث عن رحلات إلى الدوحة متوافقة مع موعد رحلة عمل محمد الهجان.',
    },
  },
  {
    step: '02',
    title: { en: 'Flight Comparison', ar: 'مقارنة الرحلات' },
    desc: {
      en: 'Compare airlines, flight times, and final website prices with zero hidden fees.',
      ar: 'مقارنة شركات الطيران والمواعيد والأسعار النهائية على الموقع دون أي رسوم إضافية.',
    },
  },
  {
    step: '03',
    title: { en: 'Passenger Information', ar: 'بيانات المسافرين' },
    desc: {
      en: 'Complete passenger details quickly and accurately online.',
      ar: 'استكمال بيانات المسافرين بسهولة ودقة عبر الموقع.',
    },
  },
  {
    step: '04',
    title: { en: 'Pay Later', ar: 'ادفع لاحقاً (Pay Later)' },
    desc: {
      en: 'Choose Pay Later to complete booking details without immediate payment.',
      ar: 'اختيار ميزة Pay Later لاستكمال بيانات الحجز دون دفع فوري.',
    },
  },
  {
    step: '05',
    title: { en: 'Booking Reference', ar: 'إنشاء رقم الحجز' },
    desc: {
      en: 'Receive a booking reference with a specified time limit to complete payment.',
      ar: 'إنشاء رقم حجز مرجعي مع مهلة زمنية محددة للعودة وإتمام السداد.',
    },
  },
  {
    step: '06',
    title: { en: 'Booking Follow-up', ar: 'متابعة الحجز' },
    desc: {
      en: 'FLY WT’s team follows up on the reservation and provides 24/7 Live Chat support.',
      ar: 'يتابع فريق FLY WT حالة الحجز مع دعم فوري عبر Live Chat على مدار 24/7.',
    },
  },
  {
    step: '07',
    title: { en: 'Payment', ar: 'إتمام الدفع' },
    desc: {
      en: 'Return within the specified time limit and pay via any of 7 flexible methods.',
      ar: 'العودة خلال المهلة المحددة وإتمام الدفع عبر أي من وسائل الدفع السبع المرنة.',
    },
  },
  {
    step: '08',
    title: { en: 'Ticket Issuance', ar: 'إصدار التذكرة' },
    desc: {
      en: 'Official ticket issuance occurs after payment is completed.',
      ar: 'يتم إصدار التذكرة رسمياً بعد إتمام عملية الدفع.',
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
  { en: 'Fawry Plus', ar: 'التحصيل النقدي عبر فروع فوري بلس (Fawry Plus)' },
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
      en: 'Authentic Qatari architecture, vibrant evening atmosphere, and rich cultural energy.',
      ar: 'المعمار القطري الأصيل، الأجواء المسائية الدافئة، والحياة الثقافية النابضة.',
    },
  },
  {
    id: 'katara',
    name: { en: 'Katara', ar: 'كتارا' },
    subtitle: { en: 'Cultural Village & Amphitheater', ar: 'الحي الثقافي والمسرح المفتوح' },
    image: '/assets/qatar/katara.jpg',
    desc: {
      en: 'Iconic cultural landmarks and sweeping colonnades crafted for cinematic storytelling.',
      ar: 'معالم ثقافية أيقونية وأقواس معمارية مميزة مثالية للتصوير السينمائي.',
    },
  },
  {
    id: 'the-pearl',
    name: { en: 'The Pearl', ar: 'اللؤلؤة قطر' },
    subtitle: { en: 'Waterfront Luxury & Marina', ar: 'الواجهة البحرية والمارينا' },
    image: '/assets/qatar/the-pearl.jpg',
    desc: {
      en: 'Mediterranean-inspired waterfront promenades and golden twilight reflections.',
      ar: 'ممشى بحري أنيق وإطلالات مسائية ساحرة على المارينا.',
    },
  },
  {
    id: 'lusail',
    name: { en: 'Lusail', ar: 'لوسيل' },
    subtitle: { en: 'Future-Forward Architecture', ar: 'العمارة المستقبلية الحديثة' },
    image: '/assets/qatar/lusail.jpg',
    desc: {
      en: 'Modern skyline icons capturing the bold contemporary pulse of Qatar.',
      ar: 'أبراج معمارية استثنائية تعكس الوجه العصري لقطر.',
    },
  },
  {
    id: 'desert-safari',
    name: { en: 'Desert Safari', ar: 'سفاري الصحراء' },
    subtitle: { en: 'Golden Dunes & Adventure', ar: 'الكثبان الذهبية والمغامرة' },
    image: '/assets/qatar/desert-safari.jpg',
    desc: {
      en: 'Rolling golden desert dunes meeting the inland sea at sunset.',
      ar: 'كثبان رملية ذهبية ممتدة تلتقي بالبحر في مغامرة غروب استثنائية.',
    },
  },
];

export const AFTER_SALES_PILLARS = [
  {
    num: '01',
    title: { en: 'Flight Changes', ar: 'تعديل الرحلات' },
    desc: {
      en: 'Assistance with changing travel dates — subject to ticket and airline terms and applicable charges.',
      ar: 'المساعدة في تعديل مواعيد السفر — وفقاً لشروط التذكرة وشركة الطيران والرسوم المطبقة.',
    },
  },
  {
    num: '02',
    title: { en: 'Booking Corrections', ar: 'تعديل بيانات الحجز' },
    desc: {
      en: 'Some booking data corrections may be free within the first 24 hours, subject to conditions and completion before midnight.',
      ar: 'قد تتوفر بعض تعديلات بيانات الحجز مجاناً خلال أول 24 ساعة، وفقاً للشروط وبشرط إتمامها قبل منتصف الليل.',
    },
  },
  {
    num: '03',
    title: { en: 'Refund Team', ar: 'فريق الاسترداد (Refund)' },
    desc: {
      en: 'Specialized team handling refund requests; refunds are processed to the original payment method.',
      ar: 'فريق متخصص يتولى طلبات الاسترداد، ويتم رد المبالغ عبر نفس وسيلة الدفع الأصلية.',
    },
  },
  {
    num: '04',
    title: { en: 'After-Sales Support', ar: 'دعم ما بعد البيع (After Sales)' },
    desc: {
      en: 'Dedicated customer support available 24/7 after booking.',
      ar: 'دعم عملاء متخصص متاح على مدار الساعة 24/7 بعد الحجز.',
    },
  },
];

export type MatrixLevel = 'main' | 'reminder' | 'appearance' | 'none';

export interface ServiceMatrixRow {
  service: { en: string; ar: string };
  ep1: MatrixLevel;
  ep2: MatrixLevel;
  ep3: MatrixLevel;
}

export const SERVICE_MATRIX_ROWS: ServiceMatrixRow[] = [
  { service: { en: 'Online Booking', ar: 'الحجز الأونلاين' }, ep1: 'main', ep2: 'none', ep3: 'none' },
  { service: { en: 'Pay Later', ar: 'ادفع لاحقاً (Pay Later)' }, ep1: 'main', ep2: 'reminder', ep3: 'none' },
  { service: { en: 'Payment Methods', ar: 'طرق الدفع المتعددة' }, ep1: 'main', ep2: 'reminder', ep3: 'appearance' },
  { service: { en: 'Booking Follow-up', ar: 'متابعة الحجز' }, ep1: 'main', ep2: 'main', ep3: 'main' },
  { service: { en: 'Live Chat', ar: 'المحادثة الفورية (Live Chat)' }, ep1: 'appearance', ep2: 'main', ep3: 'appearance' },
  { service: { en: 'Branch Network', ar: 'شبكة الفروع' }, ep1: 'none', ep2: 'main', ep3: 'reminder' },
  { service: { en: 'Booking Corrections', ar: 'تعديل بيانات الحجز' }, ep1: 'none', ep2: 'none', ep3: 'main' },
  { service: { en: 'Refunds', ar: 'الاسترداد (Refund)' }, ep1: 'none', ep2: 'none', ep3: 'main' },
  { service: { en: 'After-Sales', ar: 'ما بعد البيع (After Sales)' }, ep1: 'none', ep2: 'none', ep3: 'main' },
  { service: { en: 'PNR', ar: 'ميزة PNR لمتابعة الأسعار' }, ep1: 'none', ep2: 'none', ep3: 'main' },
  { service: { en: 'Promo Code', ar: 'كود الخصم الخاص' }, ep1: 'none', ep2: 'none', ep3: 'main' },
];

export const OFFICIAL_SPONSORSHIP_POINTS = [
  { num: '01', en: 'FLY WT logo in episode openings and closings', ar: 'ظهور شعار FLY WT في شارات البداية والنهاية' },
  { num: '02', en: 'Brand mentions across every episode', ar: 'ذكر واضح للعلامة التجارية في جميع الحلقات' },
  { num: '03', en: 'Real, story-driven service integration', ar: 'دمج حقيقي للخدمات داخل سياق القصة' },
  { num: '04', en: 'Website visibility throughout the journey', ar: 'إبراز الموقع الإلكتروني طوال الرحلة' },
  { num: '05', en: 'Promotional campaign clips and materials', ar: 'مواد ومقاطع ترويجية داعمة للحملة' },
  { num: '06', en: 'Dedicated audience promotional code in Episode 03', ar: 'كود خصم خاص للجمهور في الحلقة الثالثة' },
  { num: '07', en: 'Official sponsorship presence across all platforms', ar: 'حضور رسمي للرعاية عبر جميع منصات النشر' },
];

export const CREATIVE_PILLARS = [
  { en: 'Natural dialogue', ar: 'حوارات طبيعية عفوية' },
  { en: 'Real reactions', ar: 'ردود أفعال حقيقية وصادقة' },
  { en: 'Authentic travel moments', ar: 'لحظات سفر أصيلة غير مفتعلة' },
  { en: 'Real booking processes', ar: 'تجربة حجز واقعية بالكامل' },
  { en: 'Genuine service usage', ar: 'استخدام فعلي وحقيقي للخدمات' },
  { en: 'Cinematic Qatar footage', ar: 'تصوير سينمائي لمعالم قطر' },
  { en: 'Authentic creator interactions', ar: 'تفاعلات صادقة بين صناع المحتوى' },
  { en: 'No fabricated problems or fake experiences', ar: 'دون أي مشكلات مفتعلة أو تجارب مصطنعة' },
];

export const DELIVERABLES = [
  { num: '01', en: 'Three main Qatar episodes.', ar: 'إنتاج ثلاث حلقات رئيسية في قطر.' },
  { num: '02', en: 'Creator collaborations (The Zozat & Mohamed Elhagan).', ar: 'تعاون مشترك بين الزوزات ومحمد الهجان.' },
  { num: '03', en: 'Official FLY WT sponsorship.', ar: 'رعاية رسمية من FLY WT.' },
  { num: '04', en: 'Brand mentions across all episodes.', ar: 'ذكر العلامة التجارية في جميع الحلقات.' },
  { num: '05', en: 'Logo placement in openings and closings.', ar: 'ظهور الشعار في شارات البداية والنهاية.' },
  { num: '06', en: 'Creative integration of FLY WT services.', ar: 'دمج إبداعي لخدمات FLY WT داخل المحتوى.' },
  { num: '07', en: 'Publishing across Facebook, Instagram and TikTok.', ar: 'النشر عبر فيسبوك وإنستغرام وتيك توك.' },
  { num: '08', en: 'Promotional video clips.', ar: 'مقاطع فيديو ترويجية للحملة.' },
  { num: '09', en: 'Highlighted FLY WT services.', ar: 'تسليط الضوء على خدمات FLY WT.' },
  { num: '10', en: 'Special K3AB DAYR audience discount code.', ar: 'كود خصم خاص لجمهور كعب داير.' },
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
      en: 'Build confidence through real support and physical presence.',
      ar: 'ترسيخ الثقة عبر الدعم الحقيقي والفروع الفعلية.',
    },
  },
  {
    step: '03',
    title: { en: 'CONSIDERATION', ar: 'الاهتمام والتفضيل' },
    desc: {
      en: 'Showcase booking flexibility and traveler benefits.',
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
  { en: 'Views per episode', ar: 'المشاهدات لكل حلقة' },
  { en: 'Reach and impressions', ar: 'الوصول ومرات الظهور' },
  { en: 'Engagement', ar: 'معدل التفاعل الكلي' },
  { en: 'Comments and shares', ar: 'التعليقات والمشاركات' },
  { en: 'Platform performance', ar: 'أداء الحملة عبر كل منصة' },
  { en: 'Promotional clip performance', ar: 'أداء المقاطع الترويجية' },
  { en: 'Promo code usage where trackable', ar: 'استخدام كود الخصم حيثما يتوفر التتبع' },
];
