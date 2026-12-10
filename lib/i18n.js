export const locales = ['en', 'ar'];
export const defaultLocale = 'en';

export const dict = {
  en: {
    dir: 'ltr', brand: 'QAHWA', tagline: 'Coffee and gear, ground to your order',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { shop: 'Shop', about: 'About', cart: 'Cart', admin: 'Admin' },
    hero: { kicker: 'Roasted weekly, ground to order', title: 'Coffee worth the ritual', sub: 'Single-origin beans, a house blend for every day, and the brewers that make them taste right. Order online, pay by transfer, and we confirm your order by hand.', cta: 'Shop the coffee' },
    search: { label: 'Search the shop', placeholder: 'Search beans, brewers or gear', button: 'Search' },
    filters: { all: 'All', categories: 'Sections', results: 'items' },
    product: { add: 'Add to cart', added: 'Added', stock: 'In stock', out: 'Out of stock', specs: 'Details', back: 'Back to the shop', qty: 'Quantity' },
    cart: { title: 'Your cart', empty: 'Your cart is empty.', remove: 'Remove', total: 'Total', checkout: 'Continue to checkout', continue: 'Keep shopping', items: 'items' },
    checkout: { title: 'Checkout', intro: 'This is a manual checkout. No card is charged and no payment gateway is used.', name: 'Full name', phone: 'Phone number', address: 'Address', city: 'City', note: 'Order note (optional)', submit: 'Place the order', payTitle: 'How to pay', payBody: 'Transfer the total to Vodafone Cash or InstaPay on 01203151804, then enter the transfer reference below. Your order is confirmed by hand once the transfer is checked.', ref: 'Transfer reference', demo: 'Manual checkout: no card is charged and no gateway is used. Your contact details go to Ahmed privately on WhatsApp and are not saved on this site.', waTitle: 'Send your details on WhatsApp', waBody: 'Your name, phone and address are not saved on this site. They go to Ahmed privately on WhatsApp, with your order number, items and total.', waBtn: 'Send the order on WhatsApp', waOrder: 'See the order page' },
    order: { title: 'Order received', body: 'Save your order number. We will confirm the transfer and pack your gear.', number: 'Order number', status: 'Status', pending: 'Waiting for the transfer', paid: 'Paid', fulfilled: 'Fulfilled', contact: 'Questions? Call or message 01203151804.' },
    about: { title: 'About QAHWA', p1: 'QAHWA is a small coffee roastery built as a complete storefront: a searchable catalogue, item pages, a cart, a manual-transfer checkout and an admin area.', p2: 'Every order is confirmed by hand. Payment is by transfer to the number below, never by card.', built: 'Built and maintained by', contact: 'Contact and orders' },
    footer: { rights: 'All rights reserved', made: 'Built with Next.js and hosted free on Vercel.' },
    admin: { title: 'Admin', login: 'Sign in', email: 'Owner email', password: 'Password', products: 'Items', orders: 'Orders', add: 'Add item', save: 'Save', remove: 'Delete', logout: 'Sign out', markPaid: 'Mark paid', markFulfilled: 'Mark fulfilled', qty: 'Qty', total: 'Total', status: 'Status', ref: 'Reference' },
  },
  ar: {
    dir: 'rtl', brand: 'قهوة', tagline: 'قهوة وأدوات، وبنطحن على طلبك',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { shop: 'المتجر', about: 'عن قهوة', cart: 'السلة', admin: 'الإدارة' },
    hero: { kicker: 'بن محمّص أسبوعيًا وبنطحن على طلبك', title: 'قهوة تستاهل الطقس', sub: 'بن سينجل أوريجين وخلطة يومية وأدوات التقطير اللي بتطلع الطعم صح. اطلب أونلاين، ادفع بتحويل، وإحنا نأكد الطلب بإيدينا.', cta: 'اتفرج على القهوة' },
    search: { label: 'ابحث في المتجر', placeholder: 'ابحث في البن أو الأدوات', button: 'بحث' },
    filters: { all: 'الكل', categories: 'الأقسام', results: 'منتج' },
    product: { add: 'أضف للسلة', added: 'تمت الإضافة', stock: 'متوفر', out: 'غير متوفر', specs: 'التفاصيل', back: 'رجوع للمتجر', qty: 'الكمية' },
    cart: { title: 'سلة الشراء', empty: 'السلة فاضية.', remove: 'إزالة', total: 'الإجمالي', checkout: 'إتمام الطلب', continue: 'كمل تسوق', items: 'منتج' },
    checkout: { title: 'إتمام الطلب', intro: 'الدفع هنا يدوي. مفيش خصم من كارت ومفيش بوابة دفع.', name: 'الاسم بالكامل', phone: 'رقم الموبايل', address: 'العنوان', city: 'المدينة', note: 'ملاحظة على الطلب (اختياري)', submit: 'تأكيد الطلب', payTitle: 'طريقة الدفع', payBody: 'حوّل الإجمالي على فودافون كاش أو إنستاباي على 01203151804، وبعدها اكتب رقم عملية التحويل تحت. الطلب يتأكد يدويًا بعد مراجعة التحويل.', ref: 'رقم عملية التحويل', demo: 'دفع يدوي: مفيش خصم من كارت ومفيش بوابة دفع. بيانات تواصلك بتتبعت لأحمد على واتساب ومش بتتسجل على الموقع.', waTitle: 'ابعت بياناتك على واتساب', waBody: 'اسمك وتليفونك وعنوانك مش بيتسجلوا على الموقع. بيتبعتوا لأحمد على واتساب مع رقم الطلب والمنتجات والإجمالي.', waBtn: 'ابعت الطلب على واتساب', waOrder: 'صفحة الطلب' },
    order: { title: 'وصلنا طلبك', body: 'احتفظ برقم الطلب. هنراجع التحويل ونجهز الأدوات.', number: 'رقم الطلب', status: 'الحالة', pending: 'في انتظار التحويل', paid: 'تم الدفع', fulfilled: 'تم التسليم', contact: 'أي استفسار؟ اتصل أو ابعت على 01203151804.' },
    about: { title: 'عن قهوة', p1: 'قهوة محمصة صغيرة مبنية كمتجر كامل: كتالوج فيه بحث، صفحات منتجات، سلة، دفع بتحويل، وإدارة.', p2: 'كل طلب يتأكد يدويًا. الدفع بتحويل على الرقم اللي تحت، مش بكارت.', built: 'من صنع', contact: 'التواصل والطلبات' },
    footer: { rights: 'كل الحقوق محفوظة', made: 'مبني بـ Next.js ومستضاف مجانًا على Vercel.' },
    admin: { title: 'الإدارة', login: 'دخول', email: 'إيميل المالك', password: 'كلمة السر', products: 'المنتجات', orders: 'الطلبات', add: 'إضافة منتج', save: 'حفظ', remove: 'حذف', logout: 'خروج', markPaid: 'تم الدفع', markFulfilled: 'تم التسليم', qty: 'الكمية', total: 'الإجمالي', status: 'الحالة', ref: 'التحويل' },
  },
};

export const categories = [
  { id: 'beans', en: 'Beans', ar: 'بن' },
  { id: 'brew', en: 'Brewers', ar: 'أدوات تحضير' },
  { id: 'gear', en: 'Gear', ar: 'معدات' },
  { id: 'cups', en: 'Cups', ar: 'أكواب' },
];

export const t = (locale) => dict[locale] || dict.en;
export const catName = (id, locale) => { const c = categories.find((x) => x.id === id); return c ? c[locale] || c.en : id; };
export const money = (n, locale) => new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG', { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 }).format(n);
