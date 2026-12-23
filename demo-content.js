/*
 * תוכן הדגמה לקטלוגים (קורסים והטבות), כדי שצוות הפיתוח יראה איך עמודי הנושאים נראים מלאים.
 * כל רשומה מסומנת demo: 'yes' ומוצגת עם התגית "נתוני הדגמה בלבד".
 * כללים:
 * - קישורים אמיתיים בלבד: אתרי השותפים הרשמיים.
 * - אין מחירים, אחוזי הנחה או קודי קופון. הטבה אמיתית נכנסת רק אחרי הסכם חתום.
 * לפני עלייה לאוויר: למחוק את הקובץ ואת השורה שלו ב־index.html, ולהזין תוכן אמיתי בניהול.
 * מלגות לא נמצאות כאן: מאגר המלגות נבנה מהמלגות האמיתיות שב־tools-data.js (עם מקור ותאריך בדיקה).
 */
window.EDUCATION_DEMO = (() => {
 const reviewed = '2026-12-23';
 const course = (id, category, name, description, provider, audience, mode, url) => ({ id, name, description, category, url, provider, audience, mode, partnerId: '', verified: 'no', price: '', duration: '', offer: '', reviewed, source: url, demo: 'yes', status: 'published', seoTitle: '', metaDescription: '' });
 const benefit = (id, name, description, provider, url, featured) => ({ id, name, description, category: 'all-benefits', url, provider, terms: 'התנאים והקוד יפורסמו כאן אחרי חתימת הסכם עם השותף.', expires: '', featured, partnerId: '', reviewed, source: '', demo: 'yes', status: 'published', seoTitle: '', metaDescription: '' });
 return {
  courses: [
   course('demo-geva-psycho', 'psychometric', 'קורס הכנה לפסיכומטרי, יואל גבע', 'קורסי הכנה לפסיכומטרי בכיתה ובאונליין, לפי האתר הרשמי.', 'יואל גבע', 'מי שמתכונן למבחן הפסיכומטרי', 'כיתה או אונליין, לפי האתר', 'https://www.geva.co.il/'),
   course('demo-kidum-psycho', 'psychometric', 'קורס הכנה לפסיכומטרי, קידום', 'קורסי הכנה לפסיכומטרי במסלולים שונים, לפי האתר הרשמי.', 'קידום', 'מי שמתכונן למבחן הפסיכומטרי', 'כיתה או אונליין, לפי האתר', 'https://kidum.com/'),
   course('demo-geva-amiranet', 'amiranet', 'הכנה לאמירנט, יואל גבע', 'הכנה למבחן האנגלית אמירנט, לפי האתר הרשמי.', 'יואל גבע', 'מי שצריך לשפר רמת אנגלית לתואר', 'לפי האתר', 'https://www.geva.co.il/'),
   course('demo-kidum-amiranet', 'amiranet', 'הכנה לאמירנט, קידום', 'הכנה למבחן האנגלית אמירנט, לפי האתר הרשמי.', 'קידום', 'מי שצריך לשפר רמת אנגלית לתואר', 'לפי האתר', 'https://kidum.com/'),
   course('demo-geva-bagrut', 'bagrut', 'השלמת ושיפור בגרויות, יואל גבע', 'הכנה לבחינות בגרות, לפי האתר הרשמי.', 'יואל גבע', 'מי שחסרות לו יחידות או ציון', 'לפי האתר', 'https://www.geva.co.il/'),
   course('demo-altshuler', 'finance', 'חיסכון והשקעה, אלטשולר שחם', 'מסלולי חיסכון והשקעה, למשל קופת גמל להשקעה. המידע כללי ואינו ייעוץ השקעות.', 'אלטשולר שחם', 'מי שנשאר לו כסף מהמענק או מהפיקדון', 'באתר החברה', 'https://www.as-invest.co.il/'),
   course('demo-meitav', 'finance', 'קופת גמל להשקעה, מיטב', 'קופת גמל להשקעה במסלולים שונים. המידע כללי ואינו ייעוץ השקעות.', 'מיטב', 'מי שנשאר לו כסף מהמענק או מהפיקדון', 'באתר החברה', 'https://www.meitav.co.il/provident_pension/provident_invest')
  ],
  benefits: [
   benefit('demo-benefit-geva', 'הטבה בקורס פסיכומטרי, יואל גבע', 'מקום להטבה למשתחררים בקורסי ההכנה.', 'יואל גבע', 'https://www.geva.co.il/', 'yes'),
   benefit('demo-benefit-kidum', 'הטבה בקורס פסיכומטרי, קידום', 'מקום להטבה למשתחררים בקורסי ההכנה.', 'קידום', 'https://kidum.com/', 'yes'),
   benefit('demo-benefit-altshuler', 'הטבה בחיסכון, אלטשולר שחם', 'מקום להטבה למשתחררים במוצרי החיסכון.', 'אלטשולר שחם', 'https://www.as-invest.co.il/', 'no'),
   benefit('demo-benefit-meitav', 'הטבה בחיסכון, מיטב', 'מקום להטבה למשתחררים במוצרי החיסכון.', 'מיטב', 'https://www.meitav.co.il/provident_pension/provident_invest', 'no')
  ]
 };
})();
