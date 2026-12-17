/*
 * תוכן שלושת הכלים: כיווני לימוד, מיפוי תשובות, מלגות וציוד.
 * הצוות יכול לערוך את הקובץ הזה בלי לגעת בקוד התצוגה (tools.js).
 * כללים: קישורים אמיתיים בלבד. מידע שלא פורסם נשאר ריק ("" מוצג כ״לא פורסם״).
 * תאריכים בפורמט YYYY-MM-DD.
 */
window.STUDY_TOOLS_DATA = {
 // ---------- חיבור טפסים ----------
 // כשיש נקודת קצה מאושרת לסביבת הבדיקה, מזינים אותה כאן. כל עוד הערך ריק, הטופס במצב הדגמה ולא שולח דבר.
 lead: { endpoint: '' },

 // ---------- כלי 1: שאלון ----------
 quiz: {
  interests: [
   { id: 'create_content', label: 'ליצור סרטונים ותוכן' },
   { id: 'solve', label: 'לפתור בעיות' },
   { id: 'build', label: 'לבנות ולתקן דברים' },
   { id: 'help', label: 'לעזור לאנשים' },
   { id: 'organize', label: 'לארגן פרויקטים ואנשים' },
   { id: 'teach', label: 'להסביר וללמד' },
   { id: 'design', label: 'לעצב ולצייר' },
   { id: 'numbers', label: 'לעבוד עם מספרים ונתונים' },
   { id: 'tech', label: 'להבין איך טכנולוגיה עובדת' },
   { id: 'health', label: 'בריאות וגוף האדם' }
  ],
  tasks: [
   { id: 'instruct', label: 'הדרכה ולימוד' },
   { id: 'medic', label: 'עזרה ראשונה וטיפול רפואי' },
   { id: 'ops', label: 'תכנון משימות ולוגיסטיקה' },
   { id: 'tech_maint', label: 'תחזוקה טכנית, חשמל או מכונות' },
   { id: 'computers', label: 'עבודה עם מערכות מחשב' },
   { id: 'intel', label: 'ניתוח מידע' },
   { id: 'media', label: 'צילום, עריכה או תוכן' },
   { id: 'welfare', label: 'ליווי ותמיכה באנשים' },
   { id: 'command', label: 'פיקוד וניהול צוות' }
  ],
  workday: [
   { id: 'people', label: 'עבודה עם אנשים', hint: 'פגישות, שיחות, צוות' },
   { id: 'creative', label: 'יצירה עצמאית', hint: 'זמן שקט לבנות משהו משלך' },
   { id: 'computer', label: 'עבודה מול מחשב', hint: 'מסך, כלים דיגיטליים, ריכוז' },
   { id: 'field', label: 'עבודה מעשית בשטח', hint: 'בתנועה, עם הידיים, לא מאחורי שולחן' }
  ],
  tracks: [
   { id: 'degree', label: 'תואר אקדמי' },
   { id: 'course', label: 'קורס או הכשרה מקצועית' },
   { id: 'both', label: 'שתי האפשרויות' }
  ],
  // משקלות: מה שהמשתמש אוהב ורוצה לעשות קובע. ניסיון מהשירות רק מחזק, ורק אם בחר להמשיך בו.
  weights: { interest: 3, workday: 2, experience: 1, refine: 3 }
 },

 directions: [
  {
   id: 'instructional-design', name: 'פיתוח הדרכה ולמידה',
   learn: 'איך אנשים לומדים, תכנון קורסים, כתיבת תסריטים ופיתוח לומדות וסרטוני הדרכה.',
   doing: 'הופכים ידע מקצועי לקורס דיגיטלי, לסרטון הדרכה או לסדנה.',
   example: 'להכין סרטון הדרכה של 3 דקות שמלמד עובדים חדשים להשתמש במערכת.',
   tracks: { course: 'קורס מקצועי לפיתוח הדרכה ולומדות', degree: 'תואר ראשון בחינוך, בהתמחות טכנולוגיות למידה' },
   interests: ['create_content', 'teach', 'help'], workday: ['creative', 'people', 'computer'], tasks: ['instruct', 'media'],
   links: { create_content: 'כאן יוצרים סרטונים ותוכן שהמטרה שלהם ללמד.', teach: 'כל העבודה היא לתכנן איך אחרים ילמדו הכי טוב.', help: 'התוצר עוזר לאנשים להצליח בעבודה או בלימודים.' },
   hook: 'להסביר דברים מסובכים בצורה פשוטה ויצירתית', equipment: 'instructional-design'
  },
  {
   id: 'software', name: 'מדעי המחשב ופיתוח תוכנה',
   learn: 'תכנות, אלגוריתמים, מבני נתונים ועבודה עם מערכות.',
   doing: 'כותבים קוד לאפליקציות ולמערכות, מוצאים באגים ומשפרים מוצר.',
   example: 'לבנות מסך הרשמה לאפליקציה ולבדוק שהוא עובד גם כשמזינים נתונים שגויים.',
   tracks: { degree: 'תואר ראשון במדעי המחשב או בהנדסת תוכנה', course: 'לימודי הנדסאי תוכנה או קורס פיתוח מקצועי' },
   interests: ['solve', 'tech', 'numbers'], workday: ['computer'], tasks: ['computers', 'intel'],
   links: { solve: 'פיתוח תוכנה הוא בעיקר פתרון בעיות, צעד אחר צעד.', tech: 'לומדים איך מערכות ואפליקציות עובדות מבפנים.', numbers: 'חשיבה לוגית ומתמטית היא חלק מהיום־יום בתחום.' },
   admissionsDegree: 'מדעי המחשב', hook: 'לשבת על בעיה מול המחשב עד שהיא נפתרת', equipment: 'software'
  },
  {
   id: 'nursing', name: 'סיעוד',
   learn: 'מדעי הגוף, טיפול במטופלים והתנסות מעשית בבתי חולים.',
   doing: 'מטפלים במטופלים, נותנים תרופות, עוקבים אחרי מצבם ומדריכים משפחות.',
   example: 'לקבל מטופל חדש במחלקה, למדוד מדדים ולהסביר למשפחה מה צפוי.',
   tracks: { degree: 'תואר ראשון בסיעוד' },
   interests: ['health', 'help'], workday: ['people', 'field'], tasks: ['medic', 'welfare'],
   links: { health: 'לומדים לעומק איך הגוף עובד ואיך מטפלים בו.', help: 'העבודה היא עזרה ישירה לאנשים ברגעים קשים.' },
   admissionsDegree: 'סיעוד', hook: 'לטפל באנשים ולהיות שם בשבילם', equipment: 'nursing'
  },
  {
   id: 'industrial-engineering', name: 'הנדסת תעשייה וניהול',
   learn: 'ניהול פרויקטים, ייעול תהליכים, סטטיסטיקה, לוגיסטיקה ומערכות מידע.',
   doing: 'בודקים איך ארגון עובד, מוצאים איפה מתבזבזים זמן או כסף ומתכננים שיפור.',
   example: 'למפות למה הזמנות במחסן מתעכבות ולהציע סידור עבודה חדש.',
   tracks: { degree: 'תואר ראשון בהנדסת תעשייה וניהול', course: 'לימודי הנדסאי תעשייה וניהול' },
   interests: ['organize', 'solve', 'numbers'], workday: ['computer', 'people'], tasks: ['ops', 'command'],
   links: { organize: 'זה תחום שכולו ארגון של אנשים, זמנים ומשאבים.', solve: 'מחפשים את הבעיה בתהליך ומתכננים פתרון.', numbers: 'משתמשים בנתונים כדי להחליט מה לשפר.' },
   admissionsDegree: 'הנדסת תעשייה וניהול', hook: 'לראות את התמונה הגדולה ולשפר איך דברים עובדים', equipment: ''
  },
  {
   id: 'visual-communication', name: 'תקשורת חזותית ועיצוב',
   learn: 'עיצוב גרפי, טיפוגרפיה, עיצוב דיגיטלי, אנימציה ווידאו.',
   doing: 'מעצבים מיתוג, אתרים, מודעות ותוכן לרשתות.',
   example: 'לעצב סדרת פוסטים ואנימציה קצרה להשקה של מוצר.',
   tracks: { degree: 'תואר ראשון בתקשורת חזותית', course: 'קורס מקצועי בעיצוב גרפי או בעריכת וידאו' },
   interests: ['design', 'create_content'], workday: ['creative', 'computer'], tasks: ['media'],
   links: { design: 'העבודה היא לתרגם רעיון לשפה חזותית.', create_content: 'יוצרים תוכן, סרטונים ואנימציות שאנשים רואים.' },
   hook: 'ליצור משהו שנראה טוב ומעביר מסר', equipment: 'visual-communication'
  },
  {
   id: 'social-work', name: 'עבודה סוציאלית',
   learn: 'פסיכולוגיה, סוציולוגיה, שיטות טיפול ועבודה עם קהילה, עם הכשרה מעשית בשטח.',
   doing: 'מלווים אנשים ומשפחות בתקופות קשות, בונים תוכנית סיוע ומחברים לשירותים.',
   example: 'לפגוש משפחה שעברה משבר, להבין מה היא צריכה ולחבר אותה לגורמי סיוע.',
   tracks: { degree: 'תואר ראשון בעבודה סוציאלית' },
   interests: ['help'], workday: ['people', 'field'], tasks: ['welfare', 'command'],
   links: { help: 'כל העבודה היא ליווי של אנשים ומשפחות.' },
   admissionsDegree: 'עבודה סוציאלית', hook: 'להקשיב, ללוות ולעזור לאנשים לעבור תקופה קשה', equipment: ''
  },
  {
   id: 'electrical', name: 'חשמל ואלקטרוניקה',
   learn: 'מעגלים חשמליים, תקנות בטיחות, התקנות ואבחון תקלות.',
   doing: 'מתקינים, בודקים ומתקנים מערכות חשמל בבתים, במפעלים ובמבנים.',
   example: 'לאתר למה מפסק קופץ בדירה ולתקן את התקלה לפי התקן.',
   tracks: { course: 'הכשרה לחשמלאי מוסמך או לימודי הנדסאי חשמל', degree: 'תואר ראשון בהנדסת חשמל ואלקטרוניקה' },
   interests: ['build', 'tech', 'solve'], workday: ['field'], tasks: ['tech_maint'],
   links: { build: 'עובדים עם הידיים ורואים תוצאה בסוף היום.', tech: 'מבינים לעומק איך מערכות חשמל עובדות.', solve: 'הרבה מהעבודה היא אבחון תקלות.' },
   admissionsDegree: 'הנדסת חשמל ואלקטרוניקה', hook: 'לעבוד בשטח ולתקן דברים בידיים', equipment: 'electrical'
  },
  {
   id: 'data', name: 'ניתוח נתונים',
   learn: 'סטטיסטיקה, Excel ו־SQL, כלי הצגת נתונים ושאילת שאלות נכונות.',
   doing: 'אוספים נתונים, מנתחים אותם ומציגים מסקנות שעוזרות להחליט.',
   example: 'לבנות דוח שמראה באילו חודשים יורדות המכירות ולמה.',
   tracks: { course: 'קורס מקצועי בניתוח נתונים', degree: 'תואר ראשון בסטטיסטיקה ומדעי הנתונים' },
   interests: ['numbers', 'solve', 'tech'], workday: ['computer'], tasks: ['intel', 'computers', 'ops'],
   links: { numbers: 'העבודה היא למצוא סיפור בתוך מספרים.', solve: 'כל ניתוח מתחיל בשאלה שצריך לפתור.', tech: 'עובדים עם כלים דיגיטליים לעיבוד מידע.' },
   hook: 'למצוא תשובות בתוך הרבה מידע ומספרים', equipment: 'data'
  }
 ],

 // ---------- תנאי קבלה ----------
 // הנתונים עצמם (מוסדות ותוכניות) נמצאים ב־data.js תחת institutions ו־admissions, וניתנים לעריכה גם במסך הניהול.
 // רשימת התארים לחיפוש: "50 תארים פופולריים" מהאתר הראשי (lamishtahrer.co.il).
 degreeCatalog: ['רפואה', 'רפואת שיניים', 'סיעוד', 'פיזיותרפיה', 'מדעי המוח', 'מדעי התזונה', 'משפטים', 'מנהל עסקים', 'כלכלה', 'חשבונאות', 'הוראה', 'עבודה סוציאלית', 'חינוך סביבתי', 'הנדסת תוכנה', 'הנדסת חשמל ואלקטרוניקה', 'הנדסת תעשייה וניהול', 'הנדסת מכונות', 'הנדסה אזרחית', 'הנדסת נתונים', 'הנדסת חומרים', 'הנדסה כימית', 'מדעי המחשב', 'מדעי הנתונים', 'מערכות מידע', 'פיזיקה', 'ביולוגיה', 'ביוטכנולוגיה', 'גיאולוגיה', 'חקלאות', 'מדעי המדינה', 'יחסים בינלאומיים', 'פסיכולוגיה', 'קרימינולוגיה', 'סוציולוגיה', 'אנתרופולוגיה', 'מדעי ההתנהגות', 'עיצוב פנים', 'עיצוב גרפי', 'עיצוב תעשייתי', 'אדריכלות', 'קולנוע וטלוויזיה', 'תולדות האמנות', 'מוזיקה', 'לימודי ארץ ישראל', 'פילוסופיה', 'לימודי תרבות דיגיטלית', 'מדעי הקוגניציה', 'גרונטולוגיה', 'לימודי סביבה', 'מדעי החברה'],
 // לאן מפנים כשצריך לשפר ציון. path = עמוד בחטיבת הלימודים (שם יוצגו קורסים של שותפים), url = עמוד קיים באתר הראשי.
 prep: {
  psychometric: { label: 'הכנה לפסיכומטרי', path: '/preparation/psychometric', url: 'https://lamishtahrer.co.il/%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99%d7%9d/%d7%a4%d7%a1%d7%99%d7%9b%d7%95%d7%9e%d7%98%d7%a8%d7%99/' },
  bagrut: { label: 'השלמת ושיפור בגרויות', path: '/preparation/bagrut', url: 'https://lamishtahrer.co.il/%d7%9c%d7%99%d7%9e%d7%95%d7%93%d7%99%d7%9d/%d7%9e%d7%9b%d7%99%d7%a0%d7%94-%d7%a7%d7%93%d7%9d-%d7%90%d7%a7%d7%93%d7%9e%d7%99%d7%aa/', urlLabel: 'מכינה קדם־אקדמית באתר הראשי' },
  english: { label: 'הכנה לאמירנט ושיפור אנגלית', path: '/preparation/amiranet' }
 },

 // ---------- כלי 2: מלגות ----------
 // checked = תאריך הבדיקה מול המקור. sourceKind: official (אתר הגוף המעניק) או secondary (מקור משני, דורש אימות).
 // docsKind: official = רשימה מהמקור, general = רשימת הכנה כללית שלא פורסמה על ידי הגוף.
 scholarshipFilters: {
  stage: [
   { id: 'year1', label: 'לפני הלימודים או בשנה א׳' },
   { id: 'year2plus', label: 'שנה ב׳ ומעלה' },
   { id: 'masters', label: 'תואר שני' },
   { id: 'vocational', label: 'הכשרה מקצועית או הנדסאים' }
  ],
  region: [
   { id: 'priority', label: 'גר/ה ביישוב באזור עדיפות לאומית' },
   { id: 'notPriority', label: 'לא גר/ה באזור עדיפות לאומית' },
   { id: 'unsure', label: 'לא בטוח/ה' }
  ],
  institution: [
   { id: 'university', label: 'אוניברסיטה' },
   { id: 'college', label: 'מכללה אקדמית' },
   { id: 'openu', label: 'האוניברסיטה הפתוחה' },
   { id: 'technician', label: 'מכללה להנדסאים או הכשרה מקצועית' }
  ],
  volunteer: [
   { id: 'yes', label: 'כן, מתאים לי להתנדב' },
   { id: 'no', label: 'מעדיף/ה בלי התנדבות' }
  ],
  attributes: [
   { id: 'combat', label: 'שירתתי כלוחם/ת או תומך/ת לחימה' },
   { id: 'lone', label: 'חייל/ת בודד/ה' },
   { id: 'reserve', label: 'משרת/ת מילואים פעיל/ה' },
   { id: 'ethiopian', label: 'יוצאי אתיופיה' },
   { id: 'minority', label: 'בני מיעוטים' },
   { id: 'haredi', label: 'מהחברה החרדית' }
  ]
 },
 scholarships: [
  {
   id: 'mimadim', name: 'ממדים ללימודים', provider: 'האגף והקרן לחיילים משוחררים, משרד הביטחון',
   forWhom: 'חיילים משוחררים עם שחרור בכבוד (ללוחמים: שחרור בכבוד־זהב) שלומדים לתואר במוסד מוכר.',
   amount: 'עד 85% משכר הלימוד השנתי (עד 10,372.55 ₪ בתשפ״ז)',
   opens: '2026-11-08', deadline: '2027-08-31', deadlineNote: 'מועד אחרון להרשמה ולהעלאת מסמכים',
   stages: ['year1', 'year2plus', 'masters'], institutions: ['university', 'college', 'openu'], region: 'any', volunteering: 'no',
   audiences: ['combat', 'lone', 'reserve'],
   conditions: ['סוג השחרור שמופיע בתעודת השחרור שלך', 'שהמוסד והתוכנית מוכרים על ידי המועצה להשכלה גבוהה', 'כמה שנות מימון נשארו לך (בדרך כלל עד 3 שנים)'],
   documents: ['אישור לימודים רשמי ועדכני לשנת הלימודים', 'דף פירוט תשלומי שכר לימוד מהמוסד (לא קבלות)', 'בשנה האחרונה: אישורי לימודים ודפי פירוט לכל השנים הממומנות'], docsKind: 'official',
   applyUrl: 'https://www.hachvana.mod.gov.il/MainEducation/HachvanaScholarship/Pages/UniformToStudies.aspx',
   sourceUrl: 'https://www.hachvana.mod.gov.il/MainEducation/HachvanaScholarship/Pages/UniformToStudies.aspx', sourceKind: 'official', checked: '2026-11-22'
  },
  {
   id: 'perach', name: 'פר״ח: מלגה בתמורה לחונכות', provider: 'פר״ח',
   forWhom: 'סטודנטים לתואר באוניברסיטאות, במכללות, בסמינרים ובמכללות מוכרות להנדסאים.',
   amount: '7,000 ₪ ל־100 שעות חונכות. בחלק מהפרויקטים עד 10,000 ₪',
   opens: '', deadline: '', deadlineNote: 'באתר כתוב שההרשמה פתוחה. מועד סגירה לא פורסם',
   stages: ['year1', 'year2plus', 'vocational'], institutions: ['university', 'college', 'openu', 'technician'], region: 'any', volunteering: 'yes',
   audiences: ['reserve'],
   conditions: ['זמינות לחונכות פעמיים בשבוע, שעה וחצי בכל פעם', 'שהמוסד שלך משתתף בתוכנית', 'אם את/ה במילואים: תוספת למשרתי מילואים מופיעה באתר'],
   documents: ['אישור לימודים לשנה הנוכחית', 'צילום תעודת זהות עם ספח', 'פרטי חשבון בנק'], docsKind: 'general',
   applyUrl: 'https://www.perach.org.il/',
   sourceUrl: 'https://www.perach.org.il/%D7%A2%D7%9C-%D7%94%D7%9E%D7%9C%D7%92%D7%94', sourceKind: 'official', checked: '2026-11-22'
  },
  {
   id: 'gruss', name: 'מלגות קרן גרוס לחיילים משוחררים', provider: 'קרן הנצחה ע״ש יוסף וש. קרוליין גרוס',
   forWhom: 'משוחררים עד 5 שנים מסיום השירות, מקבוצות היעד של הקרן: חיילים בודדים, יוצאי אתיופיה, בני מיעוטים, בוגרי החברה החרדית ותושבי פריפריה.',
   amount: 'עד 10,000 ₪, לפי התוכנית ואורך השירות (לפי מקור משני)',
   opens: '2026-09-15', deadline: '2026-12-15', deadlineNote: 'במקור משני מופיע גם 31.12.2026. בדקו באתר הקרן לפני ההגשה',
   stages: ['year1', 'year2plus'], institutions: ['university', 'college', 'openu'], region: 'any', volunteering: 'some',
   audiences: ['lone', 'ethiopian', 'minority', 'haredi'], priorityAudience: true,
   conditions: ['שייכות לאחת מקבוצות היעד של הקרן', 'שימוש חלקי בפיקדון האישי', 'לימודים של 12 שעות שבועיות לפחות (בפתוחה: 3 קורסים בסמסטר)', 'בחלק מהקבוצות נדרשת פעילות התנדבותית', 'ההגשה מתבצעת ממחשב בלבד'],
   documents: ['תעודת שחרור', 'אישור לימודים', 'פירוט שימוש בפיקדון האישי', 'צילום תעודת זהות עם ספח'], docsKind: 'general',
   applyUrl: 'https://www.gruss.org.il/',
   sourceUrl: 'https://www.study.co.il/%D7%A7%D7%A8%D7%9F-%D7%92%D7%A8%D7%95%D7%A1-%D7%9E%D7%9C%D7%92%D7%95%D7%AA/', sourceKind: 'secondary', checked: '2026-11-22'
  },
  {
   id: 'periphery-44', name: 'מלגה ללומדים בפריפריה (ייעוד 44)', provider: 'האגף והקרן לחיילים משוחררים, משרד הביטחון',
   forWhom: 'משוחררים, חיילים בודדים, משרתי מילואים פעילים ובוגרי שירות לאומי שלומדים שנה א׳ לתואר ראשון במוסד באזור עדיפות לאומית.',
   amount: 'השתתפות בשכר הלימוד של שנה א׳. מימון מלא למי שהשלים שירות חובה מלא',
   opens: '', deadline: '', deadlineNote: 'מועדי תשפ״ז לא פורסמו. החלון הקודם נסגר',
   stages: ['year1'], institutions: ['university', 'college'], region: 'any', volunteering: 'no',
   audiences: ['lone', 'reserve'],
   conditions: ['שהמוסד שבו תלמד/י נמצא באזור עדיפות לאומית', 'לא ניתן לשלב עם מלגות פריפריה אחרות של האגף (ייעוד 45 או 46)'],
   documents: ['חתימה על כתב התחייבות דיגיטלי באזור האישי באתר האגף'], docsKind: 'official',
   applyUrl: 'https://www.hachvana.mod.gov.il/MainEducation/HachvanaScholarship/Pages/Perypheria44.aspx',
   sourceUrl: 'https://www.hachvana.mod.gov.il/MainEducation/HachvanaScholarship/Pages/Perypheria44.aspx', sourceKind: 'official', checked: '2026-11-22'
  },
  {
   id: 'periphery-45', name: 'מלגת גרים בפריפריה (ייעוד 45)', provider: 'האגף והקרן לחיילים משוחררים, משרד הביטחון',
   forWhom: 'משוחררים ובוגרי שירות לאומי שגרו ביישוב באזור עדיפות לאומית 5 מתוך 6 השנים שלפני הלימודים.',
   amount: 'עד 100% משכר הלימוד של שנה א׳ (עד 12,017 ₪ בתשפ״ו)',
   opens: '2026-08-03', deadline: '2026-10-31', deadlineNote: '',
   stages: ['year1'], institutions: ['university', 'college', 'openu'], region: 'priority', volunteering: 'no',
   audiences: [],
   conditions: ['כתובת מגורים רשומה באזור עדיפות לאומית', 'לא ניתן לשלב עם מלגות פריפריה אחרות של האגף'],
   documents: ['אישור לימודים רשמי לשנה א׳', 'דף פירוט שכר לימוד (דף חשבון או כרטסת)'], docsKind: 'official',
   applyUrl: 'https://www.hachvana.mod.gov.il/MainEducation/HachvanaScholarship/Pages/Perypheria45.aspx',
   sourceUrl: 'https://www.hachvana.mod.gov.il/MainEducation/HachvanaScholarship/Pages/Perypheria45.aspx', sourceKind: 'official', checked: '2026-11-22'
  },
  {
   id: 'impact', name: 'מלגת IMPACT!‎ ללוחמים משוחררים', provider: 'Friends of the IDF',
   forWhom: 'לוחמים ותומכי לחימה משוחררים, לפי מצב סוציו־אקונומי, עד 5 שנים מהשחרור.',
   amount: '',
   opens: '', deadline: '', deadlineNote: 'מועד תשפ״ז לא פורסם. בשנים קודמות ההגשה התקיימה בין מרץ למאי',
   stages: ['year1', 'year2plus'], institutions: ['university', 'college', 'openu'], region: 'any', volunteering: 'yes',
   audiences: ['combat'],
   conditions: ['שירות כלוחם/ת או כתומך/ת לחימה', 'עמידה בתנאים סוציו־אקונומיים', 'התחייבות לשעות התנדבות בקהילה בכל שנה'],
   documents: ['תעודת שחרור', 'אישור לימודים', 'מסמכים על מצב כלכלי (לפי דרישת התוכנית)'], docsKind: 'general',
   applyUrl: 'https://www.fidf.org/impact',
   sourceUrl: 'https://www.biu.ac.il/scholarship/10669', sourceKind: 'secondary', checked: '2026-11-22'
  }
 ],

 // ---------- כלי 3: ציוד ----------
 equipmentGroups: [
  { id: 'start', label: 'צריך להתחלה' },
  { id: 'wait', label: 'לחכות להנחיות החוג' },
  { id: 'pref', label: 'לפי העדפה' }
 ],
 // קישורים פעילים בלבד. אלה קישורי שותפים מקטלוג הציוד של אתר הטיול (נבדק בסטייג׳ינג).
 benefits: {
  powerbank: { label: 'לרכישה דרך אמזון', url: 'https://www.amazon.com/dp/B0CXDXP8VR?tag=lamishtahrer-20', note: 'קישור שותפים. המחיר והמשלוח נקבעים באמזון.' },
  cables: { label: 'לרכישה דרך אמזון', url: 'https://www.amazon.com/dp/B0924H4XB9?tag=lamishtahrer-20', note: 'קישור שותפים. המחיר והמשלוח נקבעים באמזון.' }
 },
 // רשימת הבסיס מוצגת לכל תחום. רשימת תחום מוסיפה פריטים או מחליפה פריט באותו id.
 // requirement: { text, url } רק כשיש מקור רשמי של מוסד.
 equipmentBase: [
  { id: 'laptop', name: 'מחשב נייד', group: 'start', expensive: true,
    why: 'צריך מהשבוע הראשון: מערכות המוסד, מטלות, שיעורים מקוונים וכתיבת עבודות.',
    check: 'לפני שמחליפים: בדקו שהמחשב מחזיק סוללה כמה שעות, שיש בו מקום פנוי, שמערכת ההפעלה מקבלת עדכונים ושמערכות המוסד ותוכנת השיעורים המקוונים עובדות בו.' },
  { id: 'headphones', name: 'אוזניות', group: 'start', why: 'לשיעורים מוקלטים, לשיעורים בזום וללמידה בספרייה. כבר מהשבוע הראשון.' },
  { id: 'bag', name: 'תיק גב שמגן על המחשב', group: 'start', why: 'כדי לסחוב מחשב בבטחה כל יום. כדאי שיהיה לפני היום הראשון.' },
  { id: 'notes', name: 'מחברת או אפליקציית סיכומים', group: 'start', why: 'לסיכומים מהשיעור הראשון. אין צורך בכמה מחברות: מחליטים על שיטה אחרי שבוע.' },
  { id: 'books', name: 'ספרים וחוברות קורס', group: 'wait', why: 'רשימת הקריאה מופיעה בסילבוס. חלק מהחומר זמין בספרייה או באתר הקורס, אז מחכים לשבוע הראשון.' },
  { id: 'calculator', name: 'מחשבון מדעי', group: 'wait', why: 'רק אם קורס דורש. לפעמים מותר בבחינה רק דגם מסוים, אז קונים אחרי שהמרצה מפרסם הנחיות.' },
  { id: 'software', name: 'תוכנות בתשלום', group: 'wait', why: 'מוסדות רבים נותנים רישיונות לסטודנטים. לפני שקונים, בודקים מה המוסד מספק.' },
  { id: 'powerbank', name: 'מטען נייד', group: 'pref', benefit: 'powerbank', why: 'עוזר ביום ארוך בקמפוס כשאין שקע ליד המושב. אפשר לקנות כשמרגישים שחסר.' },
  { id: 'cables', name: 'מארגן כבלים', group: 'pref', benefit: 'cables', why: 'שומר על המטען, הכבלים והאוזניות במקום אחד בתיק.' },
  { id: 'tablet', name: 'טאבלט ועט לסיכומים', group: 'pref', expensive: true,
    why: 'נוח למי שאוהב לסכם בכתב יד ולסמן על מצגות. לא חובה.',
    check: 'אם כבר יש לך טאבלט, בדקו שהוא תומך בעט ובאפליקציית הסיכומים שתרצו לפני שקונים חדש.' },
  { id: 'mouse', name: 'עכבר ומעמד למחשב', group: 'pref', why: 'נוח בישיבות ארוכות מול המחשב. אפשר להוסיף אחרי כמה שבועות.' }
 ],
 equipmentLists: {
  software: { items: [
   { id: 'laptop', name: 'מחשב נייד', group: 'start', expensive: true,
     why: 'בתכנות עובדים על המחשב מהיום הראשון: מריצים קוד, סביבות פיתוח ומטלות.',
     check: 'לפני שמחליפים: בדקו שיש מספיק זיכרון ומקום פנוי לסביבת הפיתוח של הקורס. אם המוסד מפרסם מפרט מומלץ, השוו אליו.' },
   { id: 'monitor', name: 'מסך נוסף', group: 'pref', expensive: true, why: 'נוח לעבודה עם קוד ותיעוד במקביל. אפשר לחכות ולראות אם חסר.',
     check: 'מסך קיים עם חיבור מתאים למחשב בדרך כלל מספיק.' }
  ] },
  nursing: { items: [
   { id: 'laptop', name: 'מחשב נייד', group: 'start', expensive: true,
     why: 'נדרש למערכות המוסד, למטלות ולחומרי הקורס.',
     check: 'לסיעוד מספיק מחשב בסיסי שמריץ את מערכות המוסד. בדקו סוללה ומקום פנוי לפני שמחליפים.' },
   { id: 'uniform', name: 'מדים ונעליים להתנסות מעשית', group: 'wait', why: 'ההתנסות בבתי חולים מתחילה בהמשך, והמוסד מפרסם הנחיות מדויקות. לא קונים לפני כן.' },
   { id: 'stethoscope', name: 'סטטוסקופ ושעון עם מחוג שניות', group: 'wait', why: 'נדרשים בהתנסויות. מחכים להנחיות החוג לגבי סוג ודגם.' }
  ] },
  'visual-communication': { items: [
   { id: 'laptop', name: 'מחשב נייד', group: 'start', expensive: true,
     why: 'תוכנות עיצוב ועריכה דורשות מחשב חזק יחסית, כבר מהסמסטר הראשון.',
     check: 'לפני שמחליפים: בדקו שהמחשב מריץ את תוכנות העיצוב של החוג בלי להיתקע ושהמסך באיכות סבירה. אם החוג מפרסם מפרט מומלץ, השוו אליו.' },
   { id: 'art-supplies', name: 'חומרי שרטוט ויצירה', group: 'wait', why: 'כל קורס מפרסם רשימה משלו. קונים לפי הרשימה, לא מראש.' },
   { id: 'drawing-tablet', name: 'טאבלט ציור', group: 'pref', expensive: true, why: 'מקל על איור ועבודה דיגיטלית. רבים מתחילים בלעדיו.',
     check: 'אם יש לך כבר טאבלט עם עט, נסו אותו בתוכנות הקורס לפני שקונים חדש.' },
   { id: 'backup-drive', name: 'כונן גיבוי', group: 'pref', why: 'קבצי עיצוב ווידאו כבדים. גיבוי חוסך אובדן של עבודות.' }
  ] },
  'instructional-design': { items: [
   { id: 'software', name: 'תוכנות לפיתוח לומדות', group: 'wait', why: 'יש קורסים שמספקים רישיון לתקופת הלימודים. בודקים לפני שקונים.' },
   { id: 'mic', name: 'מיקרופון USB', group: 'pref', why: 'משפר את הקול בסרטוני הדרכה. אפשר להתחיל עם האוזניות.' }
  ] },
  electrical: { items: [
   { id: 'tools', name: 'כלי עבודה בסיסיים', group: 'wait', why: 'רוב ההכשרות מפרטות ערכה, ולפעמים המוסד מספק אותה לשיעורים המעשיים.' },
   { id: 'safety-shoes', name: 'נעלי בטיחות', group: 'wait', why: 'נדרשות בדרך כלל בסדנאות. מחכים להנחיות כדי לדעת איזה תקן נדרש.' }
  ] },
  data: { items: [
   { id: 'laptop', name: 'מחשב נייד', group: 'start', expensive: true,
     why: 'כל העבודה בקורס נעשית על המחשב, מהשיעור הראשון.',
     check: 'לפני שמחליפים: בדקו שהמחשב מריץ את Excel ואת כלי הניתוח של הקורס ושיש בו מספיק זיכרון לקבצים גדולים.' },
   { id: 'monitor', name: 'מסך נוסף', group: 'pref', expensive: true, why: 'נוח לעבודה עם טבלאות גדולות ודוחות. לא חובה.',
     check: 'מסך קיים עם חיבור מתאים למחשב בדרך כלל מספיק.' }
  ] }
 }
};
