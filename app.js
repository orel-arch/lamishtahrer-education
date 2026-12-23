/* Local functional prototype. No API, tracking network requests or server writes. */
(() => {
 'use strict';
 const L = window.EducationLogic;
 const DATA_KEY = 'lamishtahrer-education-content-v1';
 const CHECK_KEY = 'lamishtahrer-education-checklist-v1';
 const clone = value => JSON.parse(JSON.stringify(value));
 function read(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
 let db = read(DATA_KEY, clone(window.EDUCATION_DEFAULTS));
 if (!db || db.version !== 1 || !Array.isArray(db.categories) || !db.home) db = clone(window.EDUCATION_DEFAULTS);
 // Content saved before the study tools existed: add the new tool pages and the new home entry.
 for (const c of window.EDUCATION_DEFAULTS.categories) if (!db.categories.some(x=>x.id===c.id)) db.categories.push(clone(c));
 if (!db.admissions.length&&!db.institutions.length){db.institutions=clone(window.EDUCATION_DEFAULTS.institutions);db.admissions=clone(window.EDUCATION_DEFAULTS.admissions);}
 // Empty catalogs: demo items (demo-content.js) plus the real scholarships from tools-data.js, so topic pages are not blank.
if (['products','courses','benefits','scholarships'].every(k=>!(db[k]||[]).length)) {
 const demo=window.EDUCATION_DEMO||{};for(const k of ['products','courses','benefits'])db[k]=clone(demo[k]||[]);
 const T=window.StudyToolsLogic,SD=window.STUDY_TOOLS_DATA,d=new Date(),now=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 db.scholarships=(SD?SD.scholarships:[]).map(x=>{const st=T?T.scholarshipStatus(x,now):'';return {id:x.id,name:x.name,description:x.forWhom||'',category:'scholarship-list',url:x.applyUrl||x.sourceUrl||'',provider:x.provider||'',audience:x.forWhom||'',eligibility:(x.conditions||[]).join(' · '),amount:x.amount||'',commitment:x.volunteering==='yes'?'נדרשת התנדבות או חונכות':x.volunteering==='no'?'לא נדרשת התנדבות':'בחלק מהמסלולים',registration:st==='open'?'פתוחה':st==='closed'?'סגורה':'טרם אומת',dates:x.deadline?x.deadline.split('-').reverse().join('.'):(x.deadlineNote||''),reviewed:x.checked||'',source:x.sourceUrl||'',demo:'no',status:'published',seoTitle:'',metaDescription:''};});
}
if (db.home.ctaPath==='/tools/checklist'&&db.home.ctaLabel==='בואו נעשה סדר') db.home={...db.home,...clone(window.EDUCATION_DEFAULTS.home)};
 let checks = read(CHECK_KEY, {});
 if (!checks || typeof checks !== 'object' || Array.isArray(checks)) checks = {};
 let adminType = 'home';
 const main = document.getElementById('main');
 const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const money = value => new Intl.NumberFormat('he-IL',{style:'currency',currency:'ILS',maximumFractionDigits:2}).format(value);
 const icons = {
  book:'<path d="M3 4h7a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H3z"/><path d="M21 4h-5a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h4z"/>',
  bag:'<rect x="5" y="7" width="14" height="14" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2M8 13h8M8 17h8"/>',
  spark:'<path d="m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/>',
  gift:'<path d="M3 8h18v5H3zM5 13v8h14v-8M12 8v13"/><path d="M12 8C3 9 5 0 9 3l3 5c9 1 7-8 3-5z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  tag:'<path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="7.5" cy="7.5" r="1"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  arrow:'<path d="m6 9 6 6 6-6"/>'
 };
 const icon = name => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.book}</svg>`;
 function toast(message) { const el=document.getElementById('toast');el.textContent=message;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.textContent='',4500); }
 function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value));return true; } catch { toast('השמירה בדפדפן אינה זמינה. השינויים פעילים עד סגירת החלון.');return false; } }
 function track(event,type,id) { const payload=L.eventPayload(event,type,id); window.dispatchEvent(new CustomEvent('education:analytics',{detail:payload})); if(Array.isArray(window.dataLayer)) window.dataLayer.push(payload); }
 const roots = () => db.categories.filter(c=>!c.parent);
 const children = id => db.categories.filter(c=>c.parent===id);
 const category = id => db.categories.find(c=>c.id===id);
 function catPath(c) { const parent=category(c.parent);return parent?`/${parent.slug}/${c.slug}`:`/${c.slug}`; }
 function routePath() { return location.hash.slice(1).split('?')[0] || '/'; }
 function internal(path) { return path==='/' || path==='/admin' || db.categories.some(c=>catPath(c)===path); }
 function link(path,label,cls='',attrs='') { return `<a class="${e(cls)}" href="#${e(path)}" ${attrs}>${e(label)}</a>`; }
 function external(url,label,id,type,commercial=false) { const safe=L.safeUrl(url);return safe?`<a class="text-link" href="${e(safe)}" target="_blank" rel="noopener noreferrer${commercial?' sponsored nofollow':''}" data-partner="${e(id||'')}" data-kind="${e(type||'source')}">${e(label)} ↗</a>`:''; }
 function empty(title,text) {return `<div class="empty"><h3>${e(title)}</h3><p>${e(text)}</p></div>`;}
 function setMeta(title,description) {document.title=title || 'לימודים | למשתחרר';document.querySelector('meta[name=description]').content=description || '';}
 function breadcrumbs(items) {return `<nav class="breadcrumbs" aria-label="פירורי לחם">${link('/','בית')}${items.map((x,i)=>`<span aria-hidden="true">/</span>${i===items.length-1?`<span aria-current="page">${e(x.name)}</span>`:link(x.path,x.name)}`).join('')}</nav>`;}
 function pageTop(title,description,items) {return `${breadcrumbs(items||[{name:title}])}<div class="page-heading"><h1>${e(title)}</h1><p>${e(description)}</p></div>`;}
 function renderHeader() {
  if(window.SiteSketch){document.getElementById('header').innerHTML=window.SiteSketch.header(routePath(),toolHelpers);return;}
  const path=routePath();
  document.getElementById('header').innerHTML=`<div class="container brand-row"><a class="brand" href="#/" aria-label="למשתחרר לימודים, עמוד הבית"><img src="assets/logo.svg" alt="למשתחרר" width="166" height="45"><span class="brand-label">לימודים</span></a><span class="header-note">כל מה שצריך, לקראת הפרק הבא.</span>${link('/tools/checklist','הצ׳קליסט שלי ←','btn outline small')}</div><div class="nav-shell"><nav class="container" aria-label="ניווט ראשי"><button class="nav-toggle" aria-expanded="false" aria-controls="main-nav">☰ &nbsp; כל התחומים</button><ul id="main-nav" class="main-nav">${roots().map(c=>`<li class="nav-item"><a class="nav-link ${path.startsWith(catPath(c))?'active':''}" href="#${e(catPath(c))}">${e(c.name)}</a>${children(c.id).length?`<button class="arrow" aria-label="תתי קטגוריות: ${e(c.name)}" aria-expanded="false" aria-controls="sub-${e(c.id)}">${icon('arrow')}</button><ul class="submenu" id="sub-${e(c.id)}" hidden>${children(c.id).map(s=>`<li>${link(catPath(s),s.name)}</li>`).join('')}</ul>`:''}</li>`).join('')}</ul></nav></div>`;
 }
 function renderFooter() {if(window.SiteSketch){document.getElementById('footer').innerHTML=window.SiteSketch.footer(toolHelpers);return;}document.getElementById('footer').innerHTML=`<div class="footer"><div class="container"><div class="footer-top"><div><img src="assets/logo.svg" alt="למשתחרר"><p>מהשחרור, דרך הלימודים, ולצעד הבא.</p></div><div class="footer-links"><div><strong>מתקדמים ללימודים</strong>${link('/preparation','הכנה לתואר')}${link('/scholarships','מלגות')}${link('/equipment','ציוד ללימודים')}</div><div><strong>הכלים שלכם</strong>${link('/tools/study-direction','מה מתאים לי ללמוד?')}${link('/scholarships/finder','אילו מלגות כדאי לבדוק?')}${link('/equipment/start-list','צ׳קליסט ציוד ללימודים')}${link('/tools/checklist','הצ׳קליסט שלי')}${link('/tools/admissions','השוואת תנאי קבלה')}${link('/tools/budget','מחשבון תקציב')}</div><div><strong>עוד בלמשתחרר</strong><a href="https://lamishtahrer.co.il/" target="_blank" rel="noopener noreferrer">האתר הראשי ↗</a><a href="https://travel.lamishtahrer.co.il/" target="_blank" rel="noopener noreferrer">הטיול הגדול ↗</a>${link('/admin','ניהול הסקיצה')}</div></div></div><div class="footer-bottom"><span>סקיצה פונקציונלית מקומית. התוכן המסחרי ותנאי הקבלה ממתינים להזנה ולאימות.</span><span>קישורי שותפים מסומנים באופן מפורש.</span></div></div></div>`;}
 function progress() {const done=db.checklist.filter(x=>checks[x.id]).length;return {done,total:db.checklist.length,percent:db.checklist.length?Math.round(done/db.checklist.length*100):0};}
 function miniChecklist() {const p=progress();return `<div class="step-grid">${db.checklist.slice(0,4).map((x,i)=>`<article class="mini-step ${checks[x.id]?'done':''}"><span class="num">שלב ${String(i+1).padStart(2,'0')}</span><label><input type="checkbox" data-check="${e(x.id)}" ${checks[x.id]?'checked':''}><span><h3>${e(x.title)}</h3></span></label>${link(x.path,'לצעד הזה ←','small text-link')}</article>`).join('')}</div><div class="progress-summary"><span data-progress-text>${p.done} מתוך ${p.total} צעדים הושלמו</span><div class="progress-track"><span data-progress-bar style="width:${p.percent}%"></span></div><span>נשמר בדפדפן שלכם</span></div>`;}
 function homePage() {
  setMeta(db.home.seoTitle,db.home.description);
  const benefits=L.published(db.benefits).filter(x=>x.featured==='yes'&&isVisible('benefits',x)).slice(0,3);
  main.innerHTML=`<section class="hero"><div class="container hero-grid"><div class="hero-main guide-panel"><div class="eyebrow">שאלון קצר, 5 שאלות</div><h1>${e(db.home.title)}</h1><p>${e(db.home.intro)}</p><div class="hero-actions">${link(internal(db.home.ctaPath)?db.home.ctaPath:'/tools/study-direction',db.home.ctaLabel+' ←','btn primary wide-mobile')}</div><p class="hero-note">כבר יודעים מה ללמוד? ${link('/tools/study-direction?view=all','לכל כיווני הלימוד','text-link')}</p></div><div class="hero-side">${link('/scholarships/finder','','entry-card','aria-label="מציאת מלגה: אילו מלגות כדאי לבדוק"').replace('></a>',`><span class="icon-box">${icon('gift')}</span><strong>מציאת מלגה</strong><span>מסננים לפי שלב, אזור ומוסד, ומכינים מסמכים להגשה.</span><span class="entry-go">למאתר המלגות ←</span></a>`)}${link('/equipment/start-list','','entry-card','aria-label="ציוד לתחילת הלימודים: מה באמת צריך לקנות"').replace('></a>',`><span class="icon-box">${icon('bag')}</span><strong>ציוד לתחילת הלימודים</strong><span>מה צריך עכשיו, מה לחכות להנחיות החוג ומה לפי העדפה.</span><span class="entry-go">לצ׳קליסט הציוד ←</span></a>`)}</div></div></section><section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">מתחילים לעשות סדר</div><h2>מה נשאר עד היום הראשון?</h2><p>צ׳קליסט קטן לצעדים הגדולים. סמנו מה כבר עשיתם.</p></div>${link('/tools/checklist','לצ׳קליסט המלא ←','text-link')}</div>${miniChecklist()}</div></section><section class="section soft"><div class="container admissions-banner"><div><div class="eyebrow">בודקים לפני שנרשמים</div><h2>אותו תואר.<br>דרישות שונות.</h2><p>חפשו תחום לימודים והשוו את תנאי הקבלה בין תוכניות ומוסדות. עם מקורות, שנת הרשמה ותאריך בדיקה.</p>${link('/tools/admissions','לכלי השוואת תנאי הקבלה ←','btn dark')}</div><div class="mock-search"><div class="search-line">${icon('search')}<strong>מה תרצו ללמוד?</strong></div><p>מקום אחד לבדיקת הדרישות</p><div class="label-pills"><span class="pill">בגרות</span><span class="pill">פסיכומטרי</span><span class="pill">אנגלית</span><span class="pill">מסלולי קבלה</span></div><p class="small" style="margin:20px 0 0">נתונים רשמיים מהאוניברסיטה העברית, הטכניון ואוניברסיטת חיפה. מוסדות נוספים בדרך.</p></div></div></section><section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">לכל שלב בדרך</div><h2>${e(db.home.aboutTitle)}</h2><p>${e(db.home.aboutText)}</p></div></div><div class="three-grid"><article class="info-card"><div class="icon-box">${icon('book')}</div><h3>מגיעים מוכנים</h3><p>פסיכומטרי, אנגלית או בגרויות. בודקים מה נדרש במסלול שלכם.</p>${link('/preparation','לאפשרויות ההכנה ←','text-link')}</article><article class="info-card"><div class="icon-box">${icon('grid')}</div><h3>יודעים איפה עומדים</h3><p>מחברים את שכר הלימוד, ההוצאות וההכנסות לתקציב ברור.</p>${link('/tools/budget','לתכנון התקציב ←','text-link')}</article><article class="info-card"><div class="icon-box">${icon('bag')}</div><h3>קונים לפי הצורך</h3><p>מחשב, תיק או ציוד מקצועי. מתאימים את הבחירה למסלול ולתקציב.</p>${link('/equipment','לציוד ללימודים ←','text-link')}</article></div></div></section><section class="section soft"><div class="container"><div class="section-head"><div><div class="eyebrow">עוד קצת עזרה בדרך</div><h2>הטבות נבחרות</h2></div>${link('/benefits','לכל ההטבות ←','text-link')}</div>${benefits.length?`<div class="cards">${benefits.map(x=>itemCard('benefits',x)).join('')}</div>`:empty('ההטבות בדרך','כאן יוצגו הטבות של שותפים לאחר הוספת פרטים מאומתים. אפשר לנסות הוספה דרך ניהול הסקיצה.')}</div></section>`;
 }
 function checklistPage() {
  const p=progress();
  main.innerHTML=`<div class="container page-wrap">${pageTop('כל צעד, קצת יותר מוכנים.','ההתקדמות נשמרת בדפדפן הזה בלבד, ללא חשבון. אפשר לחזור ולשנות בכל רגע.',[{name:'כלים',path:'/tools'},{name:'צ׳קליסט לקראת הלימודים'}])}<div class="check-layout"><ul class="checklist">${db.checklist.map(x=>`<li class="${checks[x.id]?'done':''}"><label><input type="checkbox" data-check="${e(x.id)}" ${checks[x.id]?'checked':''}><span><strong>${e(x.title)}</strong><small>${e(x.description)}</small></span></label>${link(x.path,'לצעד הזה ←','text-link')}</li>`).join('')}</ul><aside class="check-aside"><div class="eyebrow">הדרך שלכם</div><div class="progress-big" data-progress-percent>${p.percent}%</div><p data-progress-text>${p.done} מתוך ${p.total} צעדים הושלמו</p><div class="progress-track"><span data-progress-bar style="width:${p.percent}%"></span></div><p class="small">אין סדר חובה. אפשר להתחיל מהצעד שהכי רלוונטי לכם עכשיו.</p><button id="reset-checklist" class="btn outline small">איפוס ההתקדמות</button></aside></div></div>`;
  document.getElementById('reset-checklist').onclick=()=>{if(confirm('לאפס את סימוני הצ׳קליסט בדפדפן הזה?')){checks={};save(CHECK_KEY,checks);checklistPage();toast('הצ׳קליסט אופס');}};
 }
 const budgetGroups=[['עלויות שנתיות וחד־פעמיות',[['tuition','שכר לימוד שנתי'],['equipment','ציוד (חד־פעמי)'],['moving','מעבר דירה (חד־פעמי)'],['oneOff','הוצאה חד־פעמית נוספת']]],['הוצאות חודשיות',[['housing','דיור'],['bills','חשבונות'],['food','מזון'],['transport','תחבורה'],['other','הוצאות חודשיות נוספות']]],['הכנסות',[['work','הכנסה חודשית מעבודה'],['income','הכנסה חודשית נוספת'],['scholarships','מלגות שנתיות']]]];
 function budgetPage() {
  main.innerHTML=`<div class="container page-wrap">${pageTop('כמה תעלה שנת הלימודים?','הזינו סכומים בשקלים וקבלו תמונה שנתית וחודשית. החישוב מתייחס ל־12 חודשים.',[{name:'כלים',path:'/tools'},{name:'מחשבון תקציב סטודנט'}])}<div class="budget-layout"><div><div class="budget-actions"><button id="budget-example" class="btn outline small">מילוי סכומים לדוגמה</button><button id="budget-reset" class="btn outline small">ניקוי כל השדות</button></div><p id="example-note" class="notice" hidden>נתוני הדגמה בלבד, אינם אומדן של עלויות לימודים או מחיה.</p><form id="budget-form" novalidate>${budgetGroups.map(([title,fields])=>`<fieldset class="budget-group"><legend>${title}</legend><div class="field-grid">${fields.map(([key,label])=>`<label class="field" for="b-${key}">${label}<div class="input-money"><input id="b-${key}" name="${key}" type="number" inputmode="decimal" min="0" max="100000000" step="0.01" placeholder="0" aria-describedby="budget-error"><span>₪</span></div></label>`).join('')}</div></fieldset>`).join('')}<p class="error" id="budget-error" role="alert"></p></form></div><aside class="budget-result" aria-label="תוצאות התקציב"><h2>השנה שלכם, במספרים</h2><p class="small">כל ההוצאות וההכנסות במקום אחד</p><div id="budget-output" aria-live="polite" aria-atomic="true"></div><div class="notice">הוצאות חודשיות והכנסות חודשיות מוכפלות ב־12. שכר לימוד, מלגות שנתיות והוצאות חד־פעמיות נספרים פעם אחת בלבד.</div><p class="small">הסכומים אינם נשמרים ואינם נשלחים לשרת. הממוצע החודשי הוא פריסה לצורכי תכנון, ולא תזרים לפי מועדי תשלום.</p></aside></div></div>`;
  const form=document.getElementById('budget-form');form.onsubmit=ev=>ev.preventDefault();
  function update() { const error=document.getElementById('budget-error');try {
    for(const input of form.querySelectorAll('input')) {input.removeAttribute('aria-invalid');if(!input.validity.valid){input.setAttribute('aria-invalid','true');throw new Error('יש להזין סכומים לא שליליים, עד 100,000,000 ₪ ועד שתי ספרות אחרי הנקודה.');}}
    const r=L.calculateBudget(Object.fromEntries(new FormData(form)));error.textContent='';
    document.getElementById('budget-output').innerHTML=`<div class="budget-row"><span>סך הוצאות שנתי</span><strong>${money(r.expenses)}</strong></div><div class="budget-row"><span>ממוצע הוצאות לחודש</span><strong>${money(r.monthlyExpenses)}</strong></div><div class="budget-row"><span>סך הכנסות שנתי</span><strong>${money(r.income)}</strong></div><div class="budget-balance"><span>${r.balance<0?'פער תקציבי שנתי':r.balance>0?'עודף תקציבי שנתי':'תקציב שנתי מאוזן'}</span><strong>${money(Math.abs(r.balance))}</strong><p>${r.balance<0?'פער':r.balance>0?'עודף':'יתרה'} חודשי ממוצע: ${money(Math.abs(r.monthlyBalance))}</p></div>`;
   }catch(err){error.textContent=err.message;document.getElementById('budget-output').innerHTML='<p>יש לתקן את הסכומים המסומנים כדי לחשב את התקציב.</p>';}}
  let tracked=false;form.oninput=()=>{update();if(!tracked){track('tool_use','budget');tracked=true;}};
  document.getElementById('budget-example').onclick=()=>{const demo={tuition:12000,housing:2500,bills:350,food:1200,transport:250,other:400,equipment:3500,moving:1000,oneOff:0,work:4500,income:500,scholarships:10000};for(const key of L.budgetKeys) form.elements[key].value=demo[key];document.getElementById('example-note').hidden=false;update();track('tool_use','budget_example');};
  document.getElementById('budget-reset').onclick=()=>{form.reset();document.getElementById('example-note').hidden=true;update();};update();
 }
 const admissionFields=[['bagrut','דרישות בגרות'],['psychometric','דרישות פסיכומטרי'],['weighted','ציון התאמה / שקלול'],['math','מתמטיקה ומקצועות נוספים'],['english','דרישות אנגלית וסיווג'],['additional','תנאים נוספים'],['alternatives','מסלולי קבלה חלופיים']];
 function admissionRows() {return db.admissions.map(x=>({...x,institution:db.institutions.find(y=>y.id===x.institutionId)?.name||''}));}
 function isVisible(type,x) {
  if(type==='admissions') return !!(x.program&&x.year&&db.institutions.some(i=>i.id===x.institutionId&&i.status==='published'));
  if(!x.name||!x.description||!L.safeUrl(x.url)) return false;
  if(type==='products'&&!L.safeUrl(x.image)&&x.demo!=='yes') return false;
  if(type==='benefits'&&x.expires&&x.expires<today()) return false;
  return true;
 }
 const detailFields={products:[['audience','למי מתאים']],courses:[['audience','קהל יעד'],['mode','אופן הלמידה']],scholarships:[['provider','הגוף המעניק'],['audience','קהל יעד'],['eligibility','תנאי זכאות'],['amount','סכום'],['commitment','מחויבות נדרשת'],['registration','מצב הרשמה'],['dates','מועדי הרשמה']],benefits:[['provider','ספק'],['terms','תנאי מימוש'],['expires','תוקף']]};
 function itemCard(type,x,detail=false) {
  const commercial=['products','courses','benefits'].includes(type);
  const provider=db.partners.find(p=>p.id===x.partnerId)?.name||x.provider;
  const heading=detail?'h1':'h3';
  return `<article class="content-card">${x.demo==='yes'?'<span class="tag demo">נתוני הדגמה בלבד</span>':''}${commercial?'<span class="tag">תוכן מסחרי · קישור שותפים</span>':''}${type==='products'?(L.safeUrl(x.image)?`<img src="${e(L.safeUrl(x.image))}" alt="${e(x.name)}" loading="lazy" referrerpolicy="no-referrer">`:`<div class="product-ph" aria-hidden="true">${icon('grid')}<span>תמונת מוצר תתווסף</span></div>`):''}<${heading}>${e(x.name)}</${heading}>${provider?`<strong>${e(provider)}</strong>`:''}<p>${e(x.description)}</p><dl class="meta-list">${(detailFields[type]||[]).map(([key,label])=>`<dt>${label}</dt><dd>${e(x[key]||'טרם אומת')}</dd>`).join('')}${type==='courses'&&x.verified==='yes'?['price','duration','offer'].filter(key=>x[key]).map(key=>`<dt>${({price:'מחיר',duration:'משך',offer:'הטבה'})[key]}</dt><dd>${e(x[key])}</dd>`).join(''):''}</dl>${x.reviewed?`<small>בדיקה אחרונה: ${e(x.reviewed)}</small>`:''}${detail?'':link(`/item/${type}/${x.id}`,'לכל הפרטים ←','text-link')}${external(x.url,type==='scholarships'?'לאתר הרשמי':type==='products'?'לרכישה אצל השותף':'לפרטים אצל השותף',x.id,type,commercial)}</article>`;
 }
 const toolInfo={gear:['start-gear','מה באמת צריך לקנות ללימודים?','בוחרים תחום ומסמנים מה כבר יש. הרשימה נשמרת במכשיר.'],scholarships:['scholarship-finder','אילו מלגות כדאי לי לבדוק?','מסננים לפי שלב, אזור ומוסד, ומכינים את המסמכים להגשה.']};
 function toolPromo(root,c) {const t=toolInfo[root.id],tc=t&&category(t[0]);if(!tc||tc.id===c.id)return '';return `<div class="tool-promo"><div><span class="tag">כלי</span><h2>${e(t[1])}</h2><p>${e(t[2])}</p></div>${link(catPath(tc),'לכלי ←','btn primary')}</div>`;}
 function categoryPage(c) {
  const parent=category(c.parent),root=parent||c, kids=children(c.id);
  const type=({gear:'products',courses:'courses',prep:'courses',scholarships:'scholarships',benefits:'benefits'})[root.id];
  main.innerHTML=`<div class="container page-wrap">${pageTop(c.name,c.description,parent?[{name:parent.name,path:catPath(parent)},{name:c.name}]:undefined)}${window.SiteSketch?window.SiteSketch.categoryExtras(c.id,root.id,toolHelpers):''}${kids.length?`<div class="category-tabs">${kids.map(k=>link(catPath(k),k.name)).join('')}</div>`:parent?`<div class="category-tabs">${link(catPath(parent),'הכל')}${children(parent.id).map(k=>link(catPath(k),k.name,k.id===c.id?'active':'')).join('')}</div>`:''}${toolPromo(root,c)}${root.id==='tools'?`<div class="cards">${kids.map(k=>`<article class="content-card"><div class="icon-box">${icon('grid')}</div><h2>${e(k.name)}</h2><p>${e(k.description)}</p>${link(catPath(k),'לכלי המלא ←','btn')}</article>`).join('')}</div>`:type?`<div class="filters ${type==='scholarships'?'three':''}"><label class="field" for="catalog-search">חיפוש<input id="catalog-search" type="search" placeholder="מה מחפשים?"></label>${type==='scholarships'?'<label class="field" for="audience-filter">קהל יעד<select id="audience-filter"><option value="">כל הקהלים</option></select></label><label class="field" for="status-filter">מצב הרשמה<select id="status-filter"><option value="">כל המצבים</option><option>פתוחה</option><option>סגורה</option><option>טרם אומת</option></select></label>':`<label class="field" for="category-filter">קטגוריה<select id="category-filter"><option value="">כל הקטגוריות</option></select></label>`}</div><p id="catalog-count" class="small" role="status"></p><div id="catalog-results"></div>`:empty('התוכן בהכנה','אפשר להוסיף תוכן לקטגוריה דרך הניהול.')}</div>`;
  if(!type)return;
  const rows=L.published(db[type]).filter(x=>isVisible(type,x)&& (c.id==='benefits'||c.id==='all-benefits'||c.id==='scholarship-list'||(c.parent?x.category===c.id:(x.category===c.id||kids.some(k=>k.id===x.category)))));
  const filter=document.getElementById(type==='scholarships'?'audience-filter':'category-filter');
  const options=type==='scholarships'?[...new Set(rows.map(x=>x.audience).filter(Boolean))].map(v=>[v,v]):[...new Set(rows.map(x=>x.category).filter(Boolean))].map(v=>[v,category(v)?.name||v]);
  filter.innerHTML+=options.map(([value,label])=>`<option value="${e(value)}">${e(label)}</option>`).join('');
  const update=()=>{const q=document.getElementById('catalog-search').value.trim().toLowerCase(),s=document.getElementById('status-filter')?.value;const matches=rows.filter(x=>(!q||[x.name,x.description,x.provider].join(' ').toLowerCase().includes(q))&&(!filter.value||(type==='scholarships'?x.audience:x.category)===filter.value)&&(!s||(x.registration||'טרם אומת')===s));document.getElementById('catalog-count').textContent=matches.length===1?'תוצאה אחת':`${matches.length} תוצאות`;document.getElementById('catalog-results').innerHTML=matches.length?`<div class="cards">${matches.map(x=>itemCard(type,x)).join('')}</div>`:empty(rows.length?'לא נמצאו תוצאות':'התוכן כאן מתעדכן',rows.length?'נסו לשנות את החיפוש או הסינון.':'לא מוצגים פריטים ריקים או שותפים פיקטיביים. אפשר להוסיף רשומה עם פרטים וקישור תקין דרך ניהול הסקיצה.');};
  document.getElementById('catalog-search').oninput=update;filter.onchange=update;if(document.getElementById('status-filter'))document.getElementById('status-filter').onchange=update;update();
 }
 // Prototype CMS: inputs, draft/published/hidden state, editable taxonomy and safe JSON handoff.
 function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
 const common=[['name','שם','text',true],['description','תיאור קצר','textarea',true],['category','קטגוריה','category',true],['url','קישור רשמי / שותף','url',true],['reviewed','תאריך בדיקה','date'],['source','מקור לאימות','url'],['demo','נתוני הדגמה','yesno'],['seoTitle','כותרת SEO'],['metaDescription','תיאור מטא','textarea']];
 const schemas={
 home:[['title','כותרת ראשית','textarea',true],['intro','טקסט פתיחה','textarea',true],['ctaLabel','טקסט הכפתור'],['ctaPath','יעד הכפתור','path'],['aboutTitle','כותרת אזור ההסבר'],['aboutText','טקסט אזור ההסבר','textarea'],['seoTitle','כותרת SEO'],['description','תיאור מטא','textarea']],
 categories:[['name','שם הקטגוריה','text',true],['parent','קטגוריית אב','parent'],['slug','מזהה בכתובת (באנגלית)','slug',true],['description','הסבר קצר','textarea'],['seoTitle','כותרת SEO'],['metaDescription','תיאור מטא','textarea']],
 checklist:[['title','שם המשימה','text',true],['description','הסבר קצר','textarea'],['path','קישור לצעד הבא','path']],
 partners:[['name','שם השותף','text',true],['description','תיאור','textarea'],['url','אתר השותף','url',true]],
 institutions:[['name','שם המוסד','text',true],['url','אתר רשמי','url',true],['calculatorUrl','מחשבון סכם רשמי','url']],
 products:[...common,['partnerId','שותף','partner'],['image','כתובת תמונת מוצר','url',true],['audience','למי מתאים','textarea',true]],
 courses:[...common,['partnerId','שותף','partner'],['provider','ספק'],['audience','קהל יעד'],['mode','אופן הלמידה'],['verified','המחיר, המשך וההטבה אומתו','yesno'],['price','מחיר (מוצג רק לאחר אימות)'],['duration','משך (מוצג רק לאחר אימות)'],['offer','הטבה (מוצגת רק לאחר אימות)']],
 scholarships:[...common,['provider','הגוף המעניק'],['audience','קהל יעד'],['eligibility','תנאי זכאות','textarea'],['amount','סכום, אם אומת'],['commitment','מחויבות נדרשת','textarea'],['registration','מצב הרשמה','registration'],['dates','מועדי הרשמה','textarea']],
 benefits:[...common,['partnerId','שותף','partner'],['provider','ספק'],['terms','תנאי מימוש','textarea'],['expires','תאריך תפוגה','date'],['featured','הצגה בהטבות נבחרות','yesno']],
 admissions:[['degree','תחום / תואר','text',true],['institutionId','מוסד','institution',true],['program','שם תוכנית מדויק','text',true],['year','שנת הרשמה','text',true],...admissionFields.map(([key,label])=>[key,label,'textarea']),['psychoMin','פסיכומטרי: ציון מינימום שפורסם (מספר, אופציונלי)'],['psychoDirect','פסיכומטרי: סף לקבלה ישירה (מספר, אופציונלי)'],['url','קישור לתנאי הקבלה הרשמיים','url',true],['programUrl','קישור רשמי לתוכנית','url',true],['reviewed','תאריך בדיקה אחרון','date'],['verified','דרישות הרשומה אומתו מול המוסד','yesno'],['demo','נתוני הדגמה','yesno']]
 };
 const labels={home:'עמוד הבית',categories:'קטגוריות ותתי קטגוריות',checklist:'משימות בצ׳קליסט',partners:'שותפים',products:'מוצרים',courses:'קורסים',scholarships:'מלגות',benefits:'הטבות',institutions:'מוסדות',admissions:'תוכניות ותנאי קבלה'};
 function adminPage() {
  main.innerHTML=`<div class="container page-wrap">${pageTop('ניהול הסקיצה','מסך הדגמה מקומי למפתח. השינויים נשמרים בדפדפן הזה, ואפשר לייצא אותם לקובץ.') }<div class="notice">זה אינו ניהול WordPress. ״פרסום״ כאן מציג רשומה בסקיצה המקומית בלבד. אין התחברות, שרת תוכן או העלאה לאוויר. אין להזין פרטים אישיים.</div><div class="admin-toolbar"><div class="budget-actions"><button id="export-data" class="btn outline small">ייצוא התוכן לקובץ</button><button id="import-data" class="btn outline small">טעינת קובץ תוכן</button><input id="import-file" type="file" accept="application/json,.json" hidden></div><span class="small">גרסה 01 / סקיצה פונקציונלית</span></div><div class="admin-layout"><nav class="admin-nav" aria-label="אזורי ניהול">${Object.entries(labels).map(([key,label])=>`<button data-admin-type="${key}" class="${adminType===key?'active':''}">${label}</button>`).join('')}</nav><section class="admin-panel" id="admin-panel"></section></div></div>`;
  main.querySelectorAll('[data-admin-type]').forEach(b=>b.onclick=()=>{adminType=b.dataset.adminType;adminPage();});
  document.getElementById('export-data').onclick=()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='education-content.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('קובץ התוכן יוצא. אפשר להעביר אותו יחד עם הסקיצה למפתח.');};
  document.getElementById('import-data').onclick=()=>document.getElementById('import-file').click();
  document.getElementById('import-file').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{if(f.size>2000000)throw new Error('הקובץ גדול מדי');const incoming=JSON.parse(await f.text());validateImport(incoming);if(!confirm('טעינת הקובץ תחליף את תוכן הסקיצה בדפדפן. מומלץ לייצא קודם גיבוי. להמשיך?'))return;db=incoming;save(DATA_KEY,db);render();toast('התוכן נטען');}catch(err){toast('לא ניתן לטעון: '+err.message);}};
  adminPanel();
 }
 function validateImport(value) {
  if(!value||value.version!==1||!value.home||typeof value.home!=='object'||Array.isArray(value.home))throw new Error('מבנה קובץ לא תואם');
  for(const type of Object.keys(schemas)) {const rows=type==='home'?[value.home]:value[type];if(!Array.isArray(rows)||rows.length>2000)throw new Error('רשימת תוכן לא תקינה: '+type);const ids=new Set();for(const row of rows){if(!row||typeof row!=='object'||Array.isArray(row))throw new Error('רשומה לא תקינה');if(Object.values(row).some(v=>typeof v!=='string'))throw new Error('ערכי הרשומות חייבים להיות טקסט');if(type!=='home'&&(!/^[a-zA-Z0-9_-]+$/.test(row.id)||ids.has(row.id)))throw new Error('מזהה רשומה שגוי או כפול');ids.add(row.id);if(!['home','categories','checklist'].includes(type)&&!['draft','published','hidden'].includes(row.status))throw new Error('מצב פרסום לא תקין');}}
  const ids=new Set(value.categories.map(x=>x.id)), paths=new Set();for(const c of value.categories){if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.slug))throw new Error('כתובת קטגוריה לא תקינה');if(c.parent&&(!ids.has(c.parent)||value.categories.find(x=>x.id===c.parent).parent))throw new Error('קטגוריית אב לא תקינה');const p=(c.parent||'root')+'/'+c.slug;if(paths.has(p))throw new Error('כתובת קטגוריה כפולה');paths.add(p);}
  for(const original of window.EDUCATION_DEFAULTS.categories){const c=value.categories.find(x=>x.id===original.id);if(!c||c.slug!==original.slug||c.parent!==original.parent)throw new Error('יש לשמור על כתובות עמודי הבסיס');}
  const hasPath=p=>p==='/'||p==='/admin'||value.categories.some(c=>'/'+(c.parent?value.categories.find(a=>a.id===c.parent).slug+'/':'')+c.slug===p);
  if(!hasPath(value.home.ctaPath)||value.checklist.some(c=>!hasPath(c.path)))throw new Error('נמצא קישור פנימי לא קיים');
 }
 function adminPanel(editId) {
  const panel=document.getElementById('admin-panel'),isHome=adminType==='home';
  const rows=isHome?[]:db[adminType];
  panel.innerHTML=`<div class="admin-toolbar"><h2>${labels[adminType]}</h2>${!isHome?'<button id="add-record" class="btn small">הוספת רשומה +</button>':''}</div>${!isHome?`<div class="admin-list">${rows.map(x=>`<div class="admin-record"><span><strong>${e(x.name||x.title||x.program)}</strong><small> ${e(({draft:'טיוטה',published:'מוצג בסקיצה',hidden:'מוסתר'})[x.status]||'')}</small></span><button data-edit="${e(x.id)}">עריכה</button></div>`).join('')||'<p>עדיין אין רשומות. הוסיפו את הפריט הראשון.</p>'}</div>`:''}<div id="editor"></div>`;
  if(!isHome){document.getElementById('add-record').onclick=()=>editForm(null);panel.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>editForm(b.dataset.edit));}
  if(isHome||editId)editForm(editId);
 }
 function editForm(id) {
  const isHome=adminType==='home',record=isHome?db.home:db[adminType].find(x=>x.id===id)||{};
  const hasStatus=!['home','categories','checklist'].includes(adminType);
  function field([key,label,kind='text',required=false]) {
   const v=record[key]||'',attr=`name="${key}" id="edit-${key}" ${required?'required':''}`;
   let input;
   let opts=null;
   if(kind==='category'){const parents=({products:['gear'],courses:['courses','prep'],scholarships:['scholarships'],benefits:roots().filter(c=>c.id!=='tools').map(c=>c.id)})[adminType]||[];opts=db.categories.filter(c=>parents.includes(c.id)||parents.includes(c.parent)).map(c=>[c.id,c.name]);}
   if(kind==='parent')opts=roots().filter(c=>c.id!==id).map(c=>[c.id,c.name]);
   if(kind==='partner')opts=L.published(db.partners).map(x=>[x.id,x.name]);
   if(kind==='institution')opts=L.published(db.institutions).map(x=>[x.id,x.name]);
   if(kind==='path')opts=[['/','בית'],...db.categories.map(c=>[catPath(c),c.name])];
   if(kind==='yesno')opts=[['no','לא'],['yes','כן']];
   if(kind==='registration')opts=[['טרם אומת','טרם אומת'],['פתוחה','פתוחה'],['סגורה','סגורה']];
   const locked=adminType==='categories'&&window.EDUCATION_DEFAULTS.categories.some(c=>c.id===id)&&['slug','parent'].includes(key);
   if(opts)input=`<select ${attr} ${locked?'disabled':''}>${!['yesno','registration','path'].includes(kind)?'<option value="">בחירה...</option>':''}${opts.map(([value,text])=>`<option value="${e(value)}" ${value===v?'selected':''}>${e(text)}</option>`).join('')}</select>`;
   else if(kind==='textarea')input=`<textarea ${attr} maxlength="6000">${e(v)}</textarea>`;
   else input=`<input ${attr} type="${['url','date'].includes(kind)?kind:'text'}" value="${e(v)}" ${locked?'readonly':''} ${kind==='slug'?'pattern="[a-z0-9]+(-[a-z0-9]+)*"':''} maxlength="1000">`;
   return `<label class="field ${kind==='textarea'?'wide':''}" for="edit-${key}">${e(label)}${required?' *':''}${input}${locked?'<span class="hint">כתובת בסיס קבועה כדי לשמור על הקישורים בסקיצה.</span>':''}</label>`;
  }
  document.getElementById('editor').innerHTML=`<h3>${isHome?'עריכת תוכן':id?'עריכת רשומה':'רשומה חדשה'}</h3>${adminType==='admissions'?'<p class="notice">הוסיפו קודם מוסד במצב ״מוצג בסקיצה״. הזינו רק מידע אמיתי ממקור רשמי. השאירו שדות שלא אומתו ריקים. אין להזין ממוצעי מתקבלים כתנאי סף.</p>':''}<form id="admin-form" class="admin-form">${schemas[adminType].map(field).join('')}${hasStatus?`<label class="field">מצב הרשומה<select name="status"><option value="draft" ${record.status==='draft'?'selected':''}>טיוטה</option><option value="published" ${record.status==='published'?'selected':''}>מוצג בסקיצה המקומית</option><option value="hidden" ${record.status==='hidden'?'selected':''}>מוסתר</option></select></label>`:''}<p id="admin-error" class="error wide" role="alert"></p><div class="actions wide"><button type="submit" class="btn">שמירה בסקיצה</button><button type="button" id="cancel-edit" class="btn outline">סגירת העריכה</button></div></form>`;
  document.getElementById('cancel-edit').onclick=()=>{document.getElementById('editor').innerHTML='';};
  document.getElementById('admin-form').onsubmit=ev=>{
   ev.preventDefault();const values=Object.fromEntries(new FormData(ev.target));const error=document.getElementById('admin-error');
   for(const [key,label,kind] of schemas[adminType])if(values[key]){values[key]=values[key].trim();if(kind==='url'&&!L.safeUrl(values[key])){error.textContent=`${label}: נדרש קישור http או https תקין`;return;}}
   if(adminType==='categories'&&values.parent&&children(id).length){error.textContent='קטגוריה שיש לה תתי קטגוריות צריכה להישאר ראשית';return;}
   for(const key of ['psychoMin','psychoDirect'])if(values[key]&&!/^([2-7]\d\d|800)$/.test(values[key])){error.textContent='ציון פסיכומטרי חייב להיות מספר שלם בין 200 ל־800, או ריק';return;}
   if(values.verified==='yes'&&!values.reviewed){error.textContent='יש לציין תאריך בדיקה לפני סימון מידע כמאומת';return;}
   if(values.reviewed&&values.reviewed>today()){error.textContent='תאריך הבדיקה אינו יכול להיות בעתיד';return;}
   const updated={...record,...values};if(!isHome)updated.id=id||`item-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
   if(values.status==='published'&&['products','courses','benefits','scholarships','admissions'].includes(adminType)&&!isVisible(adminType,updated)){error.textContent='להצגה נדרשים פרטים וקישור תקינים. מוצר דורש תמונה, ותוכנית קבלה דורשת מוסד מוצג. הטבה שפג תוקפה אינה מוצגת.';return;}
   const previous=clone(db);
   if(isHome)db.home=updated;else if(id)db[adminType]=db[adminType].map(x=>x.id===id?updated:x);else db[adminType].push(updated);
   try{validateImport(db);}catch(err){db=previous;error.textContent=err.message;return;}
   save(DATA_KEY,db);renderHeader();renderFooter();adminPanel();toast('נשמר. השינוי מופיע בסקיצה המקומית.');
  };
 }
 function closeMenus() {document.querySelectorAll('.arrow').forEach(b=>b.setAttribute('aria-expanded','false'));document.querySelectorAll('.submenu').forEach(m=>m.hidden=true);}
 document.addEventListener('click',ev=>{
  const arrow=ev.target.closest('.arrow');if(arrow){const wasOpen=arrow.getAttribute('aria-expanded')==='true';closeMenus();arrow.setAttribute('aria-expanded',String(!wasOpen));document.getElementById(arrow.getAttribute('aria-controls')).hidden=wasOpen;return;}
  const mobile=ev.target.closest('.nav-toggle');if(mobile){const open=mobile.getAttribute('aria-expanded')!=='true';mobile.setAttribute('aria-expanded',String(open));document.getElementById('main-nav').classList.toggle('mobile-open',open);return;}
  if(!ev.target.closest('.nav-item'))closeMenus();
  const partner=ev.target.closest('[data-partner]');if(partner)track('partner_click',partner.dataset.kind,partner.dataset.partner);
  if(ev.target.closest('a[href^="#/"]')){closeMenus();document.getElementById('main-nav')?.classList.remove('mobile-open');document.querySelector('.nav-toggle')?.setAttribute('aria-expanded','false');}
 });
 document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'){const active=document.querySelector('.arrow[aria-expanded=true]');closeMenus();if(active)active.focus();else{const mobile=document.querySelector('.nav-toggle');document.getElementById('main-nav')?.classList.remove('mobile-open');mobile?.setAttribute('aria-expanded','false');if(ev.target.closest&&ev.target.closest('.main-nav'))mobile.focus();}}
  if(ev.key==='ArrowDown'&&ev.target.matches('.arrow')){ev.preventDefault();closeMenus();ev.target.setAttribute('aria-expanded','true');const menu=document.getElementById(ev.target.getAttribute('aria-controls'));menu.hidden=false;menu.querySelector('a')?.focus();}
 });
 document.addEventListener('focusin',ev=>{if(!ev.target.closest('.nav-item'))closeMenus();else document.querySelectorAll('.nav-item').forEach(item=>{if(!item.contains(ev.target)){const b=item.querySelector('.arrow'),menu=item.querySelector('.submenu');if(b)b.setAttribute('aria-expanded','false');if(menu)menu.hidden=true;}});});
 document.addEventListener('change',ev=>{const id=ev.target.dataset.check;if(!id)return;checks[id]=ev.target.checked;save(CHECK_KEY,checks);ev.target.closest('li,.mini-step')?.classList.toggle('done',ev.target.checked);const p=progress();document.querySelectorAll('[data-progress-text]').forEach(el=>el.textContent=`${p.done} מתוך ${p.total} צעדים הושלמו`);document.querySelectorAll('[data-progress-percent]').forEach(el=>el.textContent=p.percent+'%');document.querySelectorAll('[data-progress-bar]').forEach(el=>el.style.width=p.percent+'%');track('tool_use','checklist');});
 function render(focus=false) {
  const path=routePath();renderHeader();renderFooter();
  if(window.SiteSketch&&!render.inited){render.inited=true;window.SiteSketch.init(toolHelpers);}
  const c=db.categories.find(x=>catPath(x)===path);
  setMeta(c?.seoTitle||(c?c.name+' | למשתחרר לימודים':'לימודים | למשתחרר'),c?.metaDescription||c?.description||'סקיצה פונקציונלית מקומית של חטיבת הלימודים');
  if(window.SiteSketch&&window.SiteSketch.handles(path))window.SiteSketch.render(path,toolHelpers);else if(window.StudyTools&&window.StudyTools.handles(path))window.StudyTools.render(path,toolHelpers);else if(path==='/')homePage();else if(path==='/admin')adminPage();else if(path==='/tools/checklist')checklistPage();else if(path==='/tools/budget')budgetPage();else if(c)categoryPage(c);
  else if(path.startsWith('/item/')){const [, ,type,id]=path.split('/'),item=['products','courses','scholarships','benefits'].includes(type)?db[type].find(x=>x.id===id&&x.status==='published'&&isVisible(type,x)):null;if(item){setMeta(item.seoTitle||item.name,item.metaDescription||item.description);const cat=category(item.category);main.innerHTML=`<div class="container page-wrap">${breadcrumbs([...(cat?[{name:cat.name,path:catPath(cat)}]:[]),{name:item.name}])}${itemCard(type,item,true)}</div>`;}else notFound();}
  else notFound();
  if(window.SiteSketch)window.SiteSketch.afterRender();
  if(focus){main.focus({preventScroll:true});window.scrollTo(0,0);}
 }
 const toolHelpers={e,link,track,toast,setMeta,breadcrumbs,notFound:()=>notFound(),admissions:()=>L.published(admissionRows()).filter(x=>isVisible('admissions',x)),institutions:()=>db.institutions.filter(i=>i.status!=='hidden')};
 function notFound(){main.innerHTML=`<div class="container page-wrap">${pageTop('העמוד לא נמצא','אפשר לחזור לבית או לבחור תחום מהניווט.')}${link('/','לעמוד הבית','btn')}</div>`;}
 window.addEventListener('hashchange',()=>render(true));render();
})();
