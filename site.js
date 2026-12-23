/* Site shell and pages of the studies division sketch: header, footer, home, stations, partners,
   money pages, open days, glossary, "my area", developer guide. Content lives in site-data.js. */
(() => {
 'use strict';
 const S = window.SITE_DATA, D = window.STUDY_TOOLS_DATA, T = window.StudyToolsLogic;
 let A; // helpers from app.js
 const main = () => document.getElementById('main');
 const e = v => A.e(v);
 const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
 const fmtDate = iso => iso ? iso.split('-').reverse().join('.') : '';
 const money = n => new Intl.NumberFormat('he-IL', { style: 'currency', currency: 'ILS', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(n);
 const query = () => new URLSearchParams(location.hash.split('?')[1] || '');
 function read(key, fallback) { try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; } }
 const station = id => S.stations.find(s => s.id === id);
 const partner = id => S.partners.find(p => p.id === id);
 const groupOf = id => S.partnerGroups.find(g => g.id === id);
 const STATUS = { live: 'פעיל', new: 'חדש', planned: 'בתכנון' };
 const KEYS = { quiz: 'lamishtahrer-direction-quiz-v1', docs: 'lamishtahrer-scholarship-docs-v1', checklist: 'lamishtahrer-education-checklist-v1', saved: 'lamishtahrer-saved-programs-v1' };

 // ---------- icons (line icons, colour from CSS) ----------
 const ICONS = {
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 15v2c0 1.7 2.7 3 6 3s6-1.3 6-3v-5c0-1.7-2.7-3-6-3"/>',
  book: '<path d="M3 5h7a3 3 0 0 1 3 3v12a3 3 0 0 0-3-3H3z"/><path d="M21 5h-5a3 3 0 0 0-3 3v12a3 3 0 0 1 3-3h5z"/>',
  backpack: '<rect x="5" y="7" width="14" height="14" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2M8 14h8"/>',
  handshake: '<path d="m3 12 4-4 4 2 3-3 7 7-4 4-3-3"/><path d="m7 16 3 3M10 13l3 3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  chat: '<path d="M4 5h16v11H8l-4 4z"/>',
  arrow: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  pie: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9M12 8c-1.5-3-5-3.5-5-1s3 1 5 1c2 0 5 1.5 5-1s-3.5-2-5 1"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>'
 };
 const icon = (name, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.book}</svg>`;

 // ---------- header / footer ----------
 const isActive = (path, base) => { const b = base.split('?')[0]; return path === b || path.startsWith(b + '/'); };
 function header(path) {
  const M = S.menu, [fPath, fLabel] = S.menuFooter;
  const items = M.map((n, i) => `<li class="nav-item" data-col="${i}"><a class="nav-link ${isActive(path, n.path) || n.items.some(([p]) => p.split('?')[0] === path) ? 'active' : ''}" href="#${e(n.path)}">${e(n.name)}</a><button class="arrow" aria-label="תתי עמודים: ${e(n.name)}" aria-expanded="false" aria-controls="sub-${i}">${icon('arrow')}</button><ul class="submenu" id="sub-${i}" hidden>${n.items.map(([p, t]) => `<li>${A.link(p, t)}</li>`).join('')}</ul></li>`).join('');
  const mega = `<div class="mega" id="mega" hidden><div class="mega__cols">${M.map((n, i) => `<ul class="mega__col" data-col="${i}" aria-label="${e(n.name)}">${n.items.map(([p, t]) => `<li>${A.link(p, t)}</li>`).join('')}</ul>`).join('')}</div>${A.link(fPath, fLabel, 'mega__footer')}</div>`;
  return `<div class="container header-inner"><a class="brand" href="#/" aria-label="למשתחרר לימודים, עמוד הבית"><img src="assets/logo-blue.svg" alt="למשתחרר" width="150" height="41"><span class="brand-label">לימודים</span></a><nav class="site-nav" aria-label="ניווט ראשי"><button class="nav-toggle" aria-expanded="false" aria-controls="main-nav">${icon('menu')}<span>תפריט</span></button><ul id="main-nav" class="main-nav">${items}<li class="nav-item nav-item--footer">${A.link(fPath, fLabel, 'nav-link')}</li></ul>${mega}</nav><div class="header-actions">${A.link('/my', 'האזור שלי', 'header-my', 'aria-label="האזור שלי: מה ששמרתם במכשיר"').replace('>האזור שלי<', `>${icon('user')}<span>האזור שלי</span><`)}${A.link('/tools/study-direction', 'בואו נמצא כיוון', 'btn primary small header-cta')}</div></div>`;
 }
 // Desktop mega menu: opens on hover or keyboard focus over the tabs, closes on leave, Escape or navigation.
 function megaMenu() {
  const desk = matchMedia('(min-width:1280px)');
  let timer;
  const hdr = document.getElementById('header');
  const get = () => ({ nav: hdr.querySelector('.site-nav'), mega: document.getElementById('mega') });
  const setCol = col => hdr.querySelectorAll('[data-col]').forEach(el => el.classList.toggle('is-hot', col != null && el.dataset.col === String(col)));
  const open = col => { const { mega } = get(); if (!mega || !desk.matches) return; clearTimeout(timer); mega.hidden = false; hdr.classList.add('mega-open'); setCol(col); };
  const close = () => { const { mega } = get(); if (!mega) return; mega.hidden = true; hdr.classList.remove('mega-open'); setCol(null); };
  const later = () => { clearTimeout(timer); timer = setTimeout(close, 160); };
  hdr.addEventListener('mouseover', ev => { const t = ev.target; if (!t.closest) return; const item = t.closest('.nav-item[data-col], .mega__col'); if (item || t.closest('.mega')) open(item ? item.dataset.col : null); else if (!t.closest('.site-nav')) later(); });
  hdr.addEventListener('mouseleave', later);
  hdr.addEventListener('focusin', ev => { const t = ev.target; if (!t.closest) return; const item = t.closest('.nav-item[data-col], .mega__col'); if (item || t.closest('.mega')) open(item ? item.dataset.col : null); else close(); });
  hdr.addEventListener('click', ev => { if (ev.target.closest && ev.target.closest('.mega a, .nav-link')) close(); });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && hdr.classList.contains('mega-open')) { const hot = hdr.querySelector('.nav-item.is-hot .nav-link'); close(); if (hot) hot.focus(); } });
  document.addEventListener('focusin', ev => { if (!hdr.contains(ev.target)) close(); });
  window.addEventListener('hashchange', close);
  desk.addEventListener('change', close);
 }
 function footer() {
  const live = S.stations.flatMap(s => s.tools).filter(t => t.status !== 'planned');
  return `<div class="site-footer"><div class="container"><div class="site-footer__top"><div class="site-footer__brand"><span class="footer-logo"><img src="assets/logo-blue.svg" alt="למשתחרר" width="150" height="41"></span><p>חטיבת הלימודים של למשתחרר: מוצאים כיוון, בודקים קבלה, מסדרים כסף ומגיעים מוכנים.</p>${A.link('/tools/study-direction', 'בואו נמצא כיוון', 'btn primary small')}</div><div class="site-footer__cols"><div class="site-footer__col"><h3>התחנות</h3><ul>${S.stations.map(s => `<li>${A.link(`/stations/${s.id}`, `${s.num}. ${s.name}`)}</li>`).join('')}</ul></div><div class="site-footer__col"><h3>הכלים</h3><ul>${live.slice(0, 8).map(t => `<li>${A.link(t.path, t.title)}</li>`).join('')}</ul></div><div class="site-footer__col"><h3>שותפים</h3><ul>${S.partners.filter(p => !p.slot).map(p => `<li>${A.link(`/partners/${p.id}`, p.name)}</li>`).join('')}<li>${A.link('/partners', 'כל השותפים')}</li></ul></div><div class="site-footer__col"><h3>עוד בלמשתחרר</h3><ul><li><a href="https://lamishtahrer.co.il/" target="_blank" rel="noopener noreferrer">האתר הראשי ↗</a></li><li><a href="https://travel.lamishtahrer.co.il/" target="_blank" rel="noopener noreferrer">הטיול הגדול ↗</a></li><li>${A.link('/glossary', 'מילון מונחים')}</li><li>${A.link('/my', 'האזור שלי')}</li><li>${A.link('/dev', 'מדריך לצוות הפיתוח')}</li></ul></div></div></div><div class="site-footer__bottom"><span>סקיצה מקומית לצוות הפיתוח · למשתחרר</span><span>קישורי שותפים מסומנים. תוכן שותפים לדוגמה עד חתימת הסכם.</span></div></div></div>`;
 }

 // ---------- shared pieces ----------
 const statusTag = s => `<span class="status-tag st-${s}">${STATUS[s]}</span>`;
 function toolCard(t) {
  return `<a class="tool-card ${t.status === 'planned' ? 'is-planned' : ''}" href="#${e(t.path)}">${t.status === 'planned' ? '<span class="status-tag st-planned">בקרוב</span>' : ''}<h3>${e(t.title)}</h3><p>${e(t.desc)}</p><span class="go">${t.status === 'planned' ? 'לאפיון ←' : 'לכלי ←'}</span></a>`;
 }
 const initials = name => name.replace(/[^א-תA-Za-z ]/g, '').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('');
 function offerCard(p, compact = false) {
  const g = groupOf(p.group);
  return `<article class="offer-card ${p.slot ? 'is-slot' : ''}"><header><span class="logo-ph" aria-hidden="true">${p.slot ? '+' : e(initials(p.name))}</span><div><h3>${e(p.name)}</h3><span class="tag">${e(g ? g.label : '')}</span></div></header><p>${e(p.about)}</p><div class="offer-slot">${p.offer ? `<strong>${e(p.offer)}</strong>` : '<span>ההטבה למשתחררים תופיע כאן אחרי סיכום עם השותף</span>'}</div><span class="demo-flag">${p.slot ? 'מקום שמור לשותף' : 'תוכן לדוגמה · ממתין להסכם'}</span><div class="offer-actions">${A.link(`/partners/${p.id}`, compact ? 'לפרטים' : 'לעמוד השותף', 'btn small')}${p.url ? `<a class="text-link small" href="${e(p.url)}" target="_blank" rel="noopener noreferrer sponsored nofollow" data-partner="${e(p.id)}" data-kind="partner">לאתר הרשמי ↗</a>` : ''}</div></article>`;
 }
 // Partner spotlight band (travel.lamishtahrer.co.il/credit/ template): soft gradient band, black chip,
 // title, checklist with yellow checks, black deal bar, yellow CTA, photo with logo badge. Sides alternate.
 const SPOT_PHOTOS = { prep: ['photo-exam-prep.png', 'photo-study-group.png'], savings: ['photo-scholarships.jpg', 'photo-graduation.jpg'], languages: ['photo-library.png', 'photo-study-group.png'], scholarships: ['photo-graduation.jpg'] };
 function partnerSpots(list, title) {
  const seen = {};
  const bands = list.map((p, i) => {
   const g = groupOf(p.group), n = seen[p.group] = (seen[p.group] || 0) + 1, pics = SPOT_PHOTOS[p.group] || ['photo-library.png'];
   const points = p.points && p.points.length ? p.points : [];
   const official = p.url ? `<a class="btn primary big p-spot__cta" href="${e(p.url)}" target="_blank" rel="noopener noreferrer sponsored nofollow" data-partner="${e(p.id)}" data-kind="partner">לאתר ${e(p.name)} ↗</a>` : '';
   return `<section class="p-spot ${i % 2 ? 'p-spot--flip' : ''} ${p.slot ? 'is-slot' : ''}" aria-labelledby="spot-${e(p.id)}"><div class="p-spot__inner"><div class="p-spot__text"><span class="p-spot__chip">${e(g ? g.label : 'שותף')}</span><h3 id="spot-${e(p.id)}" class="p-spot__title">${e(p.name)}</h3><span class="p-spot__sub">${p.slot ? 'מקום שמור לשותף' : 'לפי האתר הרשמי · תוכן לדוגמה, ממתין להסכם'}</span><p class="p-spot__about">${e(p.about)}</p>${points.length ? `<ul class="p-spot__list">${points.map(x => `<li>${e(x)}</li>`).join('')}</ul>` : ''}<p class="p-spot__deal">${icon('gift')}<span>${p.offer ? e(p.offer) : 'ההטבה למשתחררים תופיע כאן אחרי סיכום עם השותף'}</span></p><div class="p-spot__actions">${official}${A.link(`/partners/${p.id}`, 'לעמוד השותף ←', p.url ? 'text-link' : 'btn primary big')}</div></div><div class="p-spot__media">${photo(pics[(n - 1) % pics.length], 'p-spot__img')}<span class="p-spot__badge" aria-hidden="true">${p.slot ? '+' : e(initials(p.name))}</span></div></div></section>`;
  }).join('');
  return `<div class="p-spots">${title ? `<h2 class="block-title p-spots__title">${e(title)}</h2>` : ''}${bands}</div>`;
 }
 const photo = (file, cls = '', eager = false) => { const m = S.photos[file] || {}; return `<img class="${cls}" src="assets/${e(file)}" alt="${e(m.alt || '')}" ${eager ? '' : 'loading="lazy"'} decoding="async">`; };
 function guideCards(items) {
  return `<div class="post-grid">${items.map(([id, file, lead]) => { const g = S.guides[id]; return g ? `<a class="post-card" href="${e(g.url)}" target="_blank" rel="noopener noreferrer"><span class="post-card__img">${photo(file)}</span><span class="post-card__body"><strong>${e(g.title)}</strong><span>${e(lead)}</span><span class="post-card__more">קראו עוד באתר למשתחרר ↗</span></span></a>` : ''; }).join('')}</div>`;
 }
 function guideLinks(ids) {
  return `<div class="guide-links">${ids.map(id => S.guides[id]).filter(Boolean).map(g => `<a class="guide-link" href="${e(g.url)}" target="_blank" rel="noopener noreferrer">${icon('book')}<span>${e(g.title)}</span><span aria-hidden="true">↗</span></a>`).join('')}</div>`;
 }
 const FIN_DISCLAIMER = 'המידע כללי ואינו ייעוץ השקעות או שיווק השקעות שמתחשב בנתונים ובצרכים של כל אדם. לפני הצטרפות למוצר חיסכון כדאי להשוות דמי ניהול, מסלולים ורמת סיכון, ולקרוא את מסמכי המוצר. למשתחרר עשוי לקבל תמורה משותפים.';
 function ics(d) {
  const day = d.date.replace(/-/g, ''), t = d.time ? d.time.replace(':', '') + '00' : '';
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//lamishtahrer//studies sketch//HE', 'BEGIN:VEVENT', `UID:${d.id}@lamishtahrer-studies`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
   t ? `DTSTART:${day}T${t}` : `DTSTART;VALUE=DATE:${day}`, `SUMMARY:${d.title} - ${d.institution}`, `URL:${d.url}`, `DESCRIPTION:בדקו את הפרטים העדכניים באתר המוסד: ${d.url}`, 'END:VEVENT', 'END:VCALENDAR'];
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.join('\r\n'));
 }
 const upcomingOpenDays = () => S.openDays.filter(d => d.date >= today()).sort((a, b) => a.date.localeCompare(b.date));
 function openDayRow(d) {
  const [y, m, dd] = d.date.split('-');
  return `<li class="openday"><div class="od-date" aria-hidden="true"><strong>${Number(dd)}</strong><span>${Number(m)}.${y.slice(2)}</span></div><div class="od-body"><strong>${e(d.title)}</strong><span>${e(d.institution)} · ${fmtDate(d.date)}${d.time ? ` · ${e(d.time)}` : ''}</span><span class="small muted">נבדק באתר המוסד ב־${fmtDate(d.checked)}</span></div><div class="od-actions"><a class="btn small" href="${ics(d)}" download="${e(d.id)}.ics" data-calendar="${e(d.id)}">${icon('calendar')} הוספה ליומן</a><a class="text-link small" href="${e(d.url)}" target="_blank" rel="noopener noreferrer">לאתר המוסד ↗</a></div></li>`;
 }
 function stats() {
  const rows = A.admissions(), inst = A.institutions().filter(i => i.status === 'published');
  const open = D.scholarships.filter(s => T.scholarshipStatus(s, today()) !== 'closed').length;
  return [[rows.length, 'תוכניות לימוד עם תנאי קבלה'], [new Set(rows.map(r => r.degree)).size, 'תארים לחיפוש'], [inst.length, 'אוניברסיטאות'], [open, 'מלגות פתוחות או בבדיקה']];
 }

 // ---------- pages ----------
 function homePage() {
  A.setMeta('לימודים למשתחררים: מוצאים כיוון, בודקים קבלה ומסדרים מימון | למשתחרר', 'שאלון כיוון, תנאי קבלה מ־6 אוניברסיטאות, מלגות ופיקדון. כל מה שמשתחרר צריך כדי להתחיל ללמוד, במקום אחד.');
  const st = stats(), days = upcomingOpenDays();
  const tiles = [
   ['/tools/study-direction', 'compass', 'מה מתאים לי ללמוד?'],
   ['/tools/admissions', 'search', 'תנאי קבלה לתואר'],
   ['/scholarships/finder', 'coins', 'מציאת מלגה'],
   ['/money/coverage', 'pie', 'כמה מהתואר מכוסה?'],
   ['/preparation/psychometric', 'book', 'הכנה לפסיכומטרי'],
   ['/tools/checklist', 'backpack', 'צ׳קליסט לקראת הלימודים']
  ];
  const heading = (title, sub) => `<h2 class="section-title">${title}</h2>${sub ? `<p class="section-sub">${sub}</p>` : ''}`;
  const named = S.partners.filter(p => !p.slot);
  main().innerHTML = `<section class="m-hero" aria-labelledby="m-hero-title"><div class="m-hero__canvas"><div class="m-hero__text"><h1 id="m-hero-title" class="m-hero__title"><span>רוצה להתחיל ללמוד,</span><span>אבל אין לך כיוון?</span></h1><p class="m-hero__sub">שאלון כיוון, תנאי קבלה ומלגות. כל מה שחיילים משוחררים צריכים כדי להתחיל ללמוד, במקום אחד.</p><div class="m-hero__actions">${A.link('/tools/study-direction', 'בואו נמצא כיוון', 'btn primary big')}${A.link('/tools/admissions', 'לתנאי הקבלה', 'text-link m-hero__link')}</div></div><div class="m-hero__media">${photo('hero-graduate.webp', 'm-hero__img', true)}</div></div></section>`
   + `<section class="section"><div class="container">${heading('הדרך שלכם ללימודים מתחילה כאן')}<ul class="m-tiles">${tiles.map(([p, ic, t]) => `<li><a class="m-tile" href="#${e(p)}">${icon(ic, 'm-tile__ico')}<strong>${e(t)}</strong></a></li>`).join('')}</ul></div></section>`
   + `<section class="section"><div class="container"><div class="split"><div class="split__media">${photo('photo-study-group.png')}</div><div class="split__text"><h2 class="split__title"><span>יודעים מה ללמוד?</span><span>בודקים אם תתקבלו</span></h2><p>תנאי הקבלה של ${st[0][0]} תוכניות ב־${st[2][0]} אוניברסיטאות, עם קישור למקור ותאריך בדיקה. מזינים ציון פסיכומטרי, רואים כמה חסר, ומשווים עד שלוש תוכניות זו לצד זו.</p>${A.link('/tools/admissions', 'לבדיקת תנאי הקבלה', 'btn primary')}</div></div></div></section>`
   + `<section class="section"><div class="container"><div class="split is-flipped"><div class="split__media">${photo('photo-scholarships.jpg')}</div><div class="split__text"><h2 class="split__title"><span>מסדרים את הכסף</span><span>לפני שנרשמים</span></h2><p>פיקדון, מלגת ממדים ומלגות נוספות. מחשבים כמה מהתואר כבר מכוסה, ובודקים ${st[3][0]} מלגות שפתוחות עכשיו או בבדיקה.</p><ul class="split__links"><li>${A.link('/money/coverage', 'כמה מהתואר מכוסה? ←', 'text-link')}</li><li>${A.link('/scholarships/finder', 'אילו מלגות כדאי לי לבדוק? ←', 'text-link')}</li><li>${A.link('/money/savings', 'מה עושים עם המענק והפיקדון? ←', 'text-link')}</li></ul><div class="segments" role="group" aria-label="קיצור למלגות לפי מי שאתם"><span>מלגות בשבילי:</span>${S.segments.map(x => A.link(`/scholarships/finder?attr=${x.id}`, x.label, 'chip-link', `data-segment="${x.id}"`)).join('')}</div></div></div></div></section>`
   + `<section class="section"><div class="container">${heading('מתכוננים עם השותפים שלנו', 'הכנה לפסיכומטרי, חיסכון של המענק והפיקדון, ולימוד שפות.')}<ul class="logo-wall">${named.map(p => `<li>${A.link(`/partners/${p.id}`, p.name, 'logo-wall__item')}</li>`).join('')}</ul><p class="logo-wall__note">שמות לדוגמה עד חתימת הסכם. לוגו רשמי יוצג אחרי אישור השותף.</p><div class="section-more">${A.link('/partners', 'לכל השותפים וההטבות', 'btn outline')}</div></div></section>`
   + (days.length ? `<section class="section"><div class="container">${heading('ימים פתוחים בקרוב', 'מכירים את הקמפוס לפני שנרשמים.')}<ul class="openday-list">${days.slice(0, 3).map(openDayRow).join('')}</ul><div class="section-more">${A.link('/open-days', 'לכל הימים הפתוחים', 'btn outline')}</div></div></section>` : '')
   + `<section class="section"><div class="container">${heading('המדריכים שלנו', 'לקרוא לפני שמחליטים.')}${guideCards([['choose', 'photo-library.png', 'איך בוחרים בין תואר, קורס מקצועי ולימודי תעודה.'], ['psychometric', 'photo-exam-prep.png', 'מתי לגשת, כמה זמן להתכונן ואיך בוחרים קורס.'], ['popular50', 'photo-graduation.jpg', 'התארים המבוקשים בישראל, לפי תחומים.'], ['ba', 'photo-campus.png', 'מה חשוב לדעת לפני שנרשמים לתואר ראשון.']])}</div></section>`
   + `<section class="section"><div class="container"><div class="cta-band"><div><h2>רוצים לדבר עם מישהו?</h2><p>צוות למשתחרר יעזור לכם לבחור כיוון ולבדוק מה מתאים לכם.</p></div><button type="button" class="btn dark big" data-open-help>דברו איתנו</button></div></div></section>`;
 }
 function stationPage(id) {
  const s = station(id); if (!s) return A.notFound();
  A.setMeta(`${s.name}: תחנה ${s.num} בדרך ללימודים | למשתחרר`, s.lead);
  const i = S.stations.indexOf(s), prev = S.stations[i - 1], next = S.stations[i + 1];
  const parts = S.partners.filter(p => (groupOf(p.group) || {}).station === id);
  main().innerHTML = `<div class="container page-wrap">${A.breadcrumbs([{ name: `תחנה ${s.num}: ${s.name}` }])}<header class="page-heading station-hero has-photo"><div class="page-heading__text"><span class="page-heading__step">תחנה ${s.num} מתוך 5</span><h1>${e(s.name)}</h1><p>${e(s.lead)}</p></div>${s.photo ? `<div class="page-heading__photo">${photo(s.photo, '', true)}</div>` : ''}</header><ol class="station-steps" aria-label="התחנות">${S.stations.map(x => `<li class="${x.id === id ? 'is-current' : ''}">${A.link(`/stations/${x.id}`, `${x.num}. ${x.name}`, '', x.id === id ? 'aria-current="page"' : '')}</li>`).join('')}</ol><h2 class="block-title">הכלים בתחנה הזו</h2><div class="tool-grid">${s.tools.map(toolCard).join('')}</div>${parts.length ? `<h2 class="block-title">שותפים בתחנה הזו</h2><div class="offer-grid">${parts.map(p => offerCard(p, true)).join('')}</div>` : ''}<h2 class="block-title">מדריכים באתר למשתחרר</h2>${guideLinks(s.guides)}<nav class="station-nav" aria-label="מעבר בין תחנות">${prev ? A.link(`/stations/${prev.id}`, `→ תחנה ${prev.num}: ${prev.name}`, 'btn outline') : '<span></span>'}${next ? A.link(`/stations/${next.id}`, `תחנה ${next.num}: ${next.name} ←`, 'btn primary') : ''}</nav></div>`;
 }
 function partnersPage() {
  A.setMeta('השותפים של חטיבת הלימודים | למשתחרר', 'הכנה לפסיכומטרי, חיסכון והשקעה, לימוד שפות ומלגות: השותפים של למשתחרר והטבות למשתחררים.');
  main().innerHTML = `<div class="container page-wrap">${A.breadcrumbs([{ name: 'שותפים והטבות' }])}<div class="page-heading"><h1>השותפים שלנו</h1><p>חברות שעובדות איתנו כדי לתת למשתחררים הטבות בהכנה ללימודים, בחיסכון ובלימוד שפות.</p></div><p class="notice"><strong>תוכן לדוגמה.</strong> ההטבות, הקופונים והתנאים יתווספו אחרי חתימת הסכם עם כל שותף. השמות והקישורים מובילים לאתרים הרשמיים.</p>${S.partnerGroups.map(g => { const list = S.partners.filter(p => p.group === g.id); return list.length ? `<section class="partner-group" aria-labelledby="pg-${g.id}"><h2 id="pg-${g.id}">${e(g.label)}</h2><div class="offer-grid">${list.map(p => offerCard(p)).join('')}</div></section>` : ''; }).join('')}<p class="small muted">קישורים לאתרי שותפים הם קישורי שותפים. למשתחרר עשוי לקבל תמורה על הפניה.</p></div>`;
 }
 function partnerPage(id) {
  const p = partner(id); if (!p) return A.notFound();
  const g = groupOf(p.group);
  A.setMeta(`${p.name}: הטבה למשתחררים | למשתחרר`, p.about);
  const fin = p.group === 'savings';
  main().innerHTML = `<div class="container page-wrap narrow">${A.breadcrumbs([{ name: 'שותפים והטבות', path: '/partners' }, { name: p.name }])}<header class="page-heading partner-head"><span class="logo-ph big" aria-hidden="true">${p.slot ? '+' : e(initials(p.name))}</span><div><span class="tag">${e(g ? g.label : '')}</span><h1>${e(p.name)}</h1><p>${e(p.about)}</p></div></header><p class="notice"><strong>${p.slot ? 'מקום שמור לשותף.' : 'תוכן לדוגמה.'}</strong> ${p.slot ? 'כאן יוצג שותף שייבחר בהמשך.' : 'ההטבה, קוד הקופון ותנאי המימוש יתווספו אחרי חתימת הסכם.'}</p><section class="offer-box" aria-labelledby="offer-title"><h2 id="offer-title">ההטבה למשתחררים</h2><div class="offer-slot big">${p.offer ? e(p.offer) : 'תופיע כאן אחרי סיכום עם השותף'}</div><div class="coupon"><span>קוד קופון</span><code>יופיע כאן</code><button type="button" class="btn small outline" disabled>העתקה</button></div><h3>איך מממשים</h3><ol class="steps-list"><li>נכנסים לאתר השותף דרך הכפתור בעמוד הזה.</li><li>מזינים את קוד הקופון, או מזכירים שהגעתם מלמשתחרר.</li><li>התנאים המדויקים יופיעו כאן אחרי ההסכם.</li></ol><div class="offer-actions">${p.url ? `<a class="btn primary" href="${e(p.url)}" target="_blank" rel="noopener noreferrer sponsored nofollow" data-partner="${e(p.id)}" data-kind="partner">לאתר הרשמי של ${e(p.name)} ↗</a>` : ''}<button type="button" class="btn outline" data-open-help="${e(p.name)}">השאירו פרטים ונחזור אליכם</button></div></section>${p.related.length ? `<h2 class="block-title">כלים שקשורים לשותף</h2><div class="tool-grid">${p.related.map(path => S.stations.flatMap(s => s.tools).find(t => t.path === path)).filter(Boolean).map(toolCard).join('')}</div>` : ''}${fin ? `<p class="disclaimer">${e(FIN_DISCLAIMER)}</p>` : ''}<p class="small muted">קישור לאתר השותף הוא קישור שותפים. למשתחרר עשוי לקבל תמורה על הפניה.</p></div>`;
 }
 function savingsPage() {
  A.setMeta('מה עושים עם המענק והפיקדון? חיסכון והשקעה למשתחררים | למשתחרר', 'ההבדל בין מענק השחרור לפיקדון האישי, מה לבדוק לפני שחוסכים, ושותפי החיסכון של למשתחרר.');
  const g = k => S.glossary.find(x => x.term === k).def;
  main().innerHTML = `<div class="container page-wrap">${A.breadcrumbs([{ name: 'תחנה 3: מסדרים כסף', path: '/stations/money' }, { name: 'חיסכון והשקעה' }])}<div class="page-heading"><h1>מה עושים עם המענק והפיקדון?</h1><p>קודם בודקים כמה מהכסף הולך ללימודים. את מה שנשאר אפשר לחסוך, בתנאי שמבינים מה בוחרים.</p></div><div class="two-col"><article class="info-card"><h2>מענק שחרור</h2><p>${e(g('מענק שחרור'))}</p></article><article class="info-card"><h2>פיקדון אישי</h2><p>${e(g('פיקדון אישי'))}</p><a class="text-link" href="${e(S.coverage.depositCalculatorUrl)}" target="_blank" rel="noopener noreferrer">למחשבון המענק והפיקדון של האגף ↗</a></article></div><section class="guide-panel"><h2>לפני שחוסכים: ארבע שאלות</h2><ol class="steps-list"><li><strong>למה הכסף מיועד ולמתי?</strong> כסף ללימודים בשנה הקרובה צריך להישאר זמין.</li><li><strong>כמה סיכון מתאים לי?</strong> מסלול מנייתי יכול לעלות ולרדת יותר ממסלול סולידי.</li><li><strong>כמה עולה הניהול?</strong> משווים דמי ניהול בין החברות.</li><li><strong>אפשר למשוך כשצריך?</strong> בודקים נזילות ותנאי משיכה.</li></ol><p>${A.link('/money/coverage', 'כמה מהתואר מכוסה? לחישוב ←', 'text-link')}</p></section>${partnerSpots(S.partners.filter(p => p.group === 'savings'), 'שותפי החיסכון')}<h2 class="block-title">מדריכים באתר למשתחרר</h2>${guideLinks(['finance', 'investing', 'rights'])}<p class="disclaimer">${e(FIN_DISCLAIMER)}</p></div>`;
 }
 function languagesPage() {
  A.setMeta('אנגלית וספרדית למשתחררים: אמירנט, פטור ולימוד שפות | למשתחרר', 'רמת האנגלית משפיעה על הקבלה ועל קורסי האנגלית בתואר. כאן מבינים מה צריך, ומוצאים איפה ללמוד.');
  const gl = k => S.glossary.find(x => x.term === k).def;
  main().innerHTML = `<div class="container page-wrap">${A.breadcrumbs([{ name: 'תחנה 4: מתכוננים', path: '/stations/prep' }, { name: 'אנגלית וספרדית' }])}<div class="page-heading"><h1>אנגלית וספרדית</h1><p>רמת האנגלית קובעת אם תתקבלו לחלק מהתוכניות ואם תצטרכו קורסי אנגלית בתואר. ספרדית שימושית לטיול הגדול ולעבודה.</p></div><div class="two-col"><article class="info-card"><h2>אנגלית לתואר</h2><p>${e(gl('אמירנט ואמיר״ם'))}</p><p>${e(gl('פטור באנגלית'))}</p>${A.link('/tools/admissions', 'מה רמת האנגלית שהתואר שלי דורש? ←', 'text-link')}</article><article class="info-card"><h2>ספרדית</h2><p>שפה שנייה פותחת אפשרויות בטיול הגדול, בעבודה בחו״ל ובתפקידים מול לקוחות.</p><a class="text-link" href="https://travel.lamishtahrer.co.il/" target="_blank" rel="noopener noreferrer">לאתר הטיול הגדול ↗</a></article></div>${partnerSpots(S.partners.filter(p => p.group === 'languages' || p.id === 'geva' || p.id === 'kidum'), 'איפה לומדים')}<p class="small muted">יואל גבע וקידום מציעים גם הכנה לאמירנט, לפי האתרים הרשמיים שלהם.</p></div>`;
 }
 function coveragePage() {
  const C = S.coverage.mimadim;
  A.setMeta('כמה מהתואר מכוסה? פיקדון ומלגת ממדים מול שכר הלימוד | למשתחרר', 'מזינים את יתרת הפיקדון ושכר הלימוד, ורואים שנה אחרי שנה כמה מכסה מלגת ממדים, כמה הפיקדון וכמה נשאר.');
  main().innerHTML = `<div class="container page-wrap">${A.breadcrumbs([{ name: 'תחנה 3: מסדרים כסף', path: '/stations/money' }, { name: 'כמה מהתואר מכוסה?' }])}<div class="page-heading"><h1>כמה מהתואר כבר מכוסה?</h1><p>מזינים את יתרת הפיקדון ואת שכר הלימוד, ורואים שנה אחרי שנה כמה מכסה מלגת ממדים, כמה הפיקדון וכמה נשאר לממן.</p></div><div class="calc-layout"><form id="cov-form" class="calc-form" novalidate><label class="field" for="cov-deposit">יתרת הפיקדון שלכם<span class="hint">מופיעה באזור האישי באתר האגף. <a class="text-link" href="${e(S.coverage.depositCalculatorUrl)}" target="_blank" rel="noopener noreferrer">למחשבון של האגף ↗</a></span><div class="input-money"><input id="cov-deposit" name="deposit" inputmode="decimal" dir="ltr" placeholder="0" aria-describedby="cov-deposit-err"><span>₪</span></div></label><p class="error" id="cov-deposit-err"></p><label class="field" for="cov-tuition">שכר לימוד לשנה<span class="hint">לפי אתר המוסד. אם לא ידוע, בדקו בעמוד התוכנית.</span><div class="input-money"><input id="cov-tuition" name="tuition" inputmode="decimal" dir="ltr" placeholder="0" aria-describedby="cov-tuition-err"><span>₪</span></div></label><p class="error" id="cov-tuition-err"></p><label class="field" for="cov-years">כמה שנים התואר<select id="cov-years" name="years">${[1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${n === 3 ? 'selected' : ''}>${n}</option>`).join('')}</select></label><fieldset class="radio-set"><legend>זכאות למלגת ממדים ללימודים</legend><label class="pick"><input type="radio" name="mimadim" value="yes" checked> כן, אני זכאי/ת</label><label class="pick"><input type="radio" name="mimadim" value="no"> לא, או שאני לא בטוח/ה</label><span class="hint"><a class="text-link" href="${e(C.url)}" target="_blank" rel="noopener noreferrer">לבדיקת הזכאות באתר האגף ↗</a></span></fieldset><label class="pick"><input type="checkbox" name="longDegree"> הנדסה, רפואה או אדריכלות (${C.yearsLong} שנות מימון במקום ${C.yearsRegular})</label><label class="field" for="cov-other">מלגות נוספות בשנה <span class="optional">(לא חובה)</span><div class="input-money"><input id="cov-other" name="otherPerYear" inputmode="decimal" dir="ltr" placeholder="0" aria-describedby="cov-other-err"><span>₪</span></div></label><p class="error" id="cov-other-err"></p></form><section class="calc-result" aria-labelledby="cov-res-title" aria-live="polite"><h2 id="cov-res-title">התמונה שלכם</h2><div id="cov-out"><p>מזינים יתרת פיקדון ושכר לימוד, והחישוב מופיע כאן.</p></div></section></div><section class="notes"><h2 class="block-title">איך זה מחושב</h2><ul><li>מלגת ממדים: ${Math.round(C.pct * 100)}% משכר הלימוד, ולא יותר מ־${C.cap.toLocaleString('he-IL')} ₪ בשנה (${e(C.year)}), עד ${C.yearsRegular} שנים (${C.yearsLong} בהנדסה, ברפואה ובאדריכלות). <a class="text-link" href="${e(C.url)}" target="_blank" rel="noopener noreferrer">לפי אתר האגף ↗</a>, נבדק ב־${fmtDate(C.checked)}.</li><li>בשנה האחרונה יש השלמה עד 100% שהמחשבון לא מחשב, ולכן התוצאה זהירה.</li><li>הפיקדון משמש ללימודים בחמש השנים הראשונות אחרי השחרור. אם התואר מסתיים אחרי זה, חלק מהשנים עשוי לא להיות מכוסה.</li><li>הסכומים לא נשמרים ולא נשלחים לשום מקום.</li></ul></section>${guideLinks(['scholarships', 'finance'])}</div>`;
  const form = document.getElementById('cov-form'), out = document.getElementById('cov-out');
  let tracked = false;
  const update = () => {
   const f = new FormData(form);
   const fields = [['deposit', 'cov-deposit', 2000000], ['tuition', 'cov-tuition', 500000], ['otherPerYear', 'cov-other', 500000]];
   const val = {}; let bad = false;
   for (const [name, id, max] of fields) { const p = T.parseAmount(f.get(name), max); val[name] = p.value; document.getElementById(`${id}-err`).textContent = p.error; const inp = document.getElementById(id); if (p.error) { inp.setAttribute('aria-invalid', 'true'); bad = true; } else inp.removeAttribute('aria-invalid'); }
   if (bad) { out.innerHTML = '<p>יש לתקן את הסכומים המסומנים.</p>'; return; }
   if (!val.tuition) { out.innerHTML = '<p>מזינים יתרת פיקדון ושכר לימוד, והחישוב מופיע כאן.</p>'; return; }
   const r = T.coverageCalc({ deposit: val.deposit, tuition: val.tuition, years: f.get('years'), mimadim: f.get('mimadim') === 'yes', longDegree: f.get('longDegree') === 'on', otherPerYear: val.otherPerYear }, C);
   const pct = n => r.total ? Math.round(n / r.total * 100) : 0;
   out.innerHTML = `<div class="cov-bar" role="img" aria-label="ממדים ${pct(r.mimadim)}%, מלגות נוספות ${pct(r.otherAid)}%, פיקדון ${pct(r.fromDeposit)}%, נשאר ${pct(r.fromPocket)}%"><span class="seg-m" style="width:${pct(r.mimadim)}%"></span><span class="seg-o" style="width:${pct(r.otherAid)}%"></span><span class="seg-d" style="width:${pct(r.fromDeposit)}%"></span><span class="seg-p" style="width:${pct(r.fromPocket)}%"></span></div><ul class="cov-legend"><li><i class="seg-m"></i>מלגת ממדים <strong>${money(r.mimadim)}</strong></li>${r.otherAid ? `<li><i class="seg-o"></i>מלגות נוספות <strong>${money(r.otherAid)}</strong></li>` : ''}<li><i class="seg-d"></i>מהפיקדון <strong>${money(r.fromDeposit)}</strong></li><li><i class="seg-p"></i>נשאר לממן <strong>${money(r.fromPocket)}</strong></li></ul><p class="cov-total">שכר לימוד ל־${r.years} שנים: <strong>${money(r.total)}</strong>${r.depositLeft ? ` · נשאר בפיקדון: <strong>${money(r.depositLeft)}</strong>` : ''}</p><div class="table-wrap"><table class="cov-table"><caption class="sr-only">פירוט לפי שנה</caption><thead><tr><th scope="col">שנה</th><th scope="col">ממדים</th>${r.otherAid ? '<th scope="col">מלגות</th>' : ''}<th scope="col">פיקדון</th><th scope="col">נשאר</th></tr></thead><tbody>${r.rows.map(x => `<tr><th scope="row">${x.year}</th><td>${money(x.mimadim)}</td>${r.otherAid ? `<td>${money(x.otherAid)}</td>` : ''}<td>${money(x.fromDeposit)}</td><td>${money(x.fromPocket)}</td></tr>`).join('')}</tbody></table></div>${r.fromPocket ? `<div class="next-mini"><strong>מה עושים עם הפער?</strong>${A.link('/scholarships/finder', 'מלגות שכדאי לבדוק ←', 'text-link')}</div>` : '<p class="good">לפי הנתונים שהזנתם, שכר הלימוד מכוסה כולו.</p>'}${r.depositLeft ? `<div class="next-mini"><strong>נשאר כסף בפיקדון?</strong>${A.link('/money/savings', 'מה עושים איתו ←', 'text-link')}</div>` : ''}`;
   if (!tracked) { tracked = true; A.track('coverage_calc', 'money'); }
  };
  form.addEventListener('input', update); form.addEventListener('change', update); form.onsubmit = ev => ev.preventDefault();
 }
 function openDaysPage() {
  A.setMeta('ימים פתוחים באוניברסיטאות | למשתחרר', 'הימים הפתוחים הקרובים לתואר ראשון, עם הוספה ליומן וקישור לאתר המוסד.');
  const days = upcomingOpenDays();
  main().innerHTML = `<div class="container page-wrap narrow">${A.breadcrumbs([{ name: 'תחנה 2: בודקים קבלה', path: '/stations/admissions' }, { name: 'ימים פתוחים' }])}<div class="page-heading"><h1>ימים פתוחים</h1><p>מכירים את הקמפוס, שומעים על התוכניות ושואלים שאלות. מוסיפים ליומן בלחיצה.</p></div><p class="notice">מוצגים רק ימים פתוחים שראינו באתר הרשמי של המוסד. לפני שמגיעים, בדקו שם את השעה, המיקום וההרשמה.</p>${days.length ? `<ul class="openday-list">${days.map(openDayRow).join('')}</ul>` : '<div class="empty"><h3>אין כרגע ימים פתוחים ברשימה</h3><p>נעדכן כשמוסדות יפרסמו מועדים.</p></div>'}</div>`;
 }
 function glossaryPage() {
  A.setMeta('מילון מונחים ללימודים: סכם, אמירנט, ציון התאמה ועוד | למשתחרר', 'המונחים שמופיעים בתנאי הקבלה, במלגות ובזכויות של משתחררים, במילים פשוטות.');
  main().innerHTML = `<div class="container page-wrap narrow">${A.breadcrumbs([{ name: 'מילון מונחים' }])}<div class="page-heading"><h1>מילון מונחים</h1><p>המונחים שתפגשו בתנאי קבלה, במלגות ובזכויות, במילים פשוטות.</p></div><label class="field" for="gl-q">חיפוש מונח<input id="gl-q" type="search" placeholder="למשל: סכם" autocomplete="off"></label><p class="small muted" id="gl-count" role="status"></p><dl class="glossary" id="gl-list"></dl></div>`;
  const q = document.getElementById('gl-q'), list = document.getElementById('gl-list');
  const draw = () => { const v = q.value.trim(); const rows = S.glossary.filter(x => !v || x.term.includes(v) || x.def.includes(v)); document.getElementById('gl-count').textContent = rows.length === 1 ? 'מונח אחד' : `${rows.length} מונחים`; list.innerHTML = rows.map(x => `<div class="gl-row"><dt>${e(x.term)}</dt><dd>${e(x.def)}</dd></div>`).join('') || '<p>לא נמצא מונח. נסו מילה אחרת.</p>'; };
  q.oninput = draw; draw();
 }
 function myPage() {
  A.setMeta('האזור שלי | למשתחרר לימודים', 'מה ששמרתם במכשיר: כיווני לימוד, תוכניות, מסמכים למלגות וצ׳קליסט.');
  const ans = T.normalizeAnswers(read(KEYS.quiz, null)), done = !T.firstIncomplete(ans);
  const top = done ? T.rankDirections(D.directions, ans, D.quiz.weights).slice(0, 3).map(r => r.direction) : [];
  const saved = read(KEYS.saved, []), rows = A.admissions(), inst = A.institutions();
  const savedRows = saved.map(id => rows.find(r => r.id === id)).filter(Boolean);
  const docs = read(KEYS.docs, {}), docRows = D.scholarships.filter(s => docs[s.id] && Object.values(docs[s.id]).some(Boolean));
  const checks = read(KEYS.checklist, {}), checkCount = Object.values(checks).filter(Boolean).length;
  const empty = !ans.interests.length && !savedRows.length && !docRows.length && !checkCount;
  main().innerHTML = `<div class="container page-wrap">${A.breadcrumbs([{ name: 'האזור שלי' }])}<div class="page-heading"><h1>האזור שלי</h1><p>כל מה ששמרתם בכלים, במקום אחד. הכול נשמר רק במכשיר הזה, בלי הרשמה.</p></div>${empty ? `<div class="empty"><h3>עוד לא שמרתם כלום</h3><p>מתחילים בשאלון, ושומרים תוכניות ומלגות בדרך.</p>${A.link('/tools/study-direction', 'בואו נמצא כיוון', 'btn primary')}</div>` : ''}<div class="my-grid"><section class="my-card"><h2>${icon('compass')} כיווני לימוד</h2>${done ? `<ul>${top.map(d => `<li>${e(d.name)}</li>`).join('')}</ul>${A.link('/tools/study-direction?view=results', 'לתוצאות המלאות ←', 'text-link')}` : ans.interests.length ? `<p>התחלתם את השאלון ועצרתם באמצע.</p>${A.link(`/tools/study-direction?q=${T.firstIncomplete(ans)}`, 'להמשיך ←', 'text-link')}` : `<p>עוד לא מילאתם את השאלון.</p>${A.link('/tools/study-direction', 'לשאלון ←', 'text-link')}`}</section><section class="my-card"><h2>${icon('star')} תוכניות ששמרתם</h2>${savedRows.length ? `<ul>${savedRows.map(r => `<li>${A.link(`/tools/admissions?degree=${encodeURIComponent(r.degree)}`, `${r.program} · ${(inst.find(i => i.id === r.institutionId) || {}).name || ''}`)}</li>`).join('')}</ul>` : `<p>בכלי תנאי הקבלה אפשר לשמור תוכניות בכוכב.</p>${A.link('/tools/admissions', 'לתנאי הקבלה ←', 'text-link')}`}</section><section class="my-card"><h2>${icon('coins')} מלגות בהכנה</h2>${docRows.length ? `<ul>${docRows.map(s => `<li>${e(s.name)}: סימנתם ${s.documents.filter((_, i) => docs[s.id][i]).length} מתוך ${s.documents.length} מסמכים</li>`).join('')}</ul>` : '<p>עוד לא סימנתם מסמכים למלגה.</p>'}${A.link('/scholarships/finder', 'למאתר המלגות ←', 'text-link')}</section><section class="my-card"><h2>${icon('backpack')} צ׳קליסט לקראת הלימודים</h2><p>${checkCount ? `השלמתם ${checkCount} מתוך 7 צעדים בצ׳קליסט.` : 'עוד לא סימנתם צעדים בצ׳קליסט.'}</p>${A.link('/tools/checklist', 'לצ׳קליסט ←', 'text-link')}</section></div>${empty ? '' : '<button type="button" class="btn outline small" data-clear-my>מחיקת כל מה שנשמר במכשיר</button>'}</div>`;
  const clear = main().querySelector('[data-clear-my]');
  if (clear) clear.onclick = () => { if (!confirm('למחוק מהמכשיר את התשובות, התוכניות השמורות, סימוני המסמכים והצ׳קליסט?')) return; try { Object.values(KEYS).forEach(k => localStorage.removeItem(k)); } catch { /* storage blocked */ } A.toast('המידע נמחק מהמכשיר'); myPage(); };
 }
 function plannedPage(id) {
  const p = S.planned.find(x => x.id === id); if (!p) return A.notFound();
  const s = station(p.station);
  A.setMeta(`${p.title}: אפיון | למשתחרר לימודים`, p.what);
  const list = (title, items) => `<h2 class="block-title">${title}</h2><ul class="spec-list">${items.map(x => `<li>${e(x)}</li>`).join('')}</ul>`;
  main().innerHTML = `<div class="container page-wrap narrow">${A.breadcrumbs([{ name: `תחנה ${s.num}: ${s.name}`, path: `/stations/${s.id}` }, { name: p.title }])}<div class="page-heading">${statusTag('planned')}<h1>${e(p.title)}</h1><p>${e(p.what)}</p></div><p class="notice">זה עמוד אפיון לצוות הפיתוח. הכלי עוד לא בנוי, ולא יוצג למשתמשים עד שיהיו לו נתונים עם מקור.</p>${list('מה המשתמש מזין', p.inputs)}${list('מה הוא מקבל', p.outputs)}${list('נתונים שצריך ומאיפה', p.data)}<h2 class="block-title">סיכון וכלל עבודה</h2><p>${e(p.risk)}</p>${A.link(`/stations/${s.id}`, `→ חזרה לתחנה ${s.num}`, 'btn outline')}</div>`;
 }
 function devPage() {
  A.setMeta('מדריך לצוות הפיתוח | למשתחרר לימודים', 'מפת העמודים, הרכיבים, הטוקנים, הנתונים ואירועי המדידה של חטיבת הלימודים.');
  const allTools = S.stations.flatMap(s => s.tools.map(t => ({ ...t, station: s })));
  const pages = [['/', 'עמוד הבית', 'new'], ...S.stations.map(s => [`/stations/${s.id}`, `תחנה ${s.num}: ${s.name}`, 'new']), ...allTools.map(t => [t.path, t.title, t.status]), ['/partners', 'שותפים והטבות', 'new'], ...S.partners.map(p => [`/partners/${p.id}`, `שותף: ${p.name}`, 'new']), ['/my', 'האזור שלי', 'new'], ['/glossary', 'מילון מונחים', 'new'], ['/open-days', 'ימים פתוחים', 'new'], ['/dev', 'מדריך לצוות הפיתוח (פנימי)', 'new']];
  const uniq = pages.filter((p, i) => pages.findIndex(x => x[0] === p[0]) === i);
  const swatches = [['--brand', '#4EC1F7', 'תכלת: רקע ה־hero, כפתורים משניים, תוויות'], ['--orange', '#1E6FD9', 'כחול: פעולה ראשית, טקסט לבן'], ['--orange-deep', '#0D4DA6', 'כחול כהה: קישורים במעבר עכבר, מיקוד'], ['--ink', '#0B2545', 'כחול לילה: טקסט, מסגרות, רקעים כהים'], ['--paper', '#FAFAFA', 'רקע אזורים רכים'], ['--guide', '#EAF6FE', 'רקע אזורי הכוונה']];
  const events = [['tool_landing', 'כניסה ישירה לכלי, עם מקור: search, whatsapp, direct'], ['quiz_start / quiz_results_view', 'התחלת שאלון וצפייה בתוצאות'], ['direction_select', 'פתיחת טופס פנייה על כיוון'], ['lead_submit_success', 'פנייה שנקלטה בשרת (לא במצב הדגמה)'], ['admissions_search / admissions_cta_click', 'חיפוש תואר ולחיצה על הכנה'], ['scholarship_apply_click', 'מעבר להגשת מלגה'], ['coverage_calc', 'שימוש במחשבון כמה מהתואר מכוסה'], ['partner_click', 'מעבר לאתר שותף'], ['open_day_calendar', 'הוספת יום פתוח ליומן'], ['segment_select', 'בחירת "מלגות בשבילי" בעמוד הבית'], ['help_open', 'פתיחת "דברו איתנו"']];
  main().innerHTML = `<div class="container page-wrap">${A.breadcrumbs([{ name: 'מדריך לצוות הפיתוח' }])}<div class="page-heading"><span class="tag">פנימי · לא יופיע באתר</span><h1>מדריך לצוות הפיתוח</h1><p>מה לבנות: מפת העמודים, הרכיבים, הטוקנים, קבצי הנתונים ואירועי המדידה. כל רכיב כאן הוא הרכיב האמיתי מהסקיצה.</p></div><nav class="dev-toc" aria-label="בעמוד הזה"><a href="#dev-pages" data-jump>מפת עמודים</a><a href="#dev-components" data-jump>רכיבים</a><a href="#dev-tokens" data-jump>טוקנים</a><a href="#dev-data" data-jump>נתונים</a><a href="#dev-events" data-jump>מדידה</a></nav><section id="dev-pages"><h2 class="block-title">מפת עמודים (${uniq.length})</h2><div class="table-wrap"><table class="dev-table"><thead><tr><th scope="col">כתובת</th><th scope="col">עמוד</th><th scope="col">מצב</th></tr></thead><tbody>${uniq.map(([p, t, s]) => `<tr><td dir="ltr"><a href="#${e(p)}">${e(p)}</a></td><td>${e(t)}</td><td>${statusTag(s)}</td></tr>`).join('')}</tbody></table></div><p class="small muted">באתר הסופי צריך כתובות רגילות שהשרת מגיש (למשל /studies/stations/money) במקום כתובות עם #, כדי שגוגל יאנדקס אותן.</p></section><section id="dev-components"><h2 class="block-title">רכיבים</h2><div class="comp-grid"><div class="comp"><h3>כפתורים</h3><div class="comp-row"><button type="button" class="btn primary">פעולה ראשית</button><button type="button" class="btn">משנית</button><button type="button" class="btn outline">מתאר</button><button type="button" class="btn dark">כהה</button></div><p class="small muted">פיל, רדיוס 30, מסגרת שחורה 2px, 16/700. גובה לחיץ 48 לפחות.</p></div><div class="comp"><h3>תגיות מצב</h3><div class="comp-row">${statusTag('live')}${statusTag('new')}${statusTag('planned')}<span class="status status-open"><span aria-hidden="true">✓</span> פתוחה להגשה</span><span class="status status-closed"><span aria-hidden="true">✕</span> ההגשה נסגרה</span></div><p class="small muted">מצב מסומן גם בסמל ולא רק בצבע.</p></div><div class="comp"><h3>כרטיס כלי</h3>${toolCard(allTools[0])}</div><div class="comp"><h3>כרטיס שותף</h3>${offerCard(S.partners[0], true)}</div><div class="comp"><h3>אריח תחנה</h3><a class="station-tile" href="#/stations/direction"><span class="st-num">1</span>${icon('compass', 'tile-ico')}<strong>מוצאים כיוון</strong><span>${e(S.stations[0].lead)}</span><span class="go">לתחנה ←</span></a></div><div class="comp"><h3>שורת יום פתוח</h3><ul class="openday-list">${S.openDays.slice(0, 1).map(openDayRow).join('')}</ul></div><div class="comp"><h3>שדה טופס</h3><label class="field" for="dev-f">שם<input id="dev-f" placeholder="תווית קבועה מעל השדה"></label><p class="error">! שגיאה מוצגת ליד השדה, עם הסבר.</p></div><div class="comp"><h3>הודעות</h3><p class="notice"><strong>תוכן לדוגמה.</strong> מסמן תוכן שעוד לא אושר.</p><p class="disclaimer">גילוי נאות ואחריות, בטקסט קטן ומלא.</p></div></div></section><section id="dev-tokens"><h2 class="block-title">טוקנים</h2><div class="swatches">${swatches.map(([n, hex, use]) => `<div class="swatch"><span style="background:${hex}"></span><code dir="ltr">${n} ${hex}</code><small>${e(use)}</small></div>`).join('')}</div><ul class="spec-list"><li>גופן: Fb Absoluti (400 גוף, 700 כותרות), גיבוי Rubik ו־Arial. הגופן מסחרי, יש לוודא רישיון לשימוש באתר.</li><li>רדיוסים: כפתור 30 · כרטיס 20 · משטח hero 43.</li><li>מובייל קודם: טור אחד, שוליים 16, כפתור ראשי ברוחב מלא. מחשב: רוחב תוכן 1200.</li><li>מקור הטוקנים: עיצוב אתר הטיול הגדול (main.css, ‎--brand, ‎--orange, ‎--radius-*).</li></ul></section><section id="dev-data"><h2 class="block-title">קבצי נתונים</h2><ul class="spec-list"><li><code>site-data.js</code> · תחנות, שותפים, ימים פתוחים, מילון, כלים בתכנון, פרמטרי ממדים.</li><li><code>tools-data.js</code> · כיוונים ומיפוי השאלון, מלגות, קטלוג תארים.</li><li><code>data.js</code> · מוסדות ותנאי קבלה (91 תוכניות), ניתנים לעריכה במסך הניהול.</li><li>שמירה במכשיר (localStorage): ${Object.values(KEYS).map(k => `<code dir="ltr">${k}</code>`).join(' · ')}.</li><li>טופס פנייה: מצב הדגמה עד שמוגדר <code>lead.endpoint</code> ב־tools-data.js. שמות השדות lead_name ו־lead_phone.</li></ul><h3>כלים בתכנון (אפיון)</h3><ul class="spec-list">${S.planned.map(p => `<li>${A.link(`/planned/${p.id}`, p.title)}: ${e(p.what)}</li>`).join('')}</ul></section><section id="dev-events"><h2 class="block-title">אירועי מדידה</h2><p>נשלחים ל־dataLayer עם event, tool_type ו־item_id בלבד. אין שם, טלפון או סכומים.</p><div class="table-wrap"><table class="dev-table"><thead><tr><th scope="col">אירוע</th><th scope="col">מתי</th></tr></thead><tbody>${events.map(([n, w]) => `<tr><td dir="ltr"><code>${e(n)}</code></td><td>${e(w)}</td></tr>`).join('')}</tbody></table></div></section></div>`;
  main().querySelectorAll('[data-jump]').forEach(a => a.onclick = ev => { ev.preventDefault(); document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); });
 }

 // ---------- inner page hero (travel.lamishtahrer.co.il template) ----------
 // Every page heading (category pages, tools, stations, money pages) becomes the travel-site photo hero:
 // dark canvas, photo on the image side, yellow kicker, white title. The topic decides photo and kicker.
 const TOPICS = {
  preparation: ['photo-exam-prep.png', 'הכנה לתואר'], prep: ['photo-exam-prep.png', 'הכנה לתואר'],
  courses: ['photo-library.png', 'הכשרות וקורסים'],
  scholarships: ['photo-scholarships.jpg', 'מלגות'], money: ['photo-scholarships.jpg', 'מסדרים כסף'],
  tools: ['photo-graduation.jpg', 'כלים'], 'open-days': ['photo-graduation.jpg', 'בודקים קבלה'],
  benefits: ['photo-study-group.png', 'הטבות'], partners: ['photo-study-group.png', 'שותפים והטבות'],
  glossary: ['photo-library.png', 'מילון מונחים'], my: ['photo-library.png', 'שמור במכשיר'],
  planned: ['photo-library.png', 'בתכנון'], item: ['photo-library.png', 'פרטים מלאים'], dev: ['photo-library.png', 'פנימי']
 };
 function topicHero(m) {
  const head = m.querySelector('.page-heading'); if (!head) return;
  const [seg, sub] = location.hash.replace(/^#\/?/, '').split('?')[0].split('/');
  if (seg === 'admin') return;
  const st = seg === 'stations' && station(sub);
  const [file, label] = st ? [st.photo, ''] : (TOPICS[seg] || TOPICS.tools);
  head.classList.add('t-hero');
  if (file) head.style.setProperty('--hero-img', `url("assets/${file}")`);
  if (label && !head.querySelector('.page-heading__step, .tag, .t-kicker')) head.insertAdjacentHTML('afterbegin', `<span class="t-kicker">${e(label)}</span>`);
 }

 // ---------- "talk to us" (demo lead) ----------
 function helpPanel() {
  if (document.getElementById('help-fab')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `<button type="button" id="help-fab" class="help-fab" title="שאלה על לימודים? דברו איתנו" aria-expanded="false" aria-controls="help-panel" data-open-help>${icon('chat')}<span>שאלה על לימודים? דברו איתנו</span></button><div id="help-panel" class="help-panel" role="dialog" aria-modal="false" aria-labelledby="help-title" hidden><div class="help-head"><h2 id="help-title">דברו איתנו</h2><button type="button" class="help-close" aria-label="סגירה" data-close-help>✕</button></div><p class="notice demo-notice"><strong>מצב הדגמה.</strong> הטופס לא מחובר. פנייה לא תישלח ולא תישמר.</p><form id="help-form" novalidate><label class="field" for="help-topic">על מה תרצו לדבר?<select id="help-topic" name="topic">${S.stations.map(s => `<option>${e(s.name)}</option>`).join('')}<option>שותפים והטבות</option></select></label><label class="field" for="help-name">שם<input id="help-name" name="lead_name" autocomplete="name" maxlength="80" aria-describedby="help-name-err"></label><p class="error" id="help-name-err"></p><label class="field" for="help-phone">טלפון נייד<input id="help-phone" name="lead_phone" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" maxlength="14" placeholder="050-0000000" aria-describedby="help-phone-err"></label><p class="error" id="help-phone-err"></p><button type="submit" class="btn primary">שליחה (הדגמה)</button><div class="lead-result" role="status" aria-live="polite"></div></form></div>`;
  document.body.append(...wrap.children);
  const panel = document.getElementById('help-panel'), fab = document.getElementById('help-fab'), form = document.getElementById('help-form');
  const open = topic => { panel.hidden = false; fab.setAttribute('aria-expanded', 'true'); if (topic) { const sel = form.topic; if (![...sel.options].some(o => o.value === topic)) sel.add(new Option(topic, topic)); sel.value = topic; } form.lead_name.focus(); A.track('help_open', 'help', topic || ''); };
  const close = () => { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); fab.focus(); };
  document.addEventListener('click', ev => {
   const o = ev.target.closest('[data-open-help]'); if (o) { if (o === fab && !panel.hidden) close(); else open(o.dataset.openHelp || ''); return; }
   if (ev.target.closest('[data-close-help]')) close();
   const seg = ev.target.closest('[data-segment]'); if (seg) A.track('segment_select', 'home', seg.dataset.segment);
   const cal = ev.target.closest('[data-calendar]'); if (cal) A.track('open_day_calendar', 'open_days', cal.dataset.calendar);
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !panel.hidden) close(); });
  form.onsubmit = ev => {
   ev.preventDefault();
   const name = form.lead_name.value.trim(), phone = form.lead_phone.value.trim(), res = form.querySelector('.lead-result');
   const checks = [[form.lead_name, 'help-name-err', name.length >= 2 ? '' : 'כתבו שם, לפחות שתי אותיות.'], [form.lead_phone, 'help-phone-err', T.isMobilePhone(phone) ? '' : 'כתבו מספר נייד בן 10 ספרות, למשל 050-1234567.']];
   for (const [inp, err, msg] of checks) { document.getElementById(err).textContent = msg; if (msg) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); }
   const bad = checks.find(c => c[2]); if (bad) { bad[0].focus(); return; }
   res.className = 'lead-result demo-box'; res.innerHTML = `<strong>מצב הדגמה: הפנייה לא נשלחה.</strong> בגרסה המחוברת היא תגיע לצוות, עם הנושא: ${e(form.topic.value)}.`;
  };
 }

 // ---------- routing ----------
 const routes = [
  [/^\/$/, () => homePage()],
  [/^\/stations\/([a-z]+)$/, m => stationPage(m[1])],
  [/^\/partners$/, () => partnersPage()],
  [/^\/partners\/([a-z-]+)$/, m => partnerPage(m[1])],
  [/^\/money\/coverage$/, () => coveragePage()],
  [/^\/money\/savings$/, () => savingsPage()],
  [/^\/prep\/languages$/, () => languagesPage()],
  [/^\/open-days$/, () => openDaysPage()],
  [/^\/glossary$/, () => glossaryPage()],
  [/^\/my$/, () => myPage()],
  [/^\/dev$/, () => devPage()],
  [/^\/planned\/([a-z]+)$/, m => plannedPage(m[1])]
 ];
 window.SiteSketch = {
  handles: path => routes.some(([re]) => re.test(path)),
  header: (path, helpers) => { A = helpers; return header(path); },
  footer: helpers => { A = helpers; return footer(); },
  init: helpers => { A = helpers; helpPanel(); megaMenu(); const hdr = document.getElementById('header'); const onScroll = () => hdr.classList.toggle('is-scrolled', window.scrollY > 4); window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); },
  // After each page render: entrance animation for the page and reveal-on-scroll for cards.
  afterRender() {
   const m = main(); m.classList.remove('page-enter'); void m.offsetWidth; m.classList.add('page-enter');
   topicHero(m);
  },
  // Partner cards inside the existing category pages (prep courses, languages, scholarships).
  categoryExtras(categoryId, rootId, helpers) {
   A = helpers;
   let list = [];
   if (rootId === 'prep') list = S.partners.filter(p => p.group === 'prep' || (categoryId === 'amiranet' && p.id === 'english'));
   else if (categoryId === 'languages') list = S.partners.filter(p => p.group === 'languages');
   else if (rootId === 'scholarships') list = S.partners.filter(p => p.group === 'scholarships');
   if (!list.length) return '';
   return `<section class="cat-partners">${partnerSpots(list, 'השותפים שלנו בתחום')}</section>`;
  },
  render(path, helpers) { A = helpers; for (const [re, fn] of routes) { const m = path.match(re); if (m) return fn(m); } }
 };
})();
