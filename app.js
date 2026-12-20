'use strict';

(() => {
  const cfg = window.DEVAA_CONFIG || {
    brandName: 'DevA&A Group',
    shortName: 'DevA&A',
    ceoName: 'الألفي',
    whatsappNumber: '201000000000',
    contactEmail: 'contact@devaa-group.com',
    webhookUrl: '',
    locationAr: 'مصر — عمل عن بُعد (Remote Worldwide)',
    locationEn: 'Egypt — Remote Worldwide',
    workingHoursAr: 'السبت – الخميس | 10:00 ص – 10:00 م (بتوقيت القاهرة)',
    workingHoursEn: 'Sat – Thu | 10:00 AM – 10:00 PM (Cairo Time)'
  };

  const STORAGE_KEY = 'devaa_bookings_v1';
  let currentLang = 'ar';
  let activeFilter = 'all';
  let activeProjectService = 'saas';
  let activeCockpit = 'finance';
  let lastBooking = null;
  let estType = 'dashboard';
  const estAddons = new Set(['supabase']);

  const I18N = {
    ar: {
      brandSub: 'GROUP',
      navServices: 'خدماتنا',
      navPortfolio: 'أعمالنا',
      navEstimator: 'حاسبة المشروع',
      navPricing: 'الباقات',
      navFaq: 'الأسئلة',
      myBookings: 'حجوزاتي',
      navBook: 'احجز استشارة',
      adminLink: 'لوحة الإدارة',
      heroBadge: 'متاحون لاستقبال مشاريع جديدة',
      heroTitlePart1: 'نبني لك أنظمة ومواقع',
      heroTitleAccent: 'تُبهر، تبيع، وتدير بذكاء',
      heroDesc: 'وكالة هندسة برمجيات وحلول ذكاء اصطناعي بمستوى استوديوهات عالمية — تطبيقات ويب وSaaS، لوحات تحكم تنفيذية، PWA للموبايل، ووكلاء AI تشتغل بدقة عالية من مصر للعالم.',
      heroCtaPrimary: 'احجز استشارة مجانية',
      heroCtaSecondary: 'احسب تكلفة مشروعك',
      stat1: 'أداء وسرعة تحميل',
      stat2: 'ملكية كاملة للكود',
      stat3: 'بوابات جودة وأمان',
      tabFinance: 'مالية وBI',
      tabAi: 'وكلاء AI',
      tabSaas: 'منصة SaaS',
      cockpitCta: 'اطلب نظاماً مشابهاً',
      mockFoot: 'بإشراف مباشر من أحمد الألفي',
      servicesKicker: 'القدرات والخدمات',
      servicesTitle: 'هندسة رقمية مصممة لتسبق المنافسين بسنين',
      servicesDesc: 'كل منتج نخرجه بيجمع بين التصميم السينمائي، السرعة الفائقة، والحماية الحقيقية على مستوى قاعدة البيانات.',
      srv1Title: 'تطبيقات ويب وSaaS',
      srv1Desc: 'منصات متكاملة بحسابات مستخدمين، صلاحيات متعددة، وقواعد بيانات سحابية مؤمّنة بـ Supabase وNode.js.',
      srv2Title: 'لوحات تحكم تنفيذية',
      srv2Desc: 'Dashboards دقيقة لإدارة المبيعات، المصروفات، المخزون، والتقارير الحية بتصدير Excel وCSV.',
      srv3Title: 'أتمتة ووكلاء ذكاء اصطناعي',
      srv3Desc: 'دمج وكلاء AI ذكية لتقليل الشغل اليدوي، خدمة العملاء، وتوليد المحتوى والتقارير تلقائياً.',
      srv4Title: 'مواقع شركات وصفحات هبوط',
      srv4Desc: 'تصميمات فخمة ثنائية اللغة (عربي/إنجليزي) موجهة لتحويل الزوار إلى عملاء وحجوزات فعلية.',
      srv5Title: 'تطبيقات موبايل PWA',
      srv5Desc: 'تطبيق واحد يشتغل أوفلاين وأونلاين ويتثبت على Android وiPhone وسطح المكتب بدون تعقيد المتاجر.',
      srv6Title: 'تدقيق أمني ورفع الأداء',
      srv6Desc: 'مراجعة شاملة للكود، حماية قواعد البيانات والـ RLS، وإصلاح مشاكل السرعة والتوافق.',
      bookThis: 'احجز هذه الخدمة',
      portKicker: 'معرض الأعمال',
      portTitle: 'مشاريع حقيقية مبنية بعقلية منتج عالمي',
      fltAll: 'الكل',
      fltFinance: 'مالية وداشبورد',
      fltAi: 'ذكاء اصطناعي',
      fltWeb: 'ويب وحجوزات',
      viewDetails: 'عرض التفاصيل',
      procKicker: 'كيف نعمل',
      procTitle: '4 مراحل واضحة من أول مكالمة لحد الإطلاق',
      proc1Title: 'التخطيط المعماري',
      proc1Desc: 'نفهم هدفك التجاري، نحدد المميزات وجدول التسليم بدقة، ونجهز خريطة النظام الكاملة قبل كتابة الكود.',
      proc2Title: 'تصميم UI/UX فخم',
      proc2Desc: 'واجهة مخصصة تعكس هوية مشروعك بأعلى تباين وسهولة استخدام على الموبايل والكمبيوتر.',
      proc3Title: 'التطوير والاختبارات',
      proc3Desc: 'كتابة كود نظيف وآمن مع اختبارات آلية وتكامل حقيقي مع قواعد البيانات وواجهات الـ API.',
      proc4Title: 'التدقيق الأمني والتسليم',
      proc4Desc: 'مراجعة جودة شاملة ومعاينة حية، ثم رفع المشروع وتسليمه جاهزاً مع دليل تشغيل ودعم فني.',
      estKicker: 'حاسبة المشروع الذكية',
      estTitle: 'احسب تكلفة ووقت مشروعك في 10 ثوانٍ',
      estDesc: 'اختر نوع النظام والإضافات المطلوبة، وسيظهر لك التقدير الفوري مع إمكانية اعتماده مباشرة في نموذج الحجز.',
      estTypeLbl: '1. نوع المشروع الأساسي',
      estAddonsLbl: '2. إضافات ذكية (اختياري)',
      estLanding: 'موقع تعريفي / Landing',
      estDashboard: 'لوحة تحكم / Dashboard',
      estSaas: 'منصة SaaS كاملة',
      estAi: 'نظام AI وأتمتة',
      addonSupabase: 'قاعدة بيانات Supabase + Auth',
      addonBilingual: 'نسختان (عربي + إنجليزي)',
      addonPwa: 'تطبيق موبايل PWA أوفلاين',
      addonAi: 'دمج مساعد ذكاء اصطناعي',
      estTimeLbl: 'المدة المتوقعة:',
      applyEstimate: 'اعتماد التقدير والانتقال للحجز ↓',
      priceKicker: 'الباقات التقديرية',
      priceTitle: 'اختر نقطة البداية المناسبة لمشروعك',
      priceDesc: 'أسعار مرنة وواضحة — السعر النهائي يتحدد في جلسة الاستشارة المجانية حسب حجم المتطلبات.',
      mostPopular: 'الأكثر طلباً',
      pkg1Name: 'باقة الانطلاقة',
      pkg1Sub: 'لصفحات الهبوط والمواقع التعريفية السريعة',
      pkg1Price: '2,500 ج.م',
      pkg1F1: 'موقع تعريفي فخم متجاوب (RTL/LTR)',
      pkg1F2: 'نموذج حجز أو تواصل مربوط بواتساب',
      pkg1F3: 'تهيئة SEO وسرعة تحميل عالية',
      pkg1F4: 'نشر مجاني على GitHub Pages / Vercel',
      pkg2Name: 'باقة النمو والأعمال',
      pkg2Sub: 'لتطبيقات الويب ولوحات التحكم وقواعد البيانات',
      pkg2Price: '6,500 ج.م',
      pkg2F1: 'لوحة تحكم كاملة أو تطبيق ويب + PWA',
      pkg2F2: 'قاعدة بيانات سحابية + تسجيل دخول (Supabase)',
      pkg2F3: 'تقارير تفاعلية وتصدير Excel / CSV',
      pkg2F4: 'اختبارات آلية وتدقيق أمني شامل',
      pkg3Name: 'باقة الأنظمة المخصصة',
      pkg3Sub: 'للشركات ومنتجات الـ SaaS ووكلاء الـ AI',
      pkg3Price: 'حسب النطاق',
      pkg3F1: 'تصميم معماري مخصص ومتعدد الصلاحيات',
      pkg3F2: 'دمج وكلاء ذكاء اصطناعي وأتمتة APIs',
      pkg3F3: 'بوابات دفع وإشعارات وتقارير تنفيذية',
      pkg3F4: 'دعم فني وتطوير مستمر بعد الإطلاق',
      choosePkg: 'احجز هذه الباقة',
      chooseCustom: 'اطلب عرض سعر',
      optStarter: 'باقة الانطلاقة (~2,500 ج.م)',
      optGrowth: 'باقة النمو والأعمال (~6,500 ج.م)',
      optCustom: 'أنظمة مخصصة / SaaS (عرض سعر)',
      bookKicker: 'احجز موعدك الآن',
      bookTitle: 'جاهز نبدأ مشروعك القادم؟',
      bookDesc: 'اختر الخدمة والموعد المناسب ليك لجلسة استشارة سريعة (15–30 دقيقة)، وهنوصلك فوراً بخطة واضحة وتقدير وقت وتكلفة.',
      lblLocation: 'المقر وطريقة العمل',
      lblHours: 'مواعيد الاستشارات',
      lblEmail: 'البريد الرسمي',
      fldName: 'الاسم بالكامل *',
      fldPhone: 'رقم الهاتف / واتساب *',
      fldEmail: 'البريد الإلكتروني (اختياري)',
      fldService: 'نوع الخدمة *',
      fldPackage: 'الباقة / الميزانية التقديرية',
      fldDate: 'تاريخ الجلسة *',
      fldSlot: 'اختر التوقيت المناسب (بتوقيت القاهرة) *',
      fldNotes: 'فكرة مشروعك أو التفاصيل',
      submitBooking: 'تأكيد وحجز الاستشارة',
      confirmTitle: 'تم تسجيل حجزك بنجاح!',
      confirmSub: 'احتفظ بكود الحجز، واضغط الزر بالأسفل لإرسال التفاصيل مباشرة على واتساب لتأكيد الجلسة فوراً.',
      confirmRefLbl: 'كود الحجز',
      copyCode: 'نسخ',
      sendWhatsapp: 'إرسال الحجز على واتساب',
      bookAnother: 'حجز موعد جديد',
      faqKicker: 'الأسئلة الشائعة',
      faqTitle: 'إجابات سريعة قبل ما تحجز',
      faq1Q: 'إيه اللي بتقدمه شركة DevA&A Group بالضبط؟',
      faq1A: 'إحنا وكالة تطوير برمجيات وحلول ذكاء اصطناعي متخصصة في بناء المواقع الفخمة، تطبيقات الويب والـ SaaS، لوحات التحكم المالية والإدارية، وتطبيقات الموبايل PWA مع تدقيق أمني كامل.',
      faq2Q: 'مكان الشركة فين وهل بتخدموا عملاء برّه مصر؟',
      faq2A: 'مقر التشغيل عن بُعد (Remote) من مصر، وبنشتغل مع عملاء في مصر والخليج وأوروبا عبر اجتماعات أونلاين واضحة وتحديثات مباشرة طول فترة المشروع.',
      faq3Q: 'المشروع بياخد وقت قد إيه؟',
      faq3A: 'صفحة الهبوط التعريفية من 4 لـ 7 أيام، ولوحات التحكم وتطبيقات الويب المتوسطة من أسبوعين لـ 4 أسابيع حسب حجم المتطلبات، وبنسلم نسخة تجريبية أول بأول.',
      faq4Q: 'هل الكود وقاعدة البيانات بيبقوا ملكي بالكامل؟',
      faq4A: 'أيوة 100%. بنسلمك الكود المصدري كامل على GitHub وحساب الاستضافة وقاعدة البيانات باسمك بالكامل بدون أي احتكار.',
      footerTag: 'بإدارة : أحمد الألفي — هندسة برمجيات وحلول ذكاء اصطناعي.',
      rights: 'جميع الحقوق محفوظة.',
      savedBookingsTitle: 'سجل الحجوزات المحفوظة',
      exportJson: 'تصدير JSON',
      close: 'إغلاق',
      bookSimilar: 'احجز مشروعاً مشابهاً',
      emptyBookings: 'لا توجد حجوزات محفوظة حالياً على هذا المتصفح.'
    },
    en: {
      brandSub: 'GROUP',
      navServices: 'Services',
      navPortfolio: 'Portfolio',
      navEstimator: 'Estimator',
      navPricing: 'Pricing',
      navFaq: 'FAQ',
      myBookings: 'Bookings',
      navBook: 'Book Call',
      adminLink: 'CEO Admin',
      heroBadge: 'Available for new projects',
      heroTitlePart1: 'We architect digital products',
      heroTitleAccent: 'built to amaze, sell & scale',
      heroDesc: 'A world-class software & AI engineering studio crafting SaaS web apps, executive BI dashboards, offline mobile PWAs, and multi-agent AI automation — remotely from Egypt worldwide.',
      heroCtaPrimary: 'Book Free Consultation',
      heroCtaSecondary: 'Estimate My Project',
      stat1: 'Performance score',
      stat2: 'Full code ownership',
      stat3: 'QA & security gates',
      tabFinance: 'Finance & BI',
      tabAi: 'AI Agents',
      tabSaas: 'SaaS Core',
      cockpitCta: 'Build something similar',
      mockFoot: 'Led by Ahmed El-Alfy',
      servicesKicker: 'Capabilities',
      servicesTitle: 'Digital engineering designed years ahead of the curve',
      servicesDesc: 'Every deliverable combines cinema-grade UI craft, instant speed, and database-level security.',
      srv1Title: 'Web Apps & SaaS',
      srv1Desc: 'Full platforms with auth, multi-role permissions, and cloud Postgres databases powered by Supabase & Node.js.',
      srv2Title: 'Executive Dashboards',
      srv2Desc: 'Real-time dashboards for sales, expenses, inventory, and reporting with Excel/CSV export.',
      srv3Title: 'AI Agents & Automation',
      srv3Desc: 'Smart AI workflows that eliminate manual work, automate support, and generate instant insights.',
      srv4Title: 'Company Sites & Landings',
      srv4Desc: 'High-converting bilingual (AR/EN) brand websites crafted to turn visitors into booked clients.',
      srv5Title: 'Mobile PWA Apps',
      srv5Desc: 'One installable offline-capable app across Android, iPhone, and Desktop with zero store friction.',
      srv6Title: 'Security & Performance Audit',
      srv6Desc: 'End-to-end code review, RLS database hardening, and Core Web Vitals optimization.',
      bookThis: 'Book this service',
      portKicker: 'Portfolio',
      portTitle: 'Real products shipped with studio discipline',
      fltAll: 'All',
      fltFinance: 'Finance & BI',
      fltAi: 'AI Systems',
      fltWeb: 'Web & Booking',
      viewDetails: 'View Details',
      procKicker: 'Process',
      procTitle: '4 clear stages from discovery to launch',
      proc1Title: 'Architecture Plan',
      proc1Desc: 'We align on business goals, scope, and timeline with a concrete blueprint before writing code.',
      proc2Title: 'Flagship UI/UX',
      proc2Desc: 'Bespoke high-contrast interfaces tailored to your brand across mobile and desktop.',
      proc3Title: 'Build & Testing',
      proc3Desc: 'Clean, secure implementation backed by automated tests and real database integrations.',
      proc4Title: 'Audit & Launch',
      proc4Desc: 'Strict QA & security verification, live deployment, documentation, and ongoing support.',
      estKicker: 'Smart Estimator',
      estTitle: 'Estimate scope & timeline in 10 seconds',
      estDesc: 'Pick your product type and add-ons for an instant transparent range — apply it directly to your booking.',
      estTypeLbl: '1. Core Project Type',
      estAddonsLbl: '2. Smart Add-ons (Optional)',
      estLanding: 'Brand Site / Landing',
      estDashboard: 'Admin Dashboard / BI',
      estSaas: 'Full SaaS Platform',
      estAi: 'AI Agent & Automation',
      addonSupabase: 'Supabase Cloud DB + Auth',
      addonBilingual: 'Bilingual (AR + EN)',
      addonPwa: 'Installable Offline PWA',
      addonAi: 'Embedded AI Assistant',
      estTimeLbl: 'Estimated timeline:',
      applyEstimate: 'Apply Estimate & Book ↓',
      priceKicker: 'Estimated Packages',
      priceTitle: 'Choose the right starting point',
      priceDesc: 'Transparent starting rates — final scope and pricing are confirmed on your free call.',
      mostPopular: 'Most Popular',
      pkg1Name: 'Launch Package',
      pkg1Sub: 'For high-converting landings & brand sites',
      pkg1Price: '$95+',
      pkg1F1: 'Bespoke responsive site (RTL/LTR)',
      pkg1F2: 'Interactive booking form + WhatsApp sync',
      pkg1F3: 'SEO setup & fast Core Web Vitals',
      pkg1F4: 'Free deploy on GitHub Pages / Vercel',
      pkg2Name: 'Growth & Business',
      pkg2Sub: 'For web apps, dashboards & cloud data',
      pkg2Price: '$240+',
      pkg2F1: 'Full dashboard or web app + installable PWA',
      pkg2F2: 'Cloud database + auth (Supabase RLS)',
      pkg2F3: 'Interactive charts & Excel / CSV export',
      pkg2F4: 'Automated tests & security audit',
      pkg3Name: 'Custom Systems',
      pkg3Sub: 'For SaaS products, ERPs & AI agents',
      pkg3Price: 'Custom Quote',
      pkg3F1: 'Custom multi-role system architecture',
      pkg3F2: 'AI agent pipelines & API automation',
      pkg3F3: 'Payments, notifications & exec analytics',
      pkg3F4: 'Priority support & iterative roadmap',
      choosePkg: 'Select Package',
      chooseCustom: 'Request Quote',
      optStarter: 'Launch Package ($95+)',
      optGrowth: 'Growth & Business ($240+)',
      optCustom: 'Custom Systems / SaaS (Quote)',
      bookKicker: 'Book Your Slot',
      bookTitle: 'Ready to launch your next project?',
      bookDesc: 'Pick a service and time slot for a focused 15–30 min consultation. We follow up with a clear roadmap and estimate.',
      lblLocation: 'Location & Model',
      lblHours: 'Consultation Hours',
      lblEmail: 'Official Email',
      fldName: 'Full Name *',
      fldPhone: 'Phone / WhatsApp *',
      fldEmail: 'Email (Optional)',
      fldService: 'Service Type *',
      fldPackage: 'Package / Estimated Budget',
      fldDate: 'Preferred Date *',
      fldSlot: 'Select Time Slot (Cairo Time) *',
      fldNotes: 'Project Brief / Details',
      submitBooking: 'Confirm & Book Consultation',
      confirmTitle: 'Booking Confirmed!',
      confirmSub: 'Save your reference code and tap below to send your booking directly via WhatsApp for instant confirmation.',
      confirmRefLbl: 'Reference',
      copyCode: 'Copy',
      sendWhatsapp: 'Send via WhatsApp',
      bookAnother: 'Book Another Slot',
      faqKicker: 'FAQ',
      faqTitle: 'Quick answers before booking',
      faq1Q: 'What does DevA&A Group build?',
      faq1A: 'We are a software and AI agency crafting flagship websites, SaaS web apps, financial and operations dashboards, and installable mobile PWAs with rigorous security auditing.',
      faq2Q: 'Where are you located and do you work internationally?',
      faq2A: 'We operate remotely from Egypt and serve clients across Egypt, the Gulf, and Europe with transparent online meetings and live progress updates.',
      faq3Q: 'How long does a typical project take?',
      faq3A: 'Landing sites take 4–7 days, while dashboards and medium web apps take 2–4 weeks with incremental live previews along the way.',
      faq4Q: 'Do I own 100% of the code and database?',
      faq4A: 'Yes, 100%. The full source repository, hosting, and database are handed over under your own accounts with zero lock-in.',
      footerTag: 'Led by Ahmed El-Alfy — Software Engineering & AI Solutions.',
      rights: 'All rights reserved.',
      savedBookingsTitle: 'Saved Bookings',
      exportJson: 'Export JSON',
      close: 'Close',
      bookSimilar: 'Book Similar Project',
      emptyBookings: 'No saved bookings yet on this browser.'
    }
  };

  const COCKPIT_PRESETS = {
    finance: {
      service: 'dashboard',
      m1LabelAr: 'صافي الكفاءة المالية', m1LabelEn: 'Net Savings Rate', m1: '+45.8%',
      m2LabelAr: 'حالة الأمان', m2LabelEn: 'Security Posture', m2: 'RLS LOCKED',
      color: '#10B981',
      path: 'M0 54 C30 48, 55 34, 88 38 C122 42, 148 18, 190 24 C228 30, 255 12, 300 8',
      fill: 'rgba(16,185,129,0.28)',
      rowsAr: [
        ['محرك المحافظ والتحويلات', 'Live Balance Math', 'done', '100%'],
        ['تشفير ومزامنة Supabase', 'Postgres + RLS', 'done', '100%'],
        ['تصدير تقارير Excel / CSV', 'UTF-8 BOM Safe', 'active', 'READY']
      ],
      rowsEn: [
        ['Multi-Wallet Ledger Engine', 'Live Balance Math', 'done', '100%'],
        ['Supabase Cloud & RLS Sync', 'Postgres + RLS', 'done', '100%'],
        ['Excel / CSV Safe Export', 'UTF-8 BOM Safe', 'active', 'READY']
      ]
    },
    ai: {
      service: 'ai',
      m1LabelAr: 'سرعة المعالجة بالذكاء', m1LabelEn: 'Automation Speed', m1: '6.4×',
      m2LabelAr: 'وضع الاعتمادية', m2LabelEn: 'Resilience', m2: 'AUTO-RETRY',
      color: '#A78BFA',
      path: 'M0 44 C36 22, 62 56, 100 32 C138 10, 170 46, 212 20 C248 6, 272 28, 300 10',
      fill: 'rgba(167,139,250,0.28)',
      rowsAr: [
        ['رشدي • تخطيط ومعمارية', 'Architect Agent', 'done', 'DONE'],
        ['لذيذ + عبدالباسط • بناء وتطوير', 'UI + Full-Stack', 'active', 'LIVE'],
        ['سايكو • تدقيق الواقع والأمان', 'Reality Gate', 'done', 'PASS']
      ],
      rowsEn: [
        ['Rushdy • Blueprint & Contracts', 'Architect Agent', 'done', 'DONE'],
        ['Lazeez + Abdelbaset • Build', 'UI + Full-Stack', 'active', 'LIVE'],
        ['Psycho • QA & Security Gate', 'Reality Gate', 'done', 'PASS']
      ]
    },
    saas: {
      service: 'saas',
      m1LabelAr: 'نتيجة Lighthouse', m1LabelEn: 'Lighthouse Score', m1: '99/100',
      m2LabelAr: 'الاستضافة السحابية', m2LabelEn: 'Uptime SLA', m2: '99.9% LIVE',
      color: '#38BDF8',
      path: 'M0 50 C40 46, 70 42, 110 28 C150 14, 188 22, 232 14 C264 8, 282 10, 300 6',
      fill: 'rgba(56,189,248,0.28)',
      rowsAr: [
        ['تسجيل دخول وصلاحيات', 'Auth + JWT Flow', 'done', '100%'],
        ['تصميم متجاوب RTL / LTR', 'Desktop + Mobile', 'done', '100%'],
        ['تجهيز PWA أوفلاين', 'Service Worker v2', 'active', 'SYNC']
      ],
      rowsEn: [
        ['Auth & Tenant Permissions', 'Auth + JWT Flow', 'done', '100%'],
        ['Responsive RTL / LTR UI', 'Desktop + Mobile', 'done', '100%'],
        ['Offline Installable PWA', 'Service Worker v2', 'active', 'SYNC']
      ]
    }
  };

  const ESTIMATOR_CONFIG = {
    types: {
      landing: { service: 'landing', pkg: 'starter', minEgp: 2000, maxEgp: 3500, minUsd: 80, maxUsd: 140, daysMin: 3, daysMax: 5, key: 'estLanding' },
      dashboard: { service: 'dashboard', pkg: 'growth', minEgp: 4500, maxEgp: 6500, minUsd: 180, maxUsd: 260, daysMin: 7, daysMax: 12, key: 'estDashboard' },
      saas: { service: 'saas', pkg: 'custom', minEgp: 9500, maxEgp: 14000, minUsd: 350, maxUsd: 550, daysMin: 14, daysMax: 24, key: 'estSaas' },
      ai: { service: 'ai', pkg: 'custom', minEgp: 7500, maxEgp: 11500, minUsd: 280, maxUsd: 440, daysMin: 10, daysMax: 18, key: 'estAi' }
    },
    addons: {
      supabase: { egp: 1500, usd: 55, days: 2, key: 'addonSupabase' },
      bilingual: { egp: 1000, usd: 35, days: 1, key: 'addonBilingual' },
      pwa: { egp: 1200, usd: 45, days: 2, key: 'addonPwa' },
      ai: { egp: 2500, usd: 90, days: 3, key: 'addonAi' }
    }
  };

  const PROJECTS = [
    {
      id: 'masroufy',
      category: 'finance',
      service: 'dashboard',
      theme: 'emerald',
      metric: '12/12 Tests • PWA',
      tagAr: 'مالية • Supabase',
      tagEn: 'Finance • Supabase',
      titleAr: 'مصروفي — نظام إدارة المصاريف والميزانية',
      titleEn: 'Masroufy — Personal Finance OS',
      descAr: 'لوحة تحكم مالية شاملة تدعم المحافظ المتعددة، الميزانيات الشهرية، أهداف الادخار، والالتزامات مع مزامنة سحابية آمنة وتثبيت PWA على الموبايل.',
      descEn: 'Full personal finance studio with multi-wallet balances, budgets, savings goals, recurring commitments, Supabase RLS cloud sync, and mobile PWA.',
      tech: ['Vanilla JS', 'Supabase RLS', 'Node.js', 'PWA'],
      highlightsAr: [
        'حماية كاملة للبيانات عبر Row Level Security في Postgres',
        'رسوم بيانية تفاعلية SVG بدون مكتبات ثقيلة',
        'تصدير CSV عربي سليم في Excel مع حماية الصيغ'
      ],
      highlightsEn: [
        'Database-enforced tenant isolation via Supabase RLS',
        'Zero-bloat interactive SVG analytics charts',
        'Excel-safe UTF-8 BOM CSV export with formula guard'
      ],
      svg: `<svg viewBox="0 0 420 155" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="155" fill="#0B0E14"/>
        <rect x="330" y="14" width="76" height="127" rx="8" fill="#121620" stroke="rgba(255,255,255,0.06)"/>
        <rect x="342" y="28" width="52" height="7" rx="3.5" fill="#10B981" fill-opacity="0.8"/>
        <rect x="342" y="45" width="44" height="6" rx="3" fill="rgba(255,255,255,0.16)"/>
        <rect x="342" y="60" width="48" height="6" rx="3" fill="rgba(255,255,255,0.12)"/>
        <rect x="342" y="75" width="40" height="6" rx="3" fill="rgba(255,255,255,0.12)"/>
        <rect x="14" y="14" width="96" height="44" rx="8" fill="#121620" stroke="rgba(255,255,255,0.06)"/>
        <rect x="26" y="25" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.2)"/>
        <rect x="26" y="38" width="60" height="10" rx="3" fill="#10B981"/>
        <rect x="118" y="14" width="96" height="44" rx="8" fill="#121620" stroke="rgba(255,255,255,0.06)"/>
        <rect x="130" y="25" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.2)"/>
        <rect x="130" y="38" width="54" height="10" rx="3" fill="#38BDF8"/>
        <rect x="222" y="14" width="98" height="44" rx="8" fill="#121620" stroke="rgba(255,255,255,0.06)"/>
        <rect x="234" y="25" width="42" height="5" rx="2.5" fill="rgba(255,255,255,0.2)"/>
        <rect x="234" y="38" width="58" height="10" rx="3" fill="#FB7185"/>
        <rect x="14" y="66" width="196" height="75" rx="8" fill="#121620" stroke="rgba(255,255,255,0.06)"/>
        <rect x="30" y="106" width="16" height="24" rx="3" fill="#10B981" fill-opacity="0.7"/>
        <rect x="56" y="88" width="16" height="42" rx="3" fill="#10B981"/>
        <rect x="82" y="98" width="16" height="32" rx="3" fill="#38BDF8" fill-opacity="0.8"/>
        <rect x="108" y="80" width="16" height="50" rx="3" fill="#10B981"/>
        <rect x="134" y="94" width="16" height="36" rx="3" fill="#FB7185" fill-opacity="0.8"/>
        <rect x="160" y="84" width="16" height="46" rx="3" fill="#38BDF8"/>
        <rect x="218" y="66" width="102" height="75" rx="8" fill="#121620" stroke="rgba(255,255,255,0.06)"/>
        <circle cx="269" cy="103" r="22" stroke="rgba(255,255,255,0.09)" stroke-width="8"/>
        <circle cx="269" cy="103" r="22" stroke="#10B981" stroke-width="8" stroke-dasharray="80 140" stroke-linecap="round"/>
        <circle cx="269" cy="103" r="22" stroke="#38BDF8" stroke-width="8" stroke-dasharray="32 140" stroke-dashoffset="-84" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'devaa-studio',
      category: 'ai',
      service: 'ai',
      theme: 'violet',
      metric: '5 AI Agents • SSE',
      tagAr: 'ذكاء اصطناعي',
      tagEn: 'AI Orchestration',
      titleAr: 'DevA&A Studio — غرفة عمليات وكلاء AI',
      titleEn: 'DevA&A Studio — Multi-Agent War Room',
      descAr: 'منصة داخلية لإدارة 5 وكلاء ذكاء اصطناعي (تخطيط، تصميم، برمجة، مراجعة أمنية، توثيق) ببث حي SSE وتدوير تلقائي للمفاتيح والنماذج.',
      descEn: 'Internal platform orchestrating 5 specialized AI agents with live SSE streaming, auto-retry/fallback chains, and workspace preview.',
      tech: ['Node.js', 'Express', 'SSE', 'Gemini API'],
      highlightsAr: [
        'نظام استئناف ذكي عند تعثر أي وكيل في منتصف التنفيذ',
        'معاينة حية ومستكشف ملفات وتصدير ZIP بضغطة واحدة',
        'فحص برمجي آلي قبل المراجعة النهائية'
      ],
      highlightsEn: [
        'Mid-pipeline resume state preserving completed agent work',
        'Live iframe preview, file explorer, and 1-click ZIP export',
        'Deterministic syntax and DOM verification before QA'
      ],
      svg: `<svg viewBox="0 0 420 155" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="155" fill="#0B0E14"/>
        <rect x="14" y="14" width="234" height="127" rx="8" fill="#0F121A" stroke="rgba(167,139,250,0.22)"/>
        <circle cx="30" cy="28" r="3" fill="#FB7185"/><circle cx="41" cy="28" r="3" fill="#F59E0B"/><circle cx="52" cy="28" r="3" fill="#10B981"/>
        <rect x="26" y="46" width="128" height="6" rx="3" fill="#A78BFA" fill-opacity="0.75"/>
        <rect x="26" y="61" width="184" height="5" rx="2.5" fill="rgba(255,255,255,0.16)"/>
        <rect x="26" y="74" width="152" height="5" rx="2.5" fill="#38BDF8" fill-opacity="0.6"/>
        <rect x="26" y="87" width="174" height="5" rx="2.5" fill="rgba(255,255,255,0.14)"/>
        <rect x="26" y="102" width="110" height="18" rx="5" fill="rgba(16,185,129,0.16)" stroke="rgba(16,185,129,0.45)"/>
        <rect x="40" y="108" width="80" height="6" rx="3" fill="#34D399"/>
        <rect x="258" y="14" width="148" height="36" rx="8" fill="#121620" stroke="rgba(255,255,255,0.08)"/>
        <circle cx="276" cy="32" r="7" fill="rgba(167,139,250,0.25)" stroke="#A78BFA"/>
        <rect x="292" y="25" width="76" height="6" rx="3" fill="rgba(255,255,255,0.75)"/>
        <rect x="292" y="36" width="48" height="4" rx="2" fill="#10B981"/>
        <rect x="258" y="59" width="148" height="36" rx="8" fill="#121620" stroke="rgba(16,185,129,0.3)"/>
        <circle cx="276" cy="77" r="7" fill="rgba(16,185,129,0.25)" stroke="#10B981"/>
        <rect x="292" y="70" width="82" height="6" rx="3" fill="rgba(255,255,255,0.85)"/>
        <rect x="292" y="81" width="54" height="4" rx="2" fill="#38BDF8"/>
        <rect x="258" y="104" width="148" height="37" rx="8" fill="#121620" stroke="rgba(255,255,255,0.08)"/>
        <circle cx="276" cy="122" r="7" fill="rgba(56,189,248,0.25)" stroke="#38BDF8"/>
        <rect x="292" y="115" width="70" height="6" rx="3" fill="rgba(255,255,255,0.75)"/>
        <rect x="292" y="126" width="42" height="4" rx="2" fill="#A78BFA"/>
      </svg>`
    },
    {
      id: 'crm-sales',
      category: 'finance',
      service: 'saas',
      theme: 'sky',
      metric: 'Multi-Role • API',
      tagAr: 'إدارة عملاء • SaaS',
      tagEn: 'CRM • SaaS',
      titleAr: 'منظومة CRM لمتابعة المبيعات والعملاء',
      titleEn: 'Sales Pipeline & Client CRM',
      descAr: 'نظام متكامل لفرق المبيعات لمتابعة العملاء المحتملين، مراحل الصفقات، الفواتير، والتذكيرات التلقائية من الموبايل واللابتوب.',
      descEn: 'End-to-end CRM for tracking leads, deal pipelines, invoices, and automated follow-up reminders across desktop and mobile.',
      tech: ['Postgres', 'REST API', 'RTL/LTR', 'Analytics'],
      highlightsAr: [
        'لوحة Kanban لمراحل البيع وتحويل العميل بضغطة',
        'صلاحيات مستقلة لكل موظف ومدير مبيعات',
        'تقارير أداء شهرية ومعدل إغلاق الصفقات'
      ],
      highlightsEn: [
        'Interactive deal pipeline stages with instant updates',
        'Role-based permissions for reps and sales managers',
        'Monthly conversion KPIs and exportable reports'
      ],
      svg: `<svg viewBox="0 0 420 155" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="155" fill="#0B0E14"/>
        <rect x="14" y="14" width="124" height="127" rx="8" fill="#121620" stroke="rgba(255,255,255,0.06)"/>
        <rect x="26" y="26" width="52" height="6" rx="3" fill="#38BDF8"/>
        <rect x="26" y="42" width="100" height="32" rx="6" fill="#181E2B"/>
        <rect x="34" y="51" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.75)"/>
        <rect x="34" y="61" width="38" height="4" rx="2" fill="#38BDF8"/>
        <rect x="26" y="82" width="100" height="32" rx="6" fill="#181E2B"/>
        <rect x="34" y="91" width="70" height="5" rx="2.5" fill="rgba(255,255,255,0.7)"/>
        <rect x="148" y="14" width="124" height="127" rx="8" fill="#121620" stroke="rgba(255,255,255,0.06)"/>
        <rect x="160" y="26" width="58" height="6" rx="3" fill="#F59E0B"/>
        <rect x="160" y="42" width="100" height="42" rx="6" fill="#181E2B" stroke="rgba(245,158,11,0.35)"/>
        <rect x="168" y="52" width="66" height="5" rx="2.5" fill="rgba(255,255,255,0.85)"/>
        <rect x="168" y="64" width="46" height="5" rx="2.5" fill="#F59E0B"/>
        <rect x="282" y="14" width="124" height="127" rx="8" fill="#121620" stroke="rgba(16,185,129,0.28)"/>
        <rect x="294" y="26" width="48" height="6" rx="3" fill="#10B981"/>
        <rect x="294" y="42" width="100" height="36" rx="6" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.35)"/>
        <rect x="302" y="52" width="68" height="5" rx="2.5" fill="#ECFDF5"/>
        <rect x="302" y="63" width="40" height="5" rx="2.5" fill="#34D399"/>
      </svg>`
    },
    {
      id: 'clinic-booking',
      category: 'web',
      service: 'landing',
      theme: 'amber',
      metric: '99 Lighthouse',
      tagAr: 'ويب وحجوزات',
      tagEn: 'Web & Booking',
      titleAr: 'منصة حجز استشارات ومواعيد فورية',
      titleEn: 'Instant Booking & Consultation Portal',
      descAr: 'موقع تعريفي فائق السرعة بنظام حجز ذكي للمواعيد، أكواد تأكيد تلقائية، وربط مباشر برسائل واتساب لتأكيد الحجز في ثوانٍ.',
      descEn: 'Ultra-fast bilingual site with smart slot booking, unique confirmation codes, and direct WhatsApp handoff.',
      tech: ['HTML5/CSS3', 'ES6', 'WhatsApp API', 'SEO'],
      highlightsAr: [
        'تجربة حجز سلسة من الموبايل بدون تسجيل معقد',
        'حفظ السجلات وإمكانية التصدير أو الربط بـ Webhook',
        'أداء ممتاز ودعم كامل للغتين العربية والإنجليزية'
      ],
      highlightsEn: [
        'Frictionless mobile booking without heavy sign-ups',
        'Local storage + optional Webhook integration',
        'Full bilingual AR/EN support and sharp typography'
      ],
      svg: `<svg viewBox="0 0 420 155" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="155" fill="#0B0E14"/>
        <rect x="14" y="14" width="212" height="127" rx="8" fill="#121620" stroke="rgba(255,255,255,0.06)"/>
        <rect x="28" y="28" width="90" height="7" rx="3.5" fill="#F59E0B"/>
        <rect x="28" y="48" width="54" height="22" rx="6" fill="#181E2B"/>
        <rect x="90" y="48" width="54" height="22" rx="6" fill="rgba(16,185,129,0.2)" stroke="#10B981"/>
        <rect x="152" y="48" width="58" height="22" rx="6" fill="#181E2B"/>
        <rect x="28" y="80" width="54" height="22" rx="6" fill="#181E2B"/>
        <rect x="90" y="80" width="54" height="22" rx="6" fill="#181E2B"/>
        <rect x="152" y="80" width="58" height="22" rx="6" fill="#181E2B"/>
        <rect x="28" y="112" width="182" height="16" rx="5" fill="#10B981"/>
        <rect x="238" y="14" width="168" height="127" rx="8" fill="#121620" stroke="rgba(16,185,129,0.32)"/>
        <circle cx="322" cy="54" r="18" fill="rgba(16,185,129,0.16)" stroke="#10B981" stroke-width="2"/>
        <path d="M314 54 L320 60 L331 48" stroke="#34D399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="268" y="84" width="108" height="14" rx="4" fill="#0A0D14" stroke="rgba(16,185,129,0.4)" stroke-dasharray="3 2"/>
        <rect x="268" y="108" width="108" height="18" rx="6" fill="rgba(16,185,129,0.2)"/>
      </svg>`
    }
  ];

  const SLOT_LABELS = {
    ar: { '11:00': '11:00 ص', '13:00': '01:00 م', '16:00': '04:00 م', '19:00': '07:00 م', '21:00': '09:00 م' },
    en: { '11:00': '11:00 AM', '13:00': '01:00 PM', '16:00': '04:00 PM', '19:00': '07:00 PM', '21:00': '09:00 PM' }
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ar[key] || key;
  }

  function showToast(message, type = 'success') {
    const container = $('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3400);
  }

  function readBookings() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage quota errors
    }
    updateBookingsBadge();
  }

  function updateBookingsBadge() {
    const badge = $('myBookingsCount');
    if (badge) badge.textContent = String(readBookings().length);
  }

  function generateRefCode() {
    const year = new Date().getFullYear();
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i += 1) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `AA-${year}-${code}`;
  }

  /* Interactive Hero Cockpit */
  function renderCockpit(mode) {
    const preset = COCKPIT_PRESETS[mode] || COCKPIT_PRESETS.finance;
    activeCockpit = mode in COCKPIT_PRESETS ? mode : 'finance';

    document.querySelectorAll('.cockpit-tab').forEach((btn) => {
      const active = btn.getAttribute('data-cockpit') === activeCockpit;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    $('cockpitMetric1Label').textContent = currentLang === 'ar' ? preset.m1LabelAr : preset.m1LabelEn;
    $('cockpitMetric1').textContent = preset.m1;
    $('cockpitMetric2Label').textContent = currentLang === 'ar' ? preset.m2LabelAr : preset.m2LabelEn;
    $('cockpitMetric2').textContent = preset.m2;

    $('cockpitChart').innerHTML = `
      <svg viewBox="0 0 300 64" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="${preset.path} L300 64 L0 64 Z" fill="${preset.fill}"/>
        <path d="${preset.path}" stroke="${preset.color}" stroke-width="2.4" stroke-linecap="round"/>
      </svg>
    `;

    const rows = currentLang === 'ar' ? preset.rowsAr : preset.rowsEn;
    $('cockpitPipeline').innerHTML = rows.map(([title, sub, dotType, pill]) => `
      <div class="pipeline-row">
        <span class="step-dot step-dot--${dotType}"></span>
        <div class="pipeline-meta">
          <strong>${escapeHtml(title)}</strong>
          <small>${escapeHtml(sub)}</small>
        </div>
        <span class="${dotType === 'active' ? 'pill-active' : 'pill-done'}">${escapeHtml(pill)}</span>
      </div>
    `).join('');
  }

  /* Interactive Scope & Budget Estimator */
  function renderEstimator() {
    const typeInfo = ESTIMATOR_CONFIG.types[estType] || ESTIMATOR_CONFIG.types.dashboard;
    let minEgp = typeInfo.minEgp;
    let maxEgp = typeInfo.maxEgp;
    let minUsd = typeInfo.minUsd;
    let maxUsd = typeInfo.maxUsd;
    let daysMin = typeInfo.daysMin;
    let daysMax = typeInfo.daysMax;
    const summaryParts = [t(typeInfo.key)];

    estAddons.forEach((id) => {
      const addon = ESTIMATOR_CONFIG.addons[id];
      if (!addon) return;
      minEgp += addon.egp;
      maxEgp += addon.egp;
      minUsd += addon.usd;
      maxUsd += addon.usd;
      daysMin += Math.max(1, Math.floor(addon.days * 0.7));
      daysMax += addon.days;
      summaryParts.push(t(addon.key));
    });

    const fmtNum = (n) => n.toLocaleString('en-US');
    $('estPriceOutput').textContent = currentLang === 'ar'
      ? `${fmtNum(minEgp)} – ${fmtNum(maxEgp)} ج.م`
      : `$${fmtNum(minUsd)} – $${fmtNum(maxUsd)}`;

    $('estTimeOutput').textContent = currentLang === 'ar'
      ? `${daysMin} – ${daysMax} يوم`
      : `${daysMin} – ${daysMax} days`;

    $('estSummaryOutput').textContent = summaryParts.join(' + ');
  }

  function renderPortfolio() {
    const grid = $('portfolioGrid');
    if (!grid) return;
    const list = activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

    grid.innerHTML = list.map((p) => `
      <article class="project-card spotlight-card">
        <div class="project-artwork project-artwork--${escapeHtml(p.theme)}">
          <div class="project-artwork-top">
            <span class="project-tag">${escapeHtml(currentLang === 'ar' ? p.tagAr : p.tagEn)}</span>
            <span class="project-metric tabular">${escapeHtml(p.metric)}</span>
          </div>
          ${p.svg}
        </div>
        <div class="project-body">
          <h3>${escapeHtml(currentLang === 'ar' ? p.titleAr : p.titleEn)}</h3>
          <p>${escapeHtml(currentLang === 'ar' ? p.descAr : p.descEn)}</p>
          <div class="tech-chips">
            ${p.tech.map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`).join('')}
          </div>
          <button type="button" class="card-link" data-open-project="${escapeHtml(p.id)}">
            <span>${escapeHtml(t('viewDetails'))}</span>
            <span class="arrow" aria-hidden="true">←</span>
          </button>
        </div>
      </article>
    `).join('');
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && I18N[currentLang][key]) {
        el.textContent = I18N[currentLang][key];
      }
    });

    $('langToggleBtn').textContent = currentLang === 'ar' ? 'EN' : 'عربي';
    $('displayLocation').textContent = currentLang === 'ar' ? cfg.locationAr : cfg.locationEn;
    $('displayHours').textContent = currentLang === 'ar' ? cfg.workingHoursAr : cfg.workingHoursEn;
    $('displayEmail').textContent = cfg.contactEmail;

    $('bookingName').placeholder = currentLang === 'ar' ? 'مثال: أحمد محمد' : 'e.g. Ahmed Mohamed';
    $('bookingNotes').placeholder = currentLang === 'ar'
      ? 'احكي لنا باختصار عن فكرة المشروع، الهدف منه، وأي روابط مرجعية...'
      : 'Briefly tell us about your project idea, goal, and any references...';

    document.querySelectorAll('.slot-btn').forEach((btn) => {
      const val = btn.getAttribute('data-slot');
      if (SLOT_LABELS[currentLang][val]) {
        btn.textContent = SLOT_LABELS[currentLang][val];
      }
    });

    renderCockpit(activeCockpit);
    renderEstimator();
    renderPortfolio();
    if (lastBooking && !$('bookingConfirmation').classList.contains('hidden')) {
      renderBookingConfirmation(lastBooking);
    }
  }

  function openModal(id) {
    const modal = $(id);
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = $(id);
    if (!modal) return;
    modal.classList.remove('is-open');
    if (!document.querySelector('.modal.is-open')) {
      document.body.style.overflow = '';
    }
  }

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    activeProjectService = project.service;
    $('projectModalTitle').textContent = currentLang === 'ar' ? project.titleAr : project.titleEn;
    const highlights = currentLang === 'ar' ? project.highlightsAr : project.highlightsEn;
    $('projectModalBody').innerHTML = `
      <p>${escapeHtml(currentLang === 'ar' ? project.descAr : project.descEn)}</p>
      <div class="tech-chips">
        ${project.tech.map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`).join('')}
      </div>
      <ul class="modal-bullets">
        ${highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
    `;
    openModal('projectModal');
  }

  function renderSavedBookingsModal() {
    const list = readBookings();
    const body = $('bookingsModalBody');
    if (!list.length) {
      body.innerHTML = `<p>${escapeHtml(t('emptyBookings'))}</p>`;
      return;
    }
    body.innerHTML = list.map((b) => `
      <div class="booking-item">
        <div class="booking-item-head">
          <strong>${escapeHtml(b.name)}</strong>
          <span class="status-badge status-badge--green ltr-text tabular">${escapeHtml(b.ref)}</span>
        </div>
        <div>${escapeHtml(b.serviceLabel)} • ${escapeHtml(b.date)} (${escapeHtml(b.slotLabel)})</div>
        <div class="ltr-text">${escapeHtml(b.phone)}</div>
      </div>
    `).join('');
  }

  function scrollToBooking(service, pkg, notes) {
    if (service) $('bookingService').value = service;
    if (pkg) $('bookingPackage').value = pkg;
    if (notes) $('bookingNotes').value = notes;
    $('bookingConfirmation').classList.add('hidden');
    $('bookingForm').classList.remove('hidden');
    $('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => $('bookingName').focus(), 450);
  }

  function buildWhatsappUrl(booking) {
    const phone = String(cfg.whatsappNumber || '201000000000').replace(/\D/g, '');
    const lines = currentLang === 'ar'
      ? [
          `أهلاً فريق ${cfg.shortName}`,
          `قمت بحجز استشارة جديدة عبر الموقع الرسمي:`,
          `• كود الحجز: ${booking.ref}`,
          `• الاسم: ${booking.name}`,
          `• الرقم: ${booking.phone}`,
          `• الخدمة: ${booking.serviceLabel}`,
          `• الباقة: ${booking.packageLabel}`,
          `• الموعد: ${booking.date} الساعة ${booking.slotLabel}`,
          booking.notes ? `• التفاصيل: ${booking.notes}` : ''
        ].filter(Boolean)
      : [
          `Hello ${cfg.shortName} team,`,
          `I just booked a consultation on your official site:`,
          `• Ref: ${booking.ref}`,
          `• Name: ${booking.name}`,
          `• Phone: ${booking.phone}`,
          `• Service: ${booking.serviceLabel}`,
          `• Package: ${booking.packageLabel}`,
          `• Slot: ${booking.date} at ${booking.slotLabel}`,
          booking.notes ? `• Details: ${booking.notes}` : ''
        ].filter(Boolean);
    return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function renderBookingConfirmation(booking) {
    $('confirmRefCode').textContent = booking.ref;
    $('confirmSummary').innerHTML = `
      <div><strong>${currentLang === 'ar' ? 'الاسم:' : 'Name:'}</strong> ${escapeHtml(booking.name)}</div>
      <div><strong>${currentLang === 'ar' ? 'الخدمة:' : 'Service:'}</strong> ${escapeHtml(booking.serviceLabel)}</div>
      <div><strong>${currentLang === 'ar' ? 'الباقة:' : 'Package:'}</strong> ${escapeHtml(booking.packageLabel)}</div>
      <div><strong>${currentLang === 'ar' ? 'الموعد:' : 'Date & Time:'}</strong> ${escapeHtml(booking.date)} — ${escapeHtml(booking.slotLabel)}</div>
    `;
    $('confirmWhatsappBtn').setAttribute('href', buildWhatsappUrl(booking));
  }

  function setDefaultDate() {
    const input = $('bookingDate');
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    input.min = fmt(today);
    input.value = fmt(tomorrow);
  }

  async function submitBookingForm(event) {
    event.preventDefault();
    const errBox = $('bookingError');
    errBox.classList.add('hidden');
    errBox.textContent = '';

    const name = $('bookingName').value.trim();
    const phone = $('bookingPhone').value.trim();
    const email = $('bookingEmail').value.trim();
    const serviceSel = $('bookingService');
    const pkgSel = $('bookingPackage');
    const date = $('bookingDate').value;
    const slot = $('bookingSlot').value;
    const notes = $('bookingNotes').value.trim();

    if (name.length < 2) {
      errBox.textContent = currentLang === 'ar' ? 'يرجى كتابة الاسم بالكامل.' : 'Please enter your full name.';
      errBox.classList.remove('hidden');
      $('bookingName').focus();
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      errBox.textContent = currentLang === 'ar' ? 'يرجى إدخال رقم هاتف أو واتساب صحيح.' : 'Please enter a valid phone or WhatsApp number.';
      errBox.classList.remove('hidden');
      $('bookingPhone').focus();
      return;
    }

    if (!date || !slot) {
      errBox.textContent = currentLang === 'ar' ? 'يرجى اختيار التاريخ والتوقيت المناسب.' : 'Please select a date and time slot.';
      errBox.classList.remove('hidden');
      return;
    }

    const booking = {
      ref: generateRefCode(),
      name,
      phone,
      email,
      service: serviceSel.value,
      serviceLabel: serviceSel.options[serviceSel.selectedIndex].textContent,
      package: pkgSel.value,
      packageLabel: pkgSel.options[pkgSel.selectedIndex].textContent,
      date,
      slot,
      slotLabel: (SLOT_LABELS[currentLang] && SLOT_LABELS[currentLang][slot]) || slot,
      notes,
      createdAt: new Date().toISOString()
    };

    const existing = readBookings();
    existing.unshift(booking);
    saveBookings(existing);

    // Send live to CEO Command Center API (same-origin locally/on Cloudflare, or Cloudflare Worker from GitHub Pages)
    try {
      const isLocal = window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
      const apiBase = isLocal ? '' : String(cfg.apiBaseUrl || '').replace(/\/+$/, '');
      await fetch(`${apiBase}/api/public/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking)
      });
    } catch {
      // static hosting fallback keeps localStorage + WhatsApp intact
    }

    if (cfg.webhookUrl) {
      try {
        await fetch(cfg.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(booking)
        });
      } catch {
        // booking stays saved locally & ready for WhatsApp
      }
    }

    lastBooking = booking;
    renderBookingConfirmation(booking);
    $('bookingForm').classList.add('hidden');
    $('bookingConfirmation').classList.remove('hidden');
    showToast(currentLang === 'ar' ? 'تم تسجيل حجزك بنجاح!' : 'Booking confirmed!');
  }

  function exportBookingsJson() {
    const list = readBookings();
    const blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `devaa-bookings-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(currentLang === 'ar' ? 'تم تصدير سجل الحجوزات.' : 'Bookings exported.', 'info');
  }

  /* Lightweight Hero Constellation Canvas */
  function initHeroCanvas() {
    const canvas = $('heroCanvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const nodes = [];
    const nodeCount = window.innerWidth < 760 ? 20 : 42;
    const linkDist = window.innerWidth < 760 ? 110 : 145;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;
    }

    resize();
    for (let i = 0; i < nodeCount; i += 1) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.9
      });
    }

    function tick() {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(52, 211, 153, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('beforeunload', () => window.cancelAnimationFrame(rafId), { once: true });
  }

  /* Scroll Progress & Staggered Reveal */
  function initScrollFX() {
    const bar = $('scrollProgress');
    function updateProgress() {
      if (!bar) return;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
      bar.style.width = `${Math.min(100, (window.scrollY / max) * 100).toFixed(1)}%`;
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    document.documentElement.classList.add('js-ready');
    const targets = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    targets.forEach((el) => observer.observe(el));
    // Ensure above-the-fold hero is always crisp immediately
    document.querySelectorAll('.hero [data-reveal]').forEach((el) => el.classList.add('is-visible'));
  }

  /* Cursor-Tracking Spotlight Sheen */
  function initSpotlight() {
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`);
      card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`);
    }, { passive: true });
  }

  function bindEvents() {
    $('langToggleBtn').addEventListener('click', () => {
      applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });

    $('mobileNavBtn').addEventListener('click', () => {
      const nav = $('mainNav');
      const open = nav.classList.toggle('is-open');
      $('mobileNavBtn').setAttribute('aria-expanded', String(open));
    });

    $('mainNav').addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        $('mainNav').classList.remove('is-open');
        $('mobileNavBtn').setAttribute('aria-expanded', 'false');
      }
    });

    document.querySelectorAll('.cockpit-tab').forEach((tab) => {
      tab.addEventListener('click', () => renderCockpit(tab.getAttribute('data-cockpit')));
    });

    $('cockpitBookBtn').addEventListener('click', () => {
      const preset = COCKPIT_PRESETS[activeCockpit] || COCKPIT_PRESETS.finance;
      scrollToBooking(preset.service, null, null);
    });

    document.querySelectorAll('.est-type-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        estType = btn.getAttribute('data-est-type') || 'dashboard';
        document.querySelectorAll('.est-type-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderEstimator();
      });
    });

    document.querySelectorAll('.est-addon-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-est-addon');
        if (!key) return;
        if (estAddons.has(key)) {
          estAddons.delete(key);
          btn.classList.remove('is-active');
        } else {
          estAddons.add(key);
          btn.classList.add('is-active');
        }
        renderEstimator();
      });
    });

    $('applyEstimateBtn').addEventListener('click', () => {
      const info = ESTIMATOR_CONFIG.types[estType] || ESTIMATOR_CONFIG.types.dashboard;
      const noteText = currentLang === 'ar'
        ? `التقدير المختار من الحاسبة:\n• النطاق: ${$('estSummaryOutput').textContent}\n• الميزانية التقديرية: ${$('estPriceOutput').textContent}\n• المدة المتوقعة: ${$('estTimeOutput').textContent}`
        : `Selected Estimator Scope:\n• Scope: ${$('estSummaryOutput').textContent}\n• Estimate: ${$('estPriceOutput').textContent}\n• Timeline: ${$('estTimeOutput').textContent}`;
      scrollToBooking(info.service, info.pkg, noteText);
      showToast(currentLang === 'ar' ? 'تم نقل التقدير لنموذج الحجز!' : 'Estimate applied to booking form!');
    });

    document.querySelectorAll('[data-book-service]').forEach((btn) => {
      btn.addEventListener('click', () => scrollToBooking(btn.getAttribute('data-book-service'), null, null));
    });

    document.querySelectorAll('[data-book-package]').forEach((btn) => {
      btn.addEventListener('click', () => scrollToBooking(null, btn.getAttribute('data-book-package'), null));
    });

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderPortfolio();
      });
    });

    $('portfolioGrid').addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-project]');
      if (trigger) openProjectModal(trigger.getAttribute('data-open-project'));
    });

    $('modalBookSimilarBtn').addEventListener('click', () => {
      closeModal('projectModal');
      scrollToBooking(activeProjectService, null, null);
    });

    $('myBookingsBtn').addEventListener('click', () => {
      renderSavedBookingsModal();
      openModal('bookingsModal');
    });

    $('exportBookingsBtn').addEventListener('click', exportBookingsJson);

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.getAttribute('data-close-modal')));
    });

    $('slotsGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('.slot-btn');
      if (!btn) return;
      $('bookingSlot').value = btn.getAttribute('data-slot');
      document.querySelectorAll('.slot-btn').forEach((b) => b.classList.toggle('is-selected', b === btn));
    });

    $('bookingForm').addEventListener('submit', submitBookingForm);

    $('confirmCopyBtn').addEventListener('click', async () => {
      const code = $('confirmRefCode').textContent;
      try {
        await navigator.clipboard.writeText(code);
        showToast(currentLang === 'ar' ? 'تم نسخ كود الحجز.' : 'Reference code copied.');
      } catch {
        showToast(code, 'info');
      }
    });

    $('bookAnotherBtn').addEventListener('click', () => {
      $('bookingForm').reset();
      setDefaultDate();
      $('bookingSlot').value = '19:00';
      document.querySelectorAll('.slot-btn').forEach((b) => b.classList.toggle('is-selected', b.getAttribute('data-slot') === '19:00'));
      $('bookingConfirmation').classList.add('hidden');
      $('bookingForm').classList.remove('hidden');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal.is-open').forEach((m) => closeModal(m.id));
        $('mainNav').classList.remove('is-open');
      }
    });
  }

  $('footerYear').textContent = String(new Date().getFullYear());
  setDefaultDate();
  updateBookingsBadge();
  applyLanguage('ar');
  bindEvents();
  initScrollFX();
  initSpotlight();
  initHeroCanvas();
})();
