/*
 * מבנה האתר של חטיבת הלימודים: תחנות, שותפים, ימים פתוחים, מילון מונחים וכלים בתכנון.
 * הצוות יכול לעדכן כאן תוכן בלי לגעת בקוד התצוגה (site.js).
 * כללים: קישורים אמיתיים בלבד. הטבה של שותף מוצגת רק אחרי הסכם חתום (offer ריק = מקום שמור).
 */
window.SITE_DATA = {
 checked: '2026-12-17',

 // ---------- חמש התחנות במסע ----------
 // tools[].status: live = עובד בסקיצה, new = נבנה בגרסה הזו, planned = אפיון בלבד (עמוד /planned/<id>)
 stations: [
  {
   id: 'direction', photo: 'photo-library.png', num: 1, name: 'מוצאים כיוון', icon: 'compass',
   lead: 'עוד לא יודעים מה ללמוד? מתחילים ממה שמעניין אתכם, ומגיעים לשלושה כיוונים עם הסבר.',
   tools: [
    { title: 'מה מתאים לי ללמוד?', desc: 'שאלון של 5 שאלות שמחזיר עד שלושה כיווני לימוד.', path: '/tools/study-direction', status: 'live' },
    { title: 'כל כיווני הלימוד', desc: 'כבר יודעים מה מעניין אתכם? משווים בין כיוונים.', path: '/tools/study-direction?view=all', status: 'live' }
   ],
   guides: ['choose', 'popular50', 'noDirection']
  },
  {
   id: 'admissions', photo: 'photo-campus.png', num: 2, name: 'בודקים קבלה', icon: 'search',
   lead: 'מה דורשים ממך בכל אוניברסיטה, כמה חסר בפסיכומטרי ומה הצעד הבא.',
   tools: [
    { title: 'תנאי קבלה לתואר', desc: 'דרישות של 6 אוניברסיטאות עם מקור ותאריך בדיקה.', path: '/tools/admissions', status: 'live' },
    { title: 'ימים פתוחים', desc: 'הימים הפתוחים הקרובים, עם הוספה ליומן.', path: '/open-days', status: 'new' },
    { title: 'מילון מונחים', desc: 'סכם, אמירנט, ציון התאמה ועוד, במילים פשוטות.', path: '/glossary', status: 'new' },
    { title: 'מחשבון ממוצע בגרות', desc: 'ממוצע לפי השיטה של כל מוסד.', path: '/planned/bagrut', status: 'planned' }
   ],
   guides: ['ba', 'popular50']
  },
  {
   id: 'money', photo: 'photo-scholarships.jpg', num: 3, name: 'מסדרים כסף', icon: 'coins',
   lead: 'פיקדון, מלגות וחיסכון: כמה מהתואר כבר מכוסה, ומה עושים עם מה שנשאר.',
   tools: [
    { title: 'כמה מהתואר מכוסה?', desc: 'פיקדון ומלגת ממדים מול שכר הלימוד, שנה אחרי שנה.', path: '/money/coverage', status: 'new' },
    { title: 'אילו מלגות כדאי לי לבדוק?', desc: 'מאתר מלגות עם מקור, מועדים ומסמכים להגשה.', path: '/scholarships/finder', status: 'live' },
    { title: 'חיסכון והשקעה של המענק והפיקדון', desc: 'מה אפשר לעשות עם הכסף שלא הולך ללימודים.', path: '/money/savings', status: 'new' },
    { title: 'מחשבון תקציב סטודנט', desc: 'הוצאות והכנסות לשנה שלמה.', path: '/tools/budget', status: 'live' },
    { title: 'הטבות לימודים למילואים', desc: 'הטבות ומלגות לפי ימי מילואים.', path: '/planned/reserve', status: 'planned' }
   ],
   guides: ['scholarships', 'finance', 'investing']
  },
  {
   id: 'prep', photo: 'photo-exam-prep.png', num: 4, name: 'מתכוננים', icon: 'book',
   lead: 'פסיכומטרי, אנגלית, שפות ובגרויות: מה צריך בשביל התואר שבחרתם, ואיפה לומדים.',
   tools: [
    { title: 'פסיכומטרי', desc: 'קורסי הכנה של השותפים שלנו.', path: '/preparation/psychometric', status: 'live' },
    { title: 'אנגלית וספרדית', desc: 'אמירנט, פטור באנגלית ולימוד שפות.', path: '/prep/languages', status: 'new' },
    { title: 'השלמת ושיפור בגרויות', desc: 'כשחסרות יחידות או ציון.', path: '/preparation/bagrut', status: 'live' },
    { title: 'השוואת מכינות קדם־אקדמיות', desc: 'מכינות לפי עיר, משך ומימון.', path: '/planned/mechina', status: 'planned' }
   ],
   guides: ['psychometric', 'mechina']
  },
  {
   id: 'ready', photo: 'photo-study-group.png', num: 5, name: 'מגיעים מוכנים', icon: 'backpack',
   lead: 'מה לקנות, מה לסדר ומתי: מגיעים ליום הראשון בלי הפתעות.',
   tools: [
    { title: 'מה באמת צריך לקנות?', desc: 'צ׳קליסט ציוד לפי תחום.', path: '/equipment/start-list', status: 'live' },
    { title: 'צ׳קליסט לקראת הלימודים', desc: 'שמונה צעדים מההחלטה ועד היום הראשון.', path: '/tools/checklist', status: 'live' },
    { title: 'לוח זמנים לאחור', desc: 'בוחרים מתי מתחילים, ומקבלים את כל המועדים.', path: '/planned/timeline', status: 'planned' }
   ],
   guides: ['certificate']
  }
 ],

 // ---------- התפריט הראשי (לפי הסקיצה של המנהל, 23.12.2026) ----------
 // במחשב: מעבר עכבר על הלשוניות פותח את כל העמודות. במובייל: כל לשונית נפתחת בנפרד.
 menu: [
  { name: 'הכנה לתואר', path: '/preparation', items: [['/preparation/psychometric', 'פסיכומטרי'], ['/preparation/amiranet', 'אמירנט'], ['/preparation/bagrut', 'שיפור והשלמת בגרויות']] },
  { name: 'ציוד', path: '/equipment', items: [['/equipment/computers-tablets', 'מחשבים וטאבלטים'], ['/equipment/computer-accessories', 'אביזרי מחשב'], ['/equipment/calculators', 'מחשבונים וציוד מקצועי'], ['/equipment/stationery', 'מחברות וכלי כתיבה'], ['/equipment/bags', 'תיקים וארגון'], ['/equipment/headphones-charging', 'אוזניות וטעינה']] },
  { name: 'הכשרות וקורסים מקצועיים', path: '/courses', items: [['/courses/languages', 'שפות'], ['/money/savings', 'השקעות והפניות לקופות']] },
  { name: 'מלגות', path: '/scholarships', items: [['/scholarships/finder', 'מאתר המלגות'], ['/scholarships/finder?focus=perach', 'פר״ח'], ['/scholarships/finder?focus=impact', 'אימפקט']] },
  { name: 'כלים', path: '/tools', items: [['/tools/admissions', 'מחשבון דרישות לתואר'], ['/tools', 'כלים נוספים']] },
  { name: 'הטבות', path: '/benefits', items: [['/benefits/all', 'כל ההטבות'], ['/partners', 'השותפים שלנו']] }
 ],
 menuFooter: ['/tools/checklist', 'צ׳קליסט לקראת הלימודים'],

 // ---------- תמונות ----------
 // כל התמונות נלקחו מהאתר הראשי (lamishtahrer.co.il/wp-content/uploads) ונשמרו ב־assets/.
 // לפני עלייה לאוויר: לוודא שרישיון התמונה מכסה גם את אתר הלימודים, או להחליף בצילום מקורי.
 photos: {
  'hero-beret.png': { alt: 'בחור צעיר זורק כומתה צבאית באוויר', source: '2026/04 (עמוד הבית של האתר הראשי)' },
  'photo-library.png': { alt: 'סטודנט מעיין בספר בין מדפי ספרייה', source: '2024/11/New-Student.png' },
  'photo-campus.png': { alt: 'מבואה של קמפוס עם סטודנטים על המדרגות', source: '2024/11/Before-Acadamy.png' },
  'photo-scholarships.jpg': { alt: 'צנצנת מטבעות וכובע סיום על ערימת ספרים', source: '2025/02/scholarships.jpeg' },
  'photo-exam-prep.png': { alt: 'סטודנטים מתרגלים מבחן ליד מחשב נייד', source: '2024/11/Study-for-a-test.png' },
  'photo-study-group.png': { alt: 'שני סטודנטים לומדים יחד ליד שולחן עם ספרים', source: '2024/11/A-student-studies.png' },
  'photo-graduation.jpg': { alt: 'בוגרים זורקים כובעי סיום לשמיים', source: '2025/02/Degree-completion.jpeg' }
 },

 // ---------- מחשבון "כמה מהתואר מכוסה" ----------
 // לפי עמוד המלגה באתר האגף (נבדק 22.11.2026): עד 85% משכר הלימוד, עד 10,372.55 ₪ בשנה בתשפ"ז,
 // 3 שנות מימון (4 בהנדסה, ברפואה ובאדריכלות). בשנה האחרונה יש השלמה עד 100% שהמחשבון לא מחשב.
 coverage: {
  mimadim: { pct: 0.85, cap: 10372.55, year: 'תשפ"ז', yearsRegular: 3, yearsLong: 4, url: 'https://www.hachvana.mod.gov.il/MainEducation/HachvanaScholarship/Pages/UniformToStudies.aspx', checked: '2026-11-22' },
  depositCalculatorUrl: 'https://www.hachvana.mod.gov.il/GrantAndDeposit/DepositUpTo5/Pages/CalculatorOfDeposit.aspx'
 },

 // ---------- מדריכים קיימים באתר הראשי ----------
 guides: {
  choose: { title: 'בחירת כיוון ומסלול לימודים', url: 'https://lamishtahrer.co.il/%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99%d7%9d/%d7%91%d7%97%d7%99%d7%a8%d7%aa-%d7%9b%d7%99%d7%95%d7%95%d7%9f-%d7%a7%d7%95%d7%a8%d7%a1-%d7%9e%d7%a7%d7%a6%d7%95%d7%a2%d7%99-%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99-%d7%aa%d7%a2%d7%95%d7%93%d7%94-%d7%aa/' },
  popular50: { title: '50 תארים פופולריים', url: 'https://lamishtahrer.co.il/50-%d7%aa%d7%90%d7%a8%d7%99%d7%9d-%d7%a4%d7%95%d7%a4%d7%95%d7%9c%d7%a8%d7%99%d7%99%d7%9d/' },
  noDirection: { title: 'מה עושים כשאין כיוון', url: 'https://lamishtahrer.co.il/%d7%94%d7%aa%d7%a0%d7%94%d7%9c%d7%95%d7%aa-%d7%a4%d7%99%d7%a0%d7%a0%d7%a1%d7%99%d7%aa/%d7%9b%d7%a9%d7%90%d7%99%d7%9f-%d7%9b%d7%99%d7%95%d7%95%d7%9f/' },
  ba: { title: 'תואר ראשון למשתחררים', url: 'https://lamishtahrer.co.il/%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99%d7%9d/%d7%aa%d7%95%d7%90%d7%a8-%d7%a8%d7%90%d7%a9%d7%95%d7%9f-%d7%9c%d7%97%d7%99%d7%99%d7%9c%d7%99%d7%9d-%d7%9e%d7%a9%d7%95%d7%97%d7%a8%d7%a8%d7%99%d7%9d/' },
  scholarships: { title: 'קרנות ומלגות למשוחררים', url: 'https://lamishtahrer.co.il/%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99%d7%9d/%d7%a7%d7%a8%d7%a0%d7%95%d7%aa-%d7%95%d7%9e%d7%9c%d7%92%d7%95%d7%aa-%d7%9c%d7%9e%d7%a9%d7%95%d7%97%d7%a8%d7%a8%d7%99%d7%9d/' },
  finance: { title: 'התנהלות פיננסית', url: 'https://lamishtahrer.co.il/%d7%94%d7%aa%d7%a0%d7%94%d7%9c%d7%95%d7%aa-%d7%a4%d7%99%d7%a0%d7%a0%d7%a1%d7%99%d7%aa/%d7%94%d7%aa%d7%a0%d7%94%d7%9c%d7%95%d7%aa-%d7%a4%d7%99%d7%a0%d7%a0%d7%a1%d7%99%d7%aa/' },
  investing: { title: 'עולם ההשקעות', url: 'https://lamishtahrer.co.il/%d7%94%d7%a9%d7%a7%d7%a2%d7%95%d7%aa-%d7%9c%d7%97%d7%99%d7%99%d7%9c%d7%99%d7%9d-%d7%9e%d7%a9%d7%95%d7%97%d7%a8%d7%a8%d7%99%d7%9d/' },
  psychometric: { title: 'פסיכומטרי', url: 'https://lamishtahrer.co.il/%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99%d7%9d/%d7%a4%d7%a1%d7%99%d7%9b%d7%95%d7%9e%d7%98%d7%a8%d7%99/' },
  mechina: { title: 'מכינה קדם־אקדמית', url: 'https://lamishtahrer.co.il/%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99%d7%9d/%d7%9e%d7%9b%d7%99%d7%a0%d7%94-%d7%a7%d7%93%d7%9d-%d7%90%d7%a7%d7%93%d7%9e%d7%99%d7%aa/' },
  certificate: { title: 'לימודי תעודה', url: 'https://lamishtahrer.co.il/%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99%d7%9d/%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99-%d7%aa%d7%a2%d7%95%d7%93%d7%94/' },
  rights: { title: 'זכויות והטבות', url: 'https://lamishtahrer.co.il/%d7%96%d7%9b%d7%95%d7%99%d7%95%d7%aa-%d7%95%d7%94%d7%98%d7%91%d7%95%d7%aa-%d7%9c%d7%97%d7%99%d7%99%d7%9c%d7%99%d7%9d-%d7%9e%d7%a9%d7%95%d7%97%d7%a8%d7%a8%d7%99%d7%9d/' }
 },

 // ---------- מי אתה? (קיצור לסינון המלגות) ----------
 segments: [
  { id: 'combat', label: 'לוחם/ת או תומך/ת לחימה' },
  { id: 'lone', label: 'חייל/ת בודד/ה' },
  { id: 'reserve', label: 'משרת/ת מילואים' }
 ],

 // ---------- שותפים ----------
 // offer: ריק עד שיש הסכם. url: האתר הרשמי בלבד. slot: true = מקום שמור, עוד לא נבחר שותף.
 partnerGroups: [
  { id: 'prep', label: 'הכנה לפסיכומטרי ובגרויות', station: 'prep' },
  { id: 'savings', label: 'חיסכון והשקעה', station: 'money' },
  { id: 'languages', label: 'אנגלית וספרדית', station: 'prep' },
  { id: 'scholarships', label: 'מלגות', station: 'money' }
 ],
 partners: [
  { id: 'geva', name: 'יואל גבע', group: 'prep', about: 'הכנה לפסיכומטרי, לאמירנט, לבגרויות ול־GMAT, לפי האתר הרשמי.', url: 'https://www.geva.co.il/', offer: '', related: ['/tools/admissions', '/preparation/psychometric'] },
  { id: 'kidum', name: 'קידום', group: 'prep', about: 'קורסי פסיכומטרי, השלמת בגרויות ואמירנט, לפי האתר הרשמי.', url: 'https://kidum.com/', offer: '', related: ['/tools/admissions', '/preparation/bagrut'] },
  { id: 'altshuler', name: 'אלטשולר שחם', group: 'savings', about: 'בית השקעות. בין המוצרים שלו קופת גמל להשקעה, לפי האתר הרשמי.', url: 'https://www.as-invest.co.il/', offer: '', related: ['/money/savings', '/money/coverage'] },
  { id: 'meitav', name: 'מיטב', group: 'savings', about: 'בית השקעות. בין המוצרים שלו קופת גמל להשקעה, לפי האתר הרשמי.', url: 'https://www.meitav.co.il/provident_pension/provident_invest', offer: '', related: ['/money/savings', '/money/coverage'] },
  { id: 'english', name: 'בית ספר לאנגלית', group: 'languages', slot: true, about: 'מקום שמור לשותף ללימוד אנגלית ולהכנה לאמירנט.', url: '', offer: '', related: ['/prep/languages', '/tools/admissions'] },
  { id: 'spanish', name: 'בית ספר לספרדית', group: 'languages', slot: true, about: 'מקום שמור לשותף ללימוד ספרדית, למשל לפני הטיול הגדול או לעבודה.', url: '', offer: '', related: ['/prep/languages'] },
  { id: 'scholarship-partner', name: 'קרן או גוף מעניק מלגה', group: 'scholarships', slot: true, about: 'מקום שמור לגוף שמעניק מלגה ייעודית למשתחררים דרך למשתחרר.', url: '', offer: '', related: ['/scholarships/finder'] }
 ],

 // ---------- ימים פתוחים (רק מה שנראה באתר הרשמי, עם תאריך בדיקה) ----------
 openDays: [
  { id: 'runi-ba', institution: 'אוניברסיטת רייכמן', title: 'יום פתוח לתואר ראשון', date: '2027-01-08', time: '09:00', url: 'https://www.runi.ac.il/', checked: '2026-12-17' },
  { id: 'tau-ba-ma', institution: 'אוניברסיטת תל אביב', title: 'יום פתוח לתואר ראשון ושני', date: '2027-02-04', time: '', url: 'https://go.tau.ac.il/he', checked: '2026-12-17' }
 ],

 // ---------- מילון מונחים ----------
 glossary: [
  { term: 'פסיכומטרי', def: 'מבחן כניסה ארצי ללימודים אקדמיים. בודק חשיבה מילולית, חשיבה כמותית ואנגלית. הציון הכללי נע בין 200 ל־800.' },
  { term: 'סכם', def: 'ציון שמשלב את ממוצע הבגרות ואת ציון הפסיכומטרי. כל מוסד מחשב אותו בנוסחה משלו, ולכן אותם ציונים נותנים סכם שונה במוסדות שונים.' },
  { term: 'ציון התאמה', def: 'השם שאוניברסיטת תל אביב נותנת לציון המשולב של בגרות ופסיכומטרי.' },
  { term: 'ציון משוקלל', def: 'השם שהאוניברסיטה העברית נותנת לציון המשולב. היחס בין הפסיכומטרי לבגרות משתנה לפי התוכנית.' },
  { term: 'ממוצע בגרות משוקלל', def: 'ממוצע הבגרות אחרי בונוסים על מקצועות ברמה גבוהה, לפי הכללים של כל מוסד.' },
  { term: 'אמירנט ואמיר״ם', def: 'מבחני סיווג באנגלית. הציון קובע אם תצטרכו קורסי אנגלית במהלך התואר, ובחלק מהתוכניות הוא גם תנאי קבלה.' },
  { term: 'פטור באנגלית', def: 'רמת אנגלית שבה לא צריך ללמוד קורסי אנגלית במהלך התואר.' },
  { term: 'מכינה קדם־אקדמית', def: 'לימודים לפני התואר, להשלמת בגרות או לשיפור שלה. בחלק מהמוסדות היא גם דרך קבלה. האגף לחיילים משוחררים מסייע במימון.' },
  { term: 'נתיב לאקדמיה', def: 'תוכנית של אוניברסיטת בן־גוריון שמשמשת חלופה לבחינה הפסיכומטרית.' },
  { term: 'מו״ר ומרק״ם', def: 'מבחני התאמה אישיים שנדרשים בקבלה ללימודי רפואה, אחרי שעוברים את סף הציונים.' },
  { term: 'חד־חוגי ודו־חוגי', def: 'תואר בתחום אחד, או תואר שמשלב שני תחומים במקביל.' },
  { term: 'פיקדון אישי', def: 'כסף שנצבר לזכותכם בזמן השירות. בחמש השנים הראשונות אחרי השחרור משתמשים בו למטרות שאושרו, ובהן לימודים והכשרה מקצועית.' },
  { term: 'מענק שחרור', def: 'סכום שמשולם לחשבון הבנק אחרי השחרור, לשימוש חופשי.' },
  { term: 'ממדים ללימודים', def: 'מלגה של האגף לחיילים משוחררים: עד 85% משכר הלימוד בתואר, ולא יותר מ־10,372.55 ₪ בשנה בתשפ״ז.' },
  { term: 'ייעוד 45', def: 'מלגה של האגף לחיילים משוחררים למי שגר באזור עדיפות לאומית, לשנה הראשונה בתואר ראשון.' },
  { term: 'מל״ג', def: 'המועצה להשכלה גבוהה. היא מכירה במוסדות ובתוכניות לימוד אקדמיות.' },
  { term: 'הנדסאי', def: 'הכשרה מקצועית־טכנולוגית במכללות להנדסאים. אינה תואר אקדמי.' },
  { term: 'קופת גמל להשקעה', def: 'מוצר חיסכון שאפשר למשוך ממנו כסף בכל עת. כדאי להשוות דמי ניהול ומסלולי השקעה לפני שמצטרפים.' }
 ],

 // ---------- כלים בתכנון: אפיון לצוות הפיתוח ----------
 planned: [
  { id: 'timeline', title: 'לוח זמנים לאחור', station: 'ready',
    what: 'המשתמש בוחר מתי הוא רוצה להתחיל ללמוד ואיזה תואר, ומקבל רשימת מועדים מסודרת: מועדי פסיכומטרי, פתיחה וסגירה של הרשמה, ומועדי הגשה למלגות.',
    inputs: ['סמסטר התחלה (אוקטובר או מרץ)', 'תואר ומוסדות מתוך כלי תנאי הקבלה (לא חובה)', 'האם כבר יש ציון פסיכומטרי'],
    outputs: ['ציר זמן לפי חודשים', 'הוספה של כל מועד ליומן (.ics)', 'תזכורת לפני מועד (בגרסה עם חשבון)'],
    data: ['מועדי הבחינה הפסיכומטרית מהמרכז הארצי לבחינות ולהערכה', 'מועדי הרשמה מאתרי המוסדות', 'מועדי המלגות מ־tools-data.js'],
    risk: 'כל מועד חייב מקור ותאריך בדיקה. מועד שעבר לא מוצג כפתוח.' },
  { id: 'reserve', title: 'הטבות לימודים למילואים', station: 'money',
    what: 'המשתמש מזין כמה ימי מילואים עשה ובאיזה מוסד הוא לומד, ומקבל את ההטבות והמלגות שרלוונטיות לו.',
    inputs: ['מספר ימי מילואים בשנה האחרונה', 'מוסד לימודים (לא חובה)', 'שלב בלימודים'],
    outputs: ['רשימת הטבות עם תנאי זכאות, מקור וקישור להגשה', 'קישור למאתר המלגות עם סינון מילואים'],
    data: ['הטבות האגף לחיילים משוחררים ומילואים', 'הטבות המל״ג והמוסדות', 'מלגות למילואים (למשל מיל־GO) ממקור רשמי'],
    risk: 'ההטבות משתנות לעיתים קרובות. נדרש בעל תוכן שבודק אותן אחת לחודש.' },
  { id: 'mechina', title: 'השוואת מכינות קדם־אקדמיות', station: 'prep',
    what: 'השוואה של מכינות לפי עיר, משך, מתכונת (בוקר, ערב, מקוון), ומה הן פותחות (השלמת בגרות, שיפור, מסלול קבלה).',
    inputs: ['עיר או אזור', 'מטרה: השלמה, שיפור או קבלה לתוכנית מסוימת', 'מתכונת'],
    outputs: ['כרטיסי מכינות עם מקור', 'הסבר על מימון האגף', 'פנייה לשיחה'],
    data: ['רשימת המכינות שהאגף מממן', 'דפי המכינות באתרי המוסדות'],
    risk: 'יש לוודא שהמכינה מוכרת ושהמימון תקף לשנה הרלוונטית.' },
  { id: 'bagrut', title: 'מחשבון ממוצע בגרות לפי מוסד', station: 'admissions',
    what: 'המשתמש מזין ציוני בגרות ויחידות, ומקבל את הממוצע המשוקלל לפי השיטה של כל אוניברסיטה.',
    inputs: ['מקצוע, יחידות וציון לכל מקצוע'],
    outputs: ['ממוצע לכל מוסד', 'השוואה לסף שפורסם בכלי תנאי הקבלה'],
    data: ['טבלאות הבונוסים הרשמיות של כל מוסד'],
    risk: 'תחזוקה כבדה: כל מוסד משנה בונוסים. מתחילים בשניים או שלושה מוסדות.' }
 ]
};
