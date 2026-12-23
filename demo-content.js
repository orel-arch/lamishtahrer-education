/*
 * תוכן הדגמה לקטלוגים (ציוד, קורסים, הטבות), כדי שצוות הפיתוח יראה איך עמודי הנושאים נראים מלאים.
 * כל רשומה מסומנת demo: 'yes' ומוצגת עם התגית "נתוני הדגמה בלבד".
 * כללים:
 * - קישורים אמיתיים בלבד: אתרי השותפים הרשמיים, וקישורי אמזון עם תגית השותפים של למשתחרר (lamishtahrer-20).
 * - אין מחירים, אחוזי הנחה או קודי קופון. הטבה אמיתית נכנסת רק אחרי הסכם חתום.
 * - למוצרים אין תמונה. הכרטיס מציג אייקון עד שתהיה תמונת מוצר מאושרת.
 * לפני עלייה לאוויר: למחוק את הקובץ ואת השורה שלו ב־index.html, ולהזין תוכן אמיתי בניהול.
 * מלגות לא נמצאות כאן: מאגר המלגות נבנה מהמלגות האמיתיות שב־tools-data.js (עם מקור ותאריך בדיקה).
 */
window.EDUCATION_DEMO = (() => {
 const amazon = q => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=lamishtahrer-20`;
 const reviewed = '2026-12-23';
 const product = (id, category, name, description, audience, url) => ({ id, name, description, category, url, audience, image: '', partnerId: '', reviewed, source: '', demo: 'yes', status: 'published', seoTitle: '', metaDescription: '' });
 const course = (id, category, name, description, provider, audience, mode, url) => ({ id, name, description, category, url, provider, audience, mode, partnerId: '', verified: 'no', price: '', duration: '', offer: '', reviewed, source: url, demo: 'yes', status: 'published', seoTitle: '', metaDescription: '' });
 const benefit = (id, name, description, provider, url, featured) => ({ id, name, description, category: 'all-benefits', url, provider, terms: 'התנאים והקוד יפורסמו כאן אחרי חתימת הסכם עם השותף.', expires: '', featured, partnerId: '', reviewed, source: '', demo: 'yes', status: 'published', seoTitle: '', metaDescription: '' });
 return {
  products: [
   product('demo-laptop', 'computers', 'מחשב נייד ללימודים', 'מחשב שמחזיק סוללה ליום שלם בקמפוס ומריץ את מערכות המוסד.', 'לכל סטודנט. בתחומים כמו הנדסה ומדעי המחשב כדאי לבדוק את המפרט שהחוג ממליץ עליו.', amazon('student laptop')),
   product('demo-tablet', 'computers', 'טאבלט עם עט לסיכומים', 'לסיכום בכתב יד ולסימון על מצגות של הקורס.', 'למי שאוהב לסכם בכתב יד. לא חובה.', amazon('tablet with stylus')),
   product('demo-mouse', 'accessories', 'עכבר אלחוטי', 'נוח יותר ממשטח המגע בעבודה ארוכה על מטלות.', 'למי שעובד הרבה שעות מול המחשב.', amazon('wireless mouse')),
   product('demo-stand', 'accessories', 'מעמד למחשב נייד', 'מגביה את המסך לגובה העיניים בבית ובספרייה.', 'למי שלומד שעות ארוכות ליד שולחן.', amazon('laptop stand')),
   product('demo-cables', 'accessories', 'מארגן כבלים', 'שומר על המטען, הכבלים והאוזניות במקום אחד בתיק.', 'לכל מי שסוחב מחשב כל יום.', 'https://www.amazon.com/dp/B0924H4XB9?tag=lamishtahrer-20'),
   product('demo-calculator', 'calculators', 'מחשבון מדעי', 'לקורסים כמותיים. קונים אחרי שהמרצה מפרסם איזה דגם מותר בבחינה.', 'הנדסה, כלכלה, מדעים וסטטיסטיקה.', amazon('scientific calculator')),
   product('demo-notebooks', 'stationery', 'מחברות A4 ספירלה', 'למי שמסכם על נייר. מחליטים על שיטה אחרי השבוע הראשון.', 'לכל סטודנט שמסכם בכתב יד.', amazon('A4 spiral notebook')),
   product('demo-highlighters', 'stationery', 'מרקרים ועטים', 'לסימון בחוברות קורס ובמאמרים.', 'לכל סטודנט.', amazon('highlighters pens set')),
   product('demo-backpack', 'bags', 'תיק גב למחשב', 'תא מרופד למחשב ומקום לבקבוק ולמחברות.', 'לכל מי שמגיע לקמפוס עם מחשב.', amazon('laptop backpack')),
   product('demo-sleeve', 'bags', 'שרוול מגן למחשב', 'שכבת הגנה נוספת למחשב בתוך התיק.', 'למי שכבר יש לו תיק ורוצה להגן על המחשב.', amazon('laptop sleeve')),
   product('demo-headset', 'audio', 'אוזניות עם מיקרופון', 'לשיעורים בזום, להקלטות ולעבודה בקבוצות מרחוק.', 'לכל סטודנט.', amazon('headphones with microphone')),
   product('demo-powerbank', 'audio', 'מטען נייד', 'ליום ארוך בקמפוס כשאין שקע ליד המושב.', 'למי שנמצא בקמפוס יום שלם.', 'https://www.amazon.com/dp/B0CXDXP8VR?tag=lamishtahrer-20')
  ],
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
   benefit('demo-benefit-meitav', 'הטבה בחיסכון, מיטב', 'מקום להטבה למשתחררים במוצרי החיסכון.', 'מיטב', 'https://www.meitav.co.il/provident_pension/provident_invest', 'no'),
   benefit('demo-benefit-gear', 'ציוד ללימודים דרך אמזון', 'מחשבים, אביזרים ותיקים בקישורי השותפים של למשתחרר.', 'אמזון', amazon('student laptop backpack'), 'yes')
  ]
 };
})();
