/* UI for the three study tools. Content lives in tools-data.js, pure logic in tools-logic.js. */
(() => {
 'use strict';
 const D = window.STUDY_TOOLS_DATA, T = window.StudyToolsLogic;
 const KEYS = { quiz: 'lamishtahrer-direction-quiz-v1', docs: 'lamishtahrer-scholarship-docs-v1', gear: 'lamishtahrer-equipment-v1', gearField: 'lamishtahrer-equipment-field-v1', saved: 'lamishtahrer-saved-programs-v1' };
 const savedIds = () => { const v = read(KEYS.saved, []); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; };
 const PATHS = { quiz: '/tools/study-direction', scholarships: '/scholarships/finder', gear: '/equipment/start-list', admissions: '/tools/admissions' };
 const META = {
  [PATHS.quiz]: ['מה מתאים לי ללמוד? שאלון כיוון ללימודים | למשתחרר', 'חמש שאלות קצרות על מה שמעניין אותך ואיך תרצה שייראה יום העבודה שלך, ועד שלושה כיווני לימוד עם הסבר אישי.'],
  [PATHS.scholarships]: ['אילו מלגות כדאי לי לבדוק? מאתר מלגות למשוחררים | למשתחרר', 'סינון מלגות לפי שלב בלימודים, אזור, מוסד ונכונות להתנדב, עם מקור רשמי, תאריך בדיקה ורשימת מסמכים להגשה.'],
  [PATHS.admissions]: ['מה צריך כדי להתקבל לתואר? תנאי קבלה לפי מוסד | למשתחרר', 'מחפשים תואר ורואים את דרישות הקבלה של האוניברסיטאות: סכם, פסיכומטרי, בגרות ואנגלית, עם מקור ותאריך בדיקה ומה הצעד הבא.'],
  [PATHS.gear]: ['מה באמת צריך לקנות ללימודים? צ׳קליסט ציוד | למשתחרר', 'רשימת ציוד לפי תחום: מה צריך להתחלה, מה לחכות להנחיות החוג ומה לפי העדפה. ההתקדמות נשמרת במכשיר.']
 };
 let A; // helpers from app.js
 const main = () => document.getElementById('main');
 const e = v => A.e(v);
 const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
 const fmtDate = iso => iso ? iso.split('-').reverse().join('.') : '';
 const query = () => new URLSearchParams(location.hash.split('?')[1] || '');
 function read(key, fallback) { try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; } }
 function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { A.toast('השמירה במכשיר אינה זמינה בדפדפן הזה. הסימונים פעילים עד סגירת החלון.'); return false; } }
 const labelOf = (list, id) => (list.find(x => x.id === id) || {}).label || '';
 const direction = id => D.directions.find(d => d.id === id);
 const check = '<span class="opt-check" aria-hidden="true">✓</span>';
 let landingTracked = false;

 // ============ Tool 1: quiz ============
 const loadAnswers = () => T.normalizeAnswers(read(KEYS.quiz, null));
 const saveAnswers = a => write(KEYS.quiz, a);
 let compare = [], openLead = '';
 const QUESTIONS = {
  1: { title: 'מה מעניין אותך בחיים?', hint: 'אפשר לבחור כמה. חשבו על דברים שאתם נהנים לעשות, לא על מה ש״צריך״.', key: 'interests', options: () => D.quiz.interests, multi: true },
  2: { title: 'באילו משימות התנסית בצבא, בעבודה או בהתנדבות?', hint: 'אפשר לבחור כמה, ואפשר לדלג על השאלה.', key: 'tasks', options: () => D.quiz.tasks, multi: true, skippable: true },
  3: { title: 'מה מתוך הדברים האלה היית רוצה להמשיך לעשות?', hint: 'הניסיון שלך רק מחזק כיוון, ורק אם בא לך להמשיך בו.', key: 'keepTasks', multi: true,
       options: a => [...D.quiz.tasks.filter(t => a.tasks.includes(t.id)), { id: '__new', label: 'בא לי לנסות משהו חדש' }] },
  4: { title: 'איך היית רוצה שייראה יום עבודה שלך?', hint: 'אפשר לבחור יותר מאחת.', key: 'workday', options: () => D.quiz.workday, multi: true },
  5: { title: 'מה פתוח מבחינתך?', hint: 'בוחרים אחת.', key: 'track', options: () => D.quiz.tracks, multi: false }
 };
 function quizPage() {
  const q = query(), a = loadAnswers(), view = q.get('view'), step = Number(q.get('q')) || 0;
  if (view === 'all') return allDirectionsPage();
  const missing = T.firstIncomplete(a);
  if (view === 'results') { if (missing) return location.replace(`#${PATHS.quiz}?q=${missing}`); return resultsPage(a); }
  if (step >= 1 && step <= 5) {
   // A deep link past an unanswered question goes to the first unanswered one.
   if (missing && step > missing) return location.replace(`#${PATHS.quiz}?q=${missing}`);
   if (step === 3 && (!a.tasks.length || a.tasksSkipped)) return location.replace(`#${PATHS.quiz}?q=4`);
   return questionPage(step, a);
  }
  introPage(a, missing);
 }
 function quizCrumbs(last) { return A.breadcrumbs([{ name: 'כלים', path: '/tools' }, ...(last ? [{ name: 'מה מתאים לי ללמוד?', path: PATHS.quiz }, { name: last }] : [{ name: 'מה מתאים לי ללמוד?' }])]); }
 function introPage(a, missing) {
  const started = a.interests.length > 0;
  main().innerHTML = `<div class="container page-wrap quiz-wrap">${quizCrumbs()}<section class="guide-panel"><div class="eyebrow">שאלון כיוון ללימודים</div><h1>מה מתאים לי ללמוד?</h1><p>חמש שאלות קצרות, שאלה אחת בכל מסך. בסוף מקבלים עד שלושה כיווני לימוד עם הסבר שמבוסס על התשובות שלך. אפשר לחזור ולשנות כל תשובה.</p><div class="stack-actions">${A.link(`${PATHS.quiz}?q=1`, started ? 'להתחיל מחדש ←' : 'בואו נתחיל ←', 'btn primary wide-mobile', 'data-start')}${started ? (missing ? A.link(`${PATHS.quiz}?q=${missing}`, 'להמשיך מאיפה שעצרתי ←', 'btn outline wide-mobile') : A.link(`${PATHS.quiz}?view=results`, 'לתוצאות שלי ←', 'btn outline wide-mobile')) : ''}</div><p class="small">התשובות נשמרות במכשיר הזה בלבד. לא צריך להירשם כדי לראות תוצאות.</p></section><p class="skip-quiz">כבר יודעים מה רוצים ללמוד? ${A.link(`${PATHS.quiz}?view=all`, 'לכל 8 הכיוונים', 'text-link')}</p></div>`;
  main().querySelector('[data-start]').addEventListener('click', ev => { if (started) { ev.preventDefault(); saveAnswers(T.emptyAnswers()); compare = []; location.hash = `${PATHS.quiz}?q=1`; } });
 }
 function questionPage(step, a) {
  const Q = QUESTIONS[step], options = Q.options(a);
  if (step === 1) { try { if (!sessionStorage.getItem('quiz-started')) { sessionStorage.setItem('quiz-started', '1'); A.track('quiz_start', 'study_direction'); } } catch { /* storage blocked */ } }
  const isSelected = id => Q.key === 'keepTasks' ? (id === '__new' ? a.tryNew : a.keepTasks.includes(id)) : Q.multi ? a[Q.key].includes(id) : a[Q.key] === id;
  main().innerHTML = `<div class="container page-wrap quiz-wrap">${quizCrumbs(`שאלה ${step}`)}<div class="quiz-card"><div class="quiz-progress"><span>שאלה ${step} מתוך 5</span><div class="progress-track" aria-hidden="true"><span style="width:${step * 20}%"></span></div></div><h1 id="q-title" tabindex="-1">${e(Q.title)}</h1><p class="quiz-hint">${e(Q.hint)}</p><div class="options ${Q.multi ? '' : 'single'}" role="group" aria-labelledby="q-title">${options.map(o => `<button type="button" class="option ${o.id === '__new' ? 'option-new' : ''}" data-opt="${e(o.id)}" aria-pressed="${isSelected(o.id)}">${check}<span class="opt-text"><span>${e(o.label)}</span>${o.hint ? `<small>${e(o.hint)}</small>` : ''}</span><span class="sr-only">${isSelected(o.id) ? ' (נבחר)' : ''}</span></button>`).join('')}</div><p class="error" id="q-error" role="alert"></p><div class="quiz-nav">${step > 1 ? `<button type="button" class="btn outline" data-back>→ חזרה</button>` : A.link(PATHS.quiz, '→ חזרה', 'btn outline')}<div class="quiz-nav-end">${Q.skippable ? '<button type="button" class="btn outline" data-skip>דילוג על השאלה</button>' : ''}<button type="button" class="btn primary" data-next>${step === 5 ? 'לתוצאות ←' : 'המשך ←'}</button></div></div></div></div>`;
  const root = main();
  root.querySelector('.options').addEventListener('click', ev => {
   const btn = ev.target.closest('[data-opt]'); if (!btn) return;
   const id = btn.dataset.opt, cur = loadAnswers();
   if (Q.key === 'keepTasks') {
    if (id === '__new') { cur.tryNew = !cur.tryNew; if (cur.tryNew) cur.keepTasks = []; }
    else { cur.keepTasks = toggle(cur.keepTasks, id); if (cur.keepTasks.length) cur.tryNew = false; }
   } else if (Q.multi) { cur[Q.key] = toggle(cur[Q.key], id); if (Q.key === 'tasks') cur.tasksSkipped = false; }
   else cur[Q.key] = id;
   cur.refine = ''; saveAnswers(cur); compare = [];
   root.querySelectorAll('[data-opt]').forEach(b => { const sel = Q.key === 'keepTasks' ? (b.dataset.opt === '__new' ? cur.tryNew : cur.keepTasks.includes(b.dataset.opt)) : Q.multi ? cur[Q.key].includes(b.dataset.opt) : cur[Q.key] === b.dataset.opt; b.setAttribute('aria-pressed', String(sel)); b.querySelector('.sr-only').textContent = sel ? ' (נבחר)' : ''; });
   root.querySelector('#q-error').textContent = '';
  });
  root.querySelector('[data-next]').onclick = () => {
   const cur = loadAnswers();
   if (!T.stepComplete(step, cur)) { root.querySelector('#q-error').textContent = step === 3 ? 'בחרו משימה אחת לפחות, או ״בא לי לנסות משהו חדש״.' : step === 5 ? 'בחרו אחת מהאפשרויות כדי להמשיך.' : 'בחרו אפשרות אחת לפחות כדי להמשיך.'; return; }
   if (step === 2 && !cur.tasks.length) { cur.tasksSkipped = true; saveAnswers(cur); }
   const next = T.nextStep(step, cur);
   location.hash = next > 5 ? `${PATHS.quiz}?view=results` : `${PATHS.quiz}?q=${next}`;
  };
  const back = root.querySelector('[data-back]'); if (back) back.onclick = () => { location.hash = `${PATHS.quiz}?q=${T.prevStep(step, loadAnswers())}`; };
  const skip = root.querySelector('[data-skip]'); if (skip) skip.onclick = () => { const cur = loadAnswers(); cur.tasks = []; cur.keepTasks = []; cur.tryNew = false; cur.tasksSkipped = true; saveAnswers(cur); location.hash = `${PATHS.quiz}?q=4`; };
 }
 const toggle = (list, id) => list.includes(id) ? list.filter(x => x !== id) : [...list, id];
 function trackText(d, track) {
  if (track === 'degree') return d.tracks.degree;
  if (track === 'course') return d.tracks.course;
  return [d.tracks.degree && `תואר: ${d.tracks.degree}`, d.tracks.course && `קורס או הכשרה: ${d.tracks.course}`].filter(Boolean).join(' · ');
 }
 function reasons(r) {
  const out = [];
  for (const id of r.interestHits) out.push(`סימנת שמעניין אותך: ״${labelOf(D.quiz.interests, id)}״. ${r.direction.links[id] || ''}`);
  for (const id of r.workdayHits) out.push(`בחרת ״${labelOf(D.quiz.workday, id)}״ כסוג יום העבודה שמתאים לך, וזה חלק מרכזי בעבודה בתחום.`);
  for (const id of r.experienceHits) out.push(`רצית להמשיך במשהו שכבר עשית: ״${labelOf(D.quiz.tasks, id)}״.`);
  if (r.refined) out.push(`בחרת במשפט ״${r.direction.hook}״ כמשפט שהכי מתאר אותך.`);
  return out.slice(0, 3);
 }
 function directionCard(d, a, why) {
  const isCompared = compare.includes(d.id);
  return `<article class="direction-card" id="dir-${e(d.id)}"><span class="tag">${e(a.track === 'course' ? 'קורס או הכשרה' : a.track === 'degree' ? 'תואר' : d.tracks.degree && d.tracks.course ? 'תואר או הכשרה' : d.tracks.degree ? 'תואר' : 'הכשרה')}</span><h2>${e(d.name)}</h2>${why}<dl class="meta-list"><dt>דוגמה למשימה מהתחום</dt><dd>${e(d.example)}</dd><dt>סוג המסלול</dt><dd>${e(trackText(d, a.track))}</dd></dl><label class="pick compare-pick"><input type="checkbox" data-compare="${e(d.id)}" ${isCompared ? 'checked' : ''}> להשוואה</label><div class="card-actions"><button type="button" class="btn primary" data-lead="${e(d.id)}" aria-expanded="${openLead === d.id}" aria-controls="lead-${e(d.id)}">מעניין אותי לשמוע עוד</button><div class="card-links">${A.link(`${PATHS.gear}?field=${d.id}&from=quiz`, 'ציוד לתחום הזה ←', 'text-link')}${A.link(`${PATHS.scholarships}?stage=${a.track === 'course' ? 'vocational' : 'year1'}&from=quiz`, 'מלגות שכדאי לבדוק ←', 'text-link')}${d.admissionsDegree && a.track !== 'course' ? A.link(`${PATHS.admissions}?degree=${encodeURIComponent(d.admissionsDegree)}`, 'תנאי קבלה לתואר ←', 'text-link') : ''}</div></div><div id="lead-${e(d.id)}" class="lead-slot">${openLead === d.id ? leadForm(d) : ''}</div></article>`;
 }
 function resultsPage(a) {
  const ranked = T.rankDirections(D.directions, a, D.quiz.weights), top = ranked.slice(0, 3), refine = T.refineCandidates(ranked, a);
  compare = compare.filter(id => top.some(r => r.direction.id === id));
  A.track('quiz_results_view', 'study_direction', top.map(r => r.direction.id).join(','));
  const summary = [`מעניין אותך: ${a.interests.map(id => labelOf(D.quiz.interests, id)).join(', ')}`, `יום עבודה: ${a.workday.map(id => labelOf(D.quiz.workday, id)).join(', ')}`, `פתוח לך: ${labelOf(D.quiz.tracks, a.track)}`];
  main().innerHTML = `<div class="container page-wrap">${quizCrumbs('התוצאות שלך')}<div class="page-heading"><div class="eyebrow">התוצאות שלך</div><h1>${top.length ? 'כיוונים שמתאימים לתשובות שלך' : 'לא מצאנו כיוון שמתאים לכל התשובות'}</h1><p>${top.length ? 'מסודרים לפי מה שאמרת שמעניין אותך ואיך תרצה שייראה היום שלך. זו נקודת פתיחה לבדיקה, לא החלטה.' : 'אפשר לשנות תשובה אחת ולנסות שוב.'}</p></div><div class="answer-summary"><ul>${summary.map(s => `<li>${e(s)}</li>`).join('')}</ul>${A.link(`${PATHS.quiz}?q=1`, 'שינוי תשובות', 'btn outline small')}</div>${refine.length ? `<section class="refine guide-panel" aria-labelledby="refine-title"><h2 id="refine-title">רוצה לדייק? שאלה אחת נוספת</h2><p>כמה כיוונים קרובים מאוד לתשובות שלך. איזה משפט הכי מתאר אותך?</p><div class="options">${refine.map(d => `<button type="button" class="option" data-refine="${e(d.id)}" aria-pressed="false">${check}<span class="opt-text"><span>${e(d.hook)}</span></span></button>`).join('')}</div><button type="button" class="text-link plain" data-refine-skip>לא עכשיו</button></section>` : ''}${top.length ? `<div class="compare-bar" role="status"><span>${compare.length === 2 ? 'בחרת שני כיוונים.' : `סמנו שני כיוונים כדי להשוות ביניהם (${compare.length}/2).`}</span><button type="button" class="btn small dark" data-show-compare ${compare.length === 2 ? '' : 'disabled'}>השוואה ←</button></div><div class="direction-grid">${top.map(r => directionCard(r.direction, a, `<div class="why"><h3>למה זה עולה לך</h3><ul>${reasons(r).map(x => `<li>${e(x)}</li>`).join('')}</ul></div>`)).join('')}</div><div id="compare-slot"></div>` : `<div class="empty"><h3>אין כיוון שמתאים ל״${e(labelOf(D.quiz.tracks, a.track))}״ יחד עם שאר התשובות</h3><p>אפשר לבחור ״שתי האפשרויות״ בשאלה האחרונה, או להוסיף עוד תחומי עניין.</p><button type="button" class="btn primary" data-track-both>להציג גם ${a.track === 'course' ? 'תארים' : 'קורסים'}</button></div>`}<p class="skip-quiz">לא מוצאים את עצמכם? ${A.link(`${PATHS.quiz}?view=all`, 'לכל 8 הכיוונים', 'text-link')}</p></div>`;
  bindDirectionCards(a);
  const root = main();
  root.querySelectorAll('[data-refine]').forEach(b => b.onclick = () => { const cur = loadAnswers(); cur.refine = b.dataset.refine; saveAnswers(cur); resultsPage(cur); });
  const skipRefine = root.querySelector('[data-refine-skip]'); if (skipRefine) skipRefine.onclick = () => root.querySelector('.refine').remove();
  const both = root.querySelector('[data-track-both]'); if (both) both.onclick = () => { const cur = loadAnswers(); cur.track = 'both'; saveAnswers(cur); resultsPage(cur); };
  const showCompare = root.querySelector('[data-show-compare]');
  if (showCompare) showCompare.onclick = () => { renderCompare(a); document.getElementById('compare-slot').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
 }
 function allDirectionsPage() {
  const a = loadAnswers(); if (!a.track) a.track = 'both';
  compare = compare.filter(id => direction(id));
  main().innerHTML = `<div class="container page-wrap">${quizCrumbs('כל הכיוונים')}<div class="page-heading"><h1>כל כיווני הלימוד</h1><p>כבר יודעים מה מעניין אתכם? אפשר לדלג על השאלון, להשוות בין שני כיוונים ולבקש שיחה על כיוון אחד.</p></div><div class="compare-bar" role="status"><span>${compare.length === 2 ? 'בחרת שני כיוונים.' : `סמנו שני כיוונים כדי להשוות ביניהם (${compare.length}/2).`}</span><button type="button" class="btn small dark" data-show-compare ${compare.length === 2 ? '' : 'disabled'}>השוואה ←</button></div><div class="direction-grid">${D.directions.map(d => directionCard(d, a, `<p>${e(d.learn)}</p>`)).join('')}</div><div id="compare-slot"></div><p class="skip-quiz">${A.link(PATHS.quiz, 'לשאלון: מה מתאים לי ללמוד? ←', 'text-link')}</p></div>`;
  bindDirectionCards(a);
  main().querySelector('[data-show-compare]').onclick = () => { renderCompare(a); document.getElementById('compare-slot').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
 }
 function bindDirectionCards(a) {
  const root = main();
  root.querySelectorAll('[data-compare]').forEach(box => box.onchange = () => {
   const id = box.dataset.compare;
   if (box.checked && compare.length >= 2) { box.checked = false; A.toast('אפשר להשוות שני כיוונים בכל פעם. הסירו סימון מכיוון אחר.'); return; }
   compare = box.checked ? [...compare, id] : compare.filter(x => x !== id);
   const bar = root.querySelector('.compare-bar span'), btn = root.querySelector('[data-show-compare]');
   bar.textContent = compare.length === 2 ? 'בחרת שני כיוונים.' : `סמנו שני כיוונים כדי להשוות ביניהם (${compare.length}/2).`;
   btn.disabled = compare.length !== 2; if (compare.length !== 2) document.getElementById('compare-slot').innerHTML = '';
  });
  root.querySelectorAll('[data-lead]').forEach(btn => btn.onclick = () => {
   const id = btn.dataset.lead, slot = document.getElementById(`lead-${id}`), wasOpen = openLead === id;
   root.querySelectorAll('.lead-slot').forEach(s => { s.innerHTML = ''; }); root.querySelectorAll('[data-lead]').forEach(b => b.setAttribute('aria-expanded', 'false'));
   openLead = wasOpen ? '' : id;
   if (!wasOpen) { slot.innerHTML = leadForm(direction(id)); btn.setAttribute('aria-expanded', 'true'); bindLead(slot, direction(id)); slot.querySelector('input').focus(); A.track('direction_select', 'study_direction', id); }
  });
  if (openLead) { const slot = document.getElementById(`lead-${openLead}`); if (slot) bindLead(slot, direction(openLead)); else openLead = ''; }
 }
 function renderCompare(a) {
  const [x, y] = compare.map(direction); if (!x || !y) return;
  const rows = [['מה לומדים', d => d.learn], ['מה עושים בפועל', d => d.doing], ['דוגמה למשימה', d => d.example], ['סוג המסלול', d => trackText(d, a.track)]];
  document.getElementById('compare-slot').innerHTML = `<section class="compare" aria-labelledby="compare-title"><h2 id="compare-title" tabindex="-1">${e(x.name)} מול ${e(y.name)}</h2><div class="compare-head" aria-hidden="true"><span></span><strong>${e(x.name)}</strong><strong>${e(y.name)}</strong></div>${rows.map(([label, get]) => `<div class="compare-row"><h3>${e(label)}</h3><div class="compare-cell"><strong class="cell-name">${e(x.name)}</strong><p>${e(get(x))}</p></div><div class="compare-cell"><strong class="cell-name">${e(y.name)}</strong><p>${e(get(y))}</p></div></div>`).join('')}<div class="compare-actions"><button type="button" class="btn primary" data-lead-from-compare="${e(x.id)}">לשמוע עוד על ${e(x.name)}</button><button type="button" class="btn primary" data-lead-from-compare="${e(y.id)}">לשמוע עוד על ${e(y.name)}</button></div></section>`;
  document.getElementById('compare-title').focus({ preventScroll: true });
  document.querySelectorAll('[data-lead-from-compare]').forEach(b => b.onclick = () => { const card = main().querySelector(`[data-lead="${b.dataset.leadFromCompare}"]`); card.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (openLead !== b.dataset.leadFromCompare) card.click(); });
 }

 // ---- lead form ----
 const demoLead = () => !D.lead || !D.lead.endpoint;
 function leadForm(d) {
  return `<form class="lead-form" novalidate><h3>נשמח לספר לך עוד על ${e(d.name)}</h3><p>משאירים שם וטלפון, וצוות למשתחרר יחזור אלייך בטלפון בנוגע לכיוון <strong>${e(d.name)}</strong>. הפרטים משמשים רק לחזרה אלייך.</p>${demoLead() ? '<p class="notice demo-notice"><strong>מצב הדגמה.</strong> הטופס עדיין לא מחובר. פנייה לא תישלח ולא תישמר.</p>' : ''}<label class="field" for="lead-name-${e(d.id)}">שם<input id="lead-name-${e(d.id)}" name="lead_name" autocomplete="name" maxlength="80" aria-describedby="lead-name-err-${e(d.id)}"></label><p class="error" id="lead-name-err-${e(d.id)}"></p><label class="field" for="lead-phone-${e(d.id)}">טלפון נייד<input id="lead-phone-${e(d.id)}" name="lead_phone" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" maxlength="14" placeholder="050-0000000" aria-describedby="lead-phone-err-${e(d.id)}"></label><p class="error" id="lead-phone-err-${e(d.id)}"></p>${demoLead() ? '<label class="pick test-toggle"><input type="checkbox" name="simulate_fail"> לבדיקה: הדמיית תקלה בשליחה</label>' : ''}<div class="lead-actions"><button type="submit" class="btn primary">${demoLead() ? 'שליחה (הדגמה)' : 'שליחה'}</button><button type="button" class="btn outline" data-lead-cancel>ביטול</button></div><div class="lead-result" role="status" aria-live="polite"></div></form>`;
 }
 function bindLead(slot, d) {
  const form = slot.querySelector('form'), result = form.querySelector('.lead-result');
  form.querySelector('[data-lead-cancel]').onclick = () => { openLead = ''; slot.innerHTML = ''; const b = main().querySelector(`[data-lead="${d.id}"]`); b.setAttribute('aria-expanded', 'false'); b.focus(); };
  form.onsubmit = async ev => {
   ev.preventDefault();
   const name = form.lead_name.value.trim(), phone = form.lead_phone.value.trim();
   const fields = [[form.lead_name, name.length >= 2 ? '' : 'כתבו שם, לפחות שתי אותיות.'], [form.lead_phone, T.isMobilePhone(phone) ? '' : 'כתבו מספר נייד ישראלי בן 10 ספרות, למשל 050-1234567.']];
   for (const [input, msg] of fields) { document.getElementById(input.getAttribute('aria-describedby')).textContent = msg; if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
   const bad = fields.find(f => f[1]); if (bad) { bad[0].focus(); return; }
   const submit = form.querySelector('[type=submit]'); submit.disabled = true; result.className = 'lead-result'; result.textContent = 'שולחים...';
   const fail = () => { result.className = 'lead-result error-box'; result.textContent = 'לא הצלחנו לשלוח את הפנייה, והיא לא נקלטה. בדקו את החיבור ונסו שוב בעוד רגע.'; submit.disabled = false; };
   if (demoLead()) {
    // Demo mode: nothing leaves the browser, nothing is stored and no lead is counted in analytics.
    await new Promise(r => setTimeout(r, 400));
    if (form.simulate_fail && form.simulate_fail.checked) { fail(); result.textContent += ' (הדמיית תקלה)'; return; }
    result.className = 'lead-result demo-box'; result.innerHTML = `<strong>מצב הדגמה: הפנייה לא נשלחה.</strong> בגרסה המחוברת הפנייה תישלח לצוות יחד עם הכיוון שבחרת: ${e(d.name)}.`;
    submit.disabled = false; return;
   }
   try {
    const res = await fetch(D.lead.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, phone: phone.replace(/[\s-]/g, ''), direction_id: d.id, direction_name: d.name, form: 'study_direction' }) });
    if (!res.ok) throw new Error(String(res.status));
    form.innerHTML = `<div class="lead-result success-box" role="status"><strong>הפנייה התקבלה.</strong> צוות למשתחרר יחזור אלייך בנוגע ל${e(d.name)}.</div>`;
    A.track('lead_submit_success', 'study_direction', d.id); // no name or phone in analytics
   } catch { fail(); }
  };
 }

 // ============ Tool 2: scholarships ============
 const F = D.scholarshipFilters;
 const FILTER_LABELS = { stage: 'שלב בלימודים', region: 'אזור מגורים', institution: 'מוסד', volunteer: 'נכונות להתנדב' };
 let filters = null, openSch = new Set(), fromQuiz = false;
 function scholarshipsPage() {
  const q = query();
  filters = { stage: '', region: '', institution: '', volunteer: '', attributes: [] };
  for (const k of T.FILTER_KEYS) { const v = q.get(k); if (v && F[k].some(o => o.id === v)) filters[k] = v; }
  filters.attributes = (q.get('attr') || '').split(',').filter(a => F.attributes.some(o => o.id === a));
  fromQuiz = q.get('from') === 'quiz';
  const select = (key, all) => `<label class="field" for="f-${key}">${FILTER_LABELS[key]}<select id="f-${key}" data-filter="${key}"><option value="">${all}</option>${F[key].map(o => `<option value="${o.id}" ${filters[key] === o.id ? 'selected' : ''}>${e(o.label)}</option>`).join('')}</select></label>`;
  main().innerHTML = `<div class="container page-wrap">${A.breadcrumbs([{ name: 'מלגות', path: '/scholarships' }, { name: 'אילו מלגות כדאי לי לבדוק?' }])}<div class="page-heading"><h1>אילו מלגות כדאי לי לבדוק?</h1><p>מסננים לפי מה שידוע לך. כל המסננים אופציונליים. ההגשה עצמה נעשית באתר של הגוף שמעניק את המלגה.</p></div><p class="notice">הכלי לא קובע זכאות. לכל מלגה מופיעים מקור ותאריך בדיקה, והתנאים המחייבים נמצאים אצל הגוף המעניק.</p>${fromQuiz ? '<p class="notice green">השלב בלימודים נבחר לפי תוצאות השאלון. אפשר לשנות אותו.</p>' : ''}<div class="sch-layout"><aside class="sch-filters" id="sch-filters" aria-label="סינון מלגות"><form id="sch-form">${select('stage', 'כל השלבים')}${select('region', 'לא משנה')}${select('institution', 'עוד לא ידוע')}${select('volunteer', 'לא משנה')}<fieldset class="attr-set"><legend>מאפיין רלוונטי (לא חובה)</legend>${F.attributes.map(o => `<label class="pick"><input type="checkbox" data-attr="${o.id}" ${filters.attributes.includes(o.id) ? 'checked' : ''}> ${e(o.label)}</label>`).join('')}</fieldset><button type="button" class="btn outline small" data-clear>ניקוי כל המסננים</button></form></aside><div class="sch-main"><div class="sch-bar"><button type="button" class="btn outline small filter-toggle" aria-expanded="false" aria-controls="sch-filters">סינון</button><span id="sch-count" role="status"></span></div><div id="sch-results"></div></div></div></div>`;
  const root = main();
  root.querySelector('#sch-form').addEventListener('change', ev => {
   const t = ev.target;
   if (t.dataset.filter) filters[t.dataset.filter] = t.value;
   if (t.dataset.attr) filters.attributes = t.checked ? [...filters.attributes, t.dataset.attr] : filters.attributes.filter(x => x !== t.dataset.attr);
   renderScholarships();
  });
  root.querySelector('[data-clear]').onclick = () => clearFilters();
  const toggleBtn = root.querySelector('.filter-toggle');
  toggleBtn.onclick = () => { const open = toggleBtn.getAttribute('aria-expanded') !== 'true'; toggleBtn.setAttribute('aria-expanded', String(open)); root.querySelector('#sch-filters').classList.toggle('open', open); };
  root.querySelector('#sch-results').addEventListener('click', onScholarshipClick);
  root.querySelector('#sch-results').addEventListener('change', onDocCheck);
  renderScholarships();
  // ?focus=<id> (from the menu): scroll to that scholarship and mark it for a moment.
  const focusId = q.get('focus'), card = focusId && document.getElementById(`sch-${focusId}`);
  if (card) { card.classList.add('is-focused'); requestAnimationFrame(() => card.scrollIntoView({ block: 'center' })); setTimeout(() => card.classList.remove('is-focused'), 2400); }
 }
 function clearFilters() {
  filters = { stage: '', region: '', institution: '', volunteer: '', attributes: [] };
  main().querySelectorAll('[data-filter]').forEach(s => { s.value = ''; }); main().querySelectorAll('[data-attr]').forEach(c => { c.checked = false; });
  renderScholarships();
 }
 function activeCount() { return T.FILTER_KEYS.filter(k => filters[k]).length + (filters.attributes.length ? 1 : 0); }
 function whyScholarship(s) {
  const out = [];
  if (filters.stage) out.push(`מתאימה לשלב שבחרת: ${labelOf(F.stage, filters.stage)}.`);
  if (filters.institution) out.push(`פתוחה ללומדים ב${labelOf(F.institution, filters.institution)}.`);
  if (s.region === 'priority') out.push(filters.region === 'priority' ? 'מיועדת לגרים באזור עדיפות לאומית, כמו שסימנת.' : 'מיועדת לגרים באזור עדיפות לאומית. כדאי לבדוק אם היישוב שלך ברשימה.');
  if (s.volunteering === 'yes') out.push(filters.volunteer === 'yes' ? 'דורשת התנדבות, וסימנת שזה מתאים לך.' : 'דורשת התנדבות או חונכות בתמורה למלגה.');
  else if (s.volunteering === 'no') out.push('לא דורשת שעות התנדבות.');
  else out.push('בחלק מהמסלולים נדרשת פעילות התנדבותית.');
  const hits = filters.attributes.filter(x => s.audiences.includes(x));
  if (hits.length) out.push(`פונה גם ל${hits.map(id => labelOf(F.attributes, id).replace(/^שירתתי כ/, '')).join(', ')}.`);
  if (!activeCount()) out.unshift('לא בחרת מסננים, לכן מוצגות כל המלגות שמועד ההגשה שלהן לא עבר.');
  return out;
 }
 const STATUS = { open: ['פתוחה להגשה', '✓'], unpublished: ['מועד לא פורסם', '?'], upcoming: ['טרם נפתחה', '◷'], closed: ['ההגשה נסגרה', '✕'] };
 function scholarshipCard(s, status) {
  const docs = read(KEYS.docs, {})[s.id] || {}, done = s.documents.filter((_, i) => docs[i]).length, open = openSch.has(s.id);
  const deadline = s.deadline ? fmtDate(s.deadline) : 'לא פורסם';
  return `<article id="sch-${e(s.id)}" class="sch-card ${status === 'closed' ? 'is-closed' : ''}"><span class="status status-${status}"><span aria-hidden="true">${STATUS[status][1]}</span> ${STATUS[status][0]}${status === 'open' && s.sourceKind === 'secondary' ? ' (לפי מקור משני)' : ''}</span><h2>${e(s.name)}</h2><p class="provider">${e(s.provider)}</p><dl class="meta-list"><dt>למי מיועדת</dt><dd>${e(s.forWhom)}</dd><dt>סכום</dt><dd>${e(s.amount || 'לא פורסם')}</dd><dt>מועד אחרון</dt><dd><strong>${e(deadline)}</strong>${s.opens && status === 'upcoming' ? ` · נפתחת ב־${fmtDate(s.opens)}` : ''}${s.deadlineNote ? `<br><span class="small">${e(s.deadlineNote)}</span>` : ''}</dd></dl>${status === 'closed' ? '' : `<div class="why"><h3>למה הופיעה</h3><ul>${whyScholarship(s).map(x => `<li>${e(x)}</li>`).join('')}</ul></div>`}<div class="why"><h3>תנאים שעדיין צריך לבדוק</h3><ul>${s.conditions.map(x => `<li>${e(x)}</li>`).join('')}</ul></div>${status === 'closed' ? '' : `<button type="button" class="btn outline small" data-sch-toggle="${e(s.id)}" aria-expanded="${open}" aria-controls="sch-detail-${e(s.id)}">${open ? 'סגירת המסמכים וההגשה' : `מסמכים והגשה${done ? ` (${done}/${s.documents.length})` : ''}`}</button><div class="sch-detail" id="sch-detail-${e(s.id)}" ${open ? '' : 'hidden'}><h3>מסמכים להכנה</h3><p class="small">${s.docsKind === 'official' ? 'לפי האתר הרשמי של הגוף המעניק.' : 'רשימת הכנה כללית. הגוף המעניק לא פרסם רשימה מלאה, לכן בדקו באתר שלו מה נדרש.'}</p><ul class="doc-list">${s.documents.map((doc, i) => `<li><label class="pick"><input type="checkbox" data-doc="${e(s.id)}" data-doc-i="${i}" ${docs[i] ? 'checked' : ''}> ${e(doc)}</label></li>`).join('')}</ul><p class="small" data-doc-progress="${e(s.id)}">סימנת ${done} מתוך ${s.documents.length}. הסימון נשמר במכשיר הזה.</p><a class="btn primary" href="${e(s.applyUrl)}" target="_blank" rel="noopener noreferrer" data-apply="${e(s.id)}">להגשה באתר הרשמי ↗</a></div>`}<p class="source small">מקור: <a class="text-link" href="${e(s.sourceUrl)}" target="_blank" rel="noopener noreferrer">${s.sourceKind === 'official' ? 'האתר הרשמי' : 'מקור משני, דורש אימות'} ↗</a> · נבדק ב־${fmtDate(s.checked)}</p></article>`;
 }
 function renderScholarships() {
  const { active, closed } = T.filterScholarships(D.scholarships, filters, today());
  const count = activeCount();
  main().querySelector('.filter-toggle').textContent = count ? `סינון (${count} פעילים)` : 'סינון';
  main().querySelector('#sch-count').textContent = `${active.length} מלגות לבדיקה`;
  let html;
  if (active.length) html = `<div class="sch-list">${active.map(s => scholarshipCard(s, T.scholarshipStatus(s, today()))).join('')}</div>`;
  else {
   const tip = T.suggestFilterRemoval(D.scholarships, filters, today());
   html = `<div class="empty"><h3>לא נמצאו מלגות פתוחות שמתאימות לכל המסננים</h3><p>${tip ? `אם תסירו את המסנן ״${FILTER_LABELS[tip.key]}״ יוצגו ${tip.count} מלגות.` : 'נסו לנקות את המסננים.'}</p><div class="stack-actions center">${tip ? `<button type="button" class="btn primary" data-remove-filter="${tip.key}">להסיר את ״${FILTER_LABELS[tip.key]}״</button>` : ''}<button type="button" class="btn outline" data-clear-all>ניקוי כל המסננים</button></div></div>`;
  }
  if (closed.length) html += `<details class="closed-list"><summary>מלגות שמועד ההגשה שלהן עבר (${closed.length})</summary><p class="small">לא ניתן להגיש אליהן כרגע. הן מוצגות כדי שתדעו לחזור בשנה הבאה.</p><div class="sch-list">${closed.map(s => scholarshipCard(s, 'closed')).join('')}</div></details>`;
  main().querySelector('#sch-results').innerHTML = html;
 }
 function onScholarshipClick(ev) {
  const t = ev.target.closest('[data-sch-toggle],[data-apply],[data-remove-filter],[data-clear-all]'); if (!t) return;
  if (t.dataset.apply) return A.track('scholarship_apply_click', 'scholarships', t.dataset.apply);
  if (t.dataset.clearAll !== undefined) return clearFilters();
  if (t.dataset.removeFilter) { filters[t.dataset.removeFilter] = ''; main().querySelector(`[data-filter="${t.dataset.removeFilter}"]`).value = ''; return renderScholarships(); }
  const id = t.dataset.schToggle; openSch.has(id) ? openSch.delete(id) : openSch.add(id); renderScholarships();
  main().querySelector(`[data-sch-toggle="${id}"]`).focus();
 }
 function onDocCheck(ev) {
  const id = ev.target.dataset.doc; if (!id) return;
  const all = read(KEYS.docs, {}); all[id] = { ...(all[id] || {}), [ev.target.dataset.docI]: ev.target.checked }; write(KEYS.docs, all);
  const s = D.scholarships.find(x => x.id === id), done = s.documents.filter((_, i) => all[id][i]).length;
  main().querySelector(`[data-doc-progress="${id}"]`).textContent = `סימנת ${done} מתוך ${s.documents.length}. הסימון נשמר במכשיר הזה.`;
 }

 // ============ Tool 3: equipment ============
 function gearPage() {
  const q = query();
  let field = q.get('field') || read(KEYS.gearField, '');
  if (field && !direction(field)) field = '';
  const fromQ = q.get('from') === 'quiz' && field;
  write(KEYS.gearField, field);
  const { isBase, items } = T.equipmentFor(D, field), owned = (read(KEYS.gear, {})[field || 'base']) || {};
  const d = direction(field), fieldName = d ? d.name : 'כל התחומים';
  const shareUrl = `${location.origin}${location.pathname}#${PATHS.gear}?field=${encodeURIComponent(field)}&src=wa`;
  const text = T.shareText(fieldName, D.equipmentGroups, items, shareUrl);
  const have = items.filter(x => owned[x.id]).length;
  const groups = D.equipmentGroups.map(g => { const list = items.filter(x => x.group === g.id); return list.length ? `<section class="gear-group" aria-labelledby="g-${g.id}"><h2 id="g-${g.id}">${e(g.label)} <span class="count">${list.filter(x => !owned[x.id]).length} חסרים</span></h2><ul class="gear-list">${list.map(x => gearItem(x, !!owned[x.id])).join('')}</ul></section>` : ''; }).join('');
  main().innerHTML = `<div class="container page-wrap" id="gear-page">${A.breadcrumbs([{ name: 'ציוד ללימודים', path: '/equipment' }, { name: 'מה באמת צריך לקנות?' }])}<div class="page-heading"><h1>מה באמת צריך לקנות ללימודים?</h1><p>בוחרים תחום ומסמנים מה כבר יש. הרשימה מחולקת למה שצריך עכשיו, למה שכדאי לחכות איתו ולמה שתלוי בהעדפה שלך.</p></div><div class="gear-top"><label class="field" for="gear-field">תחום לימודים<select id="gear-field"><option value="">עוד לא בחרתי / אחר</option>${D.directions.map(x => `<option value="${x.id}" ${x.id === field ? 'selected' : ''}>${e(x.name)}</option>`).join('')}</select></label><div class="gear-progress" role="status"><strong>יש לך ${have} מתוך ${items.length}</strong><span class="small">הסימונים נשמרים במכשיר הזה בלבד.</span>${have ? '<button type="button" class="text-link plain" data-gear-reset>איפוס הסימונים</button>' : ''}</div></div>${fromQ ? '<p class="notice green">התחום נבחר לפי תוצאות השאלון. אפשר לשנות אותו.</p>' : ''}${isBase ? `<p class="notice"><strong>רשימת בסיס.</strong> ${d ? `עדיין אין רשימה ייעודית ל${e(d.name)}.` : 'לא נבחר תחום.'} אלה פריטים שמתאימים לרוב התחומים.</p>` : ''}<p class="small muted">דרישות טכניות של מוסדות מוצגות רק כשיש להן מקור. עדיין לא הוזנו דרישות כאלה, לכן לפני קנייה של מחשב או תוכנה בדקו את דרישות החוג.</p>${groups}<section class="share-box"><h2>שיתוף בוואטסאפ</h2><p>משתפים את <strong>הרשימה הכללית</strong> של ${e(fieldName)}, בלי הסימונים שלך.</p><a class="btn outline" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener noreferrer" data-share>שיתוף הרשימה הכללית ↗</a></section><p class="skip-quiz">${A.link(`${PATHS.scholarships}`, 'אילו מלגות כדאי לבדוק? ←', 'text-link')}</p></div>`;
  const root = document.getElementById('gear-page');
  root.querySelector('#gear-field').onchange = ev => { location.hash = `${PATHS.gear}?field=${ev.target.value}`; };
  root.addEventListener('change', ev => {
   const id = ev.target.dataset.own; if (!id) return;
   const all = read(KEYS.gear, {}), key = field || 'base'; all[key] = { ...(all[key] || {}), [id]: ev.target.checked }; write(KEYS.gear, all);
   const y = window.scrollY; gearPage(); window.scrollTo(0, y); main().querySelector(`[data-own="${id}"]`).focus({ preventScroll: true });
  });
  root.addEventListener('click', ev => {
   const b = ev.target.closest('[data-benefit]'); if (b) A.track('equipment_benefit_click', 'equipment', b.dataset.benefit);
   if (ev.target.closest('[data-share]')) A.track('equipment_share', 'equipment', field || 'base');
   if (ev.target.closest('[data-gear-reset]')) { const all = read(KEYS.gear, {}); delete all[field || 'base']; write(KEYS.gear, all); gearPage(); A.toast('הסימונים אופסו'); }
  });
 }
 function gearItem(x, owned) {
  const benefit = x.benefit && D.benefits[x.benefit];
  return `<li class="gear-item ${owned ? 'owned' : ''}"><div class="gear-text"><h3>${e(x.name)}</h3><p>${e(x.why)}</p>${owned && x.check ? `<p class="check-before"><strong>מה לבדוק לפני שמחליפים:</strong> ${e(x.check.replace(/^לפני שמחליפים: /, ''))}</p>` : ''}${!owned && benefit ? `<p class="benefit"><a class="text-link" href="${e(benefit.url)}" target="_blank" rel="noopener noreferrer sponsored nofollow" data-benefit="${e(x.id)}">${e(benefit.label)} ↗</a> <span class="small">${e(benefit.note)}</span></p>` : ''}</div><label class="own-toggle"><input type="checkbox" data-own="${e(x.id)}" ${owned ? 'checked' : ''}><span>כבר יש לי</span></label></li>`;
 }

 // ============ Admissions: requirements by degree + next step ============
 let admScore = null, admCompare = [];
 function admissionsPage() {
  const rows = A.admissions(), institutions = A.institutions();
  const withData = [...new Set(rows.map(r => r.degree))];
  const catalog = [...new Set([...withData, ...D.degreeCatalog])];
  const initial = query().get('degree') || '';
  main().innerHTML = `<div class="container page-wrap" id="adm-page">${A.breadcrumbs([{ name: 'כלים', path: '/tools' }, { name: 'תנאי קבלה לתואר' }])}<div class="page-heading"><h1>מה צריך כדי להתקבל לתואר שאני רוצה?</h1><p>מחפשים תואר ורואים את דרישות הקבלה שפרסמו המוסדות. אפשר להוסיף ציון פסיכומטרי ולראות מה הצעד הבא שלך.</p></div><p class="notice">הנתונים נלקחו מאתרי המוסדות ומוצגים עם קישור ותאריך בדיקה. ספי קבלה משתנים משנה לשנה ואינם הבטחה לקבלה. כל מוסד מחשב ממוצע בגרות וסכם בשיטה משלו, ולכן הכלי לא מחשב סכם.</p><form class="adm-form" id="adm-form" novalidate><label class="field" for="adm-degree">איזה תואר מעניין אותך?<input id="adm-degree" type="search" list="adm-degrees" autocomplete="off" placeholder="למשל: פסיכולוגיה" value="${e(initial)}"></label><datalist id="adm-degrees">${catalog.map(d => `<option value="${e(d)}"></option>`).join('')}</datalist><label class="field" for="adm-psy">ציון פסיכומטרי <span class="optional">(לא חובה)</span><input id="adm-psy" type="number" inputmode="numeric" min="200" max="800" step="1" dir="ltr" placeholder="200–800" aria-describedby="adm-psy-help adm-psy-err" value="${admScore ?? ''}"></label><p class="small" id="adm-psy-help">עוד לא נבחנת? השאירו ריק. אפשר להזין ציון משוער כדי לראות מה ישתנה.</p><p class="error" id="adm-psy-err"></p></form><div class="chips" aria-label="תארים מבוקשים">${[...withData].sort((a, b) => rows.filter(r => r.degree === b).length - rows.filter(r => r.degree === a).length).slice(0, 12).map(d => `<button type="button" class="chip" data-degree="${e(d)}">${e(d)}</button>`).join('')}<span class="small muted">ועוד ${withData.length - 12} תארים בחיפוש</span></div><div id="adm-compare-bar"></div><div id="adm-results" aria-live="polite"></div><div id="adm-compare-slot"></div></div>`;
  const root = document.getElementById('adm-page'), input = root.querySelector('#adm-degree'), psy = root.querySelector('#adm-psy');
  root.querySelector('#adm-form').onsubmit = ev => ev.preventDefault();
  const update = () => {
   const p = T.parsePsychometric(psy.value.trim());
   root.querySelector('#adm-psy-err').textContent = p.error; if (p.error) psy.setAttribute('aria-invalid', 'true'); else psy.removeAttribute('aria-invalid');
   admScore = p.score;
   const degree = input.value.trim();
   try { history.replaceState(null, '', `#/tools/admissions${degree ? `?degree=${encodeURIComponent(degree)}` : ''}`); } catch { /* file:// */ }
   root.querySelectorAll('[data-degree]').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.degree === degree)));
   renderAdmissions(degree, rows, institutions);
   renderCompareBar(rows, institutions);
   if (document.querySelector('.adm-compare')) renderAdmCompare(rows, institutions, false);
  };
  let lastTracked = '';
  input.addEventListener('input', () => { update(); if (catalog.includes(input.value.trim()) && lastTracked !== input.value.trim()) { lastTracked = input.value.trim(); A.track('admissions_search', 'admissions', lastTracked); } });
  psy.addEventListener('input', update);
  root.querySelectorAll('[data-degree]').forEach(c => c.onclick = () => { input.value = c.dataset.degree; update(); A.track('admissions_search', 'admissions', c.dataset.degree); });
  admCompare = admCompare.filter(id => rows.some(r => r.id === id));
  root.querySelector('#adm-results').addEventListener('change', ev => {
   const id = ev.target.dataset.admCompare; if (!id) return;
   if (ev.target.checked && admCompare.length >= 3) { ev.target.checked = false; A.toast('אפשר להשוות עד שלוש תוכניות. הסירו אחת כדי להוסיף.'); return; }
   admCompare = ev.target.checked ? [...admCompare, id] : admCompare.filter(x => x !== id);
   renderCompareBar(rows, institutions);
   if (document.querySelector('.adm-compare')) renderAdmCompare(rows, institutions, false);
  });
  root.querySelector('#adm-compare-bar').addEventListener('click', ev => {
   const rm = ev.target.closest('[data-adm-remove]');
   if (rm) { admCompare = admCompare.filter(x => x !== rm.dataset.admRemove); const box = root.querySelector(`[data-adm-compare="${rm.dataset.admRemove}"]`); if (box) box.checked = false; renderCompareBar(rows, institutions); if (document.querySelector('.adm-compare')) renderAdmCompare(rows, institutions, false); return; }
   if (ev.target.closest('[data-adm-clear]')) { admCompare = []; root.querySelectorAll('[data-adm-compare]').forEach(b => { b.checked = false; }); renderCompareBar(rows, institutions); document.getElementById('adm-compare-slot').innerHTML = ''; return; }
   if (ev.target.closest('[data-adm-show-compare]')) { renderAdmCompare(rows, institutions, true); A.track('admissions_compare', 'admissions', admCompare.join(',')); }
  });
  root.querySelector('#adm-results').addEventListener('click', ev => {
   const a = ev.target.closest('[data-prep]'); if (a) A.track('admissions_cta_click', 'admissions', a.dataset.prep);
   const b = ev.target.closest('[data-save]'); if (!b) return;
   const ids = savedIds(), id = b.dataset.save, on = !ids.includes(id);
   write(KEYS.saved, on ? [...ids, id] : ids.filter(x => x !== id));
   b.setAttribute('aria-pressed', String(on)); b.textContent = on ? '★ נשמר' : '☆ שמירה';
   A.toast(on ? 'נשמר באזור שלי' : 'הוסר מהאזור שלי'); if (on) A.track('program_save', 'admissions', id);
  });
  update();
 }
 const CHECK_TEXT = {
  below: c => `הציון שלך נמוך ב־${c.gap} נקודות מציון המינימום שפורסם (${c.min}).`,
  between: c => `${c.min ? `עומד בציון המינימום (${c.min}). ` : ''}עוד ${c.gap} נקודות לסף שפורסם לקבלה ישירה על סמך פסיכומטרי (${c.direct}).`,
  direct: c => `עומד בסף שפורסם לקבלה ישירה על סמך פסיכומטרי (${c.direct}). כדאי לוודא את שאר התנאים.`,
  meetsMin: c => `עומד בציון המינימום שפורסם (${c.min}). הקבלה עצמה לפי סכם.`,
  noNumber: () => 'המוסד לא פרסם ציון פסיכומטרי נפרד. הקבלה לפי סכם. בדקו במחשבון של המוסד.'
 };
 function prepLink(key, text) { const p = D.prep[key]; return `${A.link(p.path, text || `${p.label} ←`, 'btn primary small', `data-prep="${key}"`)}${p.url ? `<a class="text-link small" href="${e(p.url)}" target="_blank" rel="noopener noreferrer" data-prep="${key}-main">${e(p.urlLabel || 'מידע באתר למשתחרר')} ↗</a>` : ''}`; }
 const cmpName = (r, institutions) => `${(institutions.find(i => i.id === r.institutionId) || {}).name || ''} · ${r.program}`;
 function renderCompareBar(rows, institutions) {
  const bar = document.getElementById('adm-compare-bar'); if (!bar) return;
  const sel = admCompare.map(id => rows.find(r => r.id === id)).filter(Boolean);
  if (!sel.length) { bar.innerHTML = ''; return; }
  bar.innerHTML = `<div class="compare-bar adm-cmp-bar" role="region" aria-label="תוכניות להשוואה"><span class="cmp-count">נבחרו ${sel.length} מתוך 3</span><ul class="cmp-chips">${sel.map(r => `<li><span>${e(cmpName(r, institutions))}</span><button type="button" data-adm-remove="${e(r.id)}" aria-label="הסרת ${e(cmpName(r, institutions))} מההשוואה">✕</button></li>`).join('')}</ul><div class="cmp-actions"><button type="button" class="btn small dark" data-adm-show-compare ${sel.length < 2 ? 'disabled' : ''}>${sel.length < 2 ? 'בחרו עוד תוכנית' : 'השוואה ←'}</button><button type="button" class="text-link plain" data-adm-clear>ניקוי</button></div></div>`;
 }
 function renderAdmCompare(rows, institutions, focus) {
  const slot = document.getElementById('adm-compare-slot');
  const sel = admCompare.map(id => rows.find(r => r.id === id)).filter(Boolean);
  if (sel.length < 2) { slot.innerHTML = ''; return; }
  const check = r => { const c = T.psychometricCheck(r, admScore); return c ? CHECK_TEXT[c.level](c) : ''; };
  const crit = [['שנה', r => r.year], ['ציון סכם / משוקלל', r => r.weighted], ['פסיכומטרי', r => r.psychometric], ['הציון שלך', check], ['קבלה בדרך אחרת', r => r.alternatives], ['בגרות', r => r.bagrut], ['מתמטיקה', r => r.math], ['אנגלית', r => r.english], ['תנאים נוספים', r => r.additional]].filter(([, get]) => sel.some(r => get(r)));
  slot.innerHTML = `<section class="compare adm-compare" style="--cols:${sel.length}" aria-labelledby="adm-cmp-title"><h2 id="adm-cmp-title" tabindex="-1">השוואה בין ${sel.length} תוכניות</h2><div class="compare-head" aria-hidden="true"><span></span>${sel.map(r => `<strong>${e(cmpName(r, institutions))}</strong>`).join('')}</div>${crit.map(([label, get]) => `<div class="compare-row"><h3>${e(label)}</h3>${sel.map(r => `<div class="compare-cell"><strong class="cell-name">${e(cmpName(r, institutions))}</strong><p>${e(get(r) || 'לא צוין')}</p></div>`).join('')}</div>`).join('')}<div class="compare-row"><h3>מקור</h3>${sel.map(r => `<div class="compare-cell"><strong class="cell-name">${e(cmpName(r, institutions))}</strong><p><a class="text-link" href="${e(r.url)}" target="_blank" rel="noopener noreferrer">לאתר המוסד ↗</a> · נבדק ב־${fmtDate(r.reviewed)}</p></div>`).join('')}</div><p class="small muted">כל מוסד מחשב סכם בשיטה שלו, ולכן אי אפשר להשוות את מספרי הסכם בין מוסדות. משווים את הדרישות, ובודקים במחשבון של כל מוסד.</p></section>`;
  if (focus) { const h = document.getElementById('adm-cmp-title'); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); h.focus({ preventScroll: true }); }
 }
 function renderAdmissions(degree, rows, institutions) {
  const out = document.getElementById('adm-results');
  if (!degree) { out.innerHTML = '<p class="small muted">בחרו תואר מהרשימה או הקלידו שם של תואר.</p>'; return; }
  const found = T.matchDegree(rows, degree);
  const missing = institutions.filter(i => i.status !== 'published');
  const missingNote = missing.length ? `<p class="small muted adm-missing">עוד לא הזנו נתונים מ${missing.map(i => `<a class="text-link" href="${e(i.url)}" target="_blank" rel="noopener noreferrer">${e(i.name)} ↗</a>`).join(', ')}. אפשר לבדוק באתר שלהם.</p>` : '';
  if (!found.length) { out.innerHTML = `<div class="empty"><h3>עוד לא הזנו תנאי קבלה ל״${e(degree)}״</h3><p>הנתונים מתעדכנים בהדרגה. בינתיים אפשר לבדוק באתרי המוסדות, או לשאול אותנו.</p><div class="stack-actions center">${A.link('/tools/study-direction?view=all', 'לכיווני הלימוד שלנו ←', 'btn outline')}</div>${missingNote.replace('עוד לא הזנו נתונים מ', 'אתרי המוסדות: ')}</div>`; return; }
  const inst = id => institutions.find(i => i.id === id) || {};
  const act = T.admissionActions(found, admScore);
  const steps = [];
  if (admScore == null && act.usesPsychometric) steps.push(`<li><strong>פסיכומטרי.</strong> ברוב התוכניות כאן הציון נכנס לחישוב הקבלה. הזינו ציון, גם משוער, כדי לראות כמה חסר.<div class="step-actions">${prepLink('psychometric')}</div></li>`);
  if (act.belowCount) steps.push(`<li><strong>שיפור פסיכומטרי של ${act.gapToAllMinimums} נקודות</strong> יביא אותך לציון המינימום שפורסם ${act.belowCount === 1 ? 'בתוכנית שבה חסר לך' : `בכל ${act.belowCount} התוכניות שבהן חסר לך`}.<div class="step-actions">${prepLink('psychometric')}</div></li>`);
  else if (act.closestDirectGap) steps.push(`<li><strong>עוד ${act.closestDirectGap} נקודות בפסיכומטרי</strong> יכניסו אותך לסף שפורסם לקבלה ישירה לפחות במוסד אחד.<div class="step-actions">${prepLink('psychometric')}</div></li>`);
  if (act.math5) steps.push(`<li><strong>מתמטיקה.</strong> ${act.math5 === 1 ? 'בתוכנית אחת' : `ב־${act.math5} מתוך ${found.length} התוכניות`} נדרשות או מומלצות 5 יח״ל. אם יש לך פחות, שיפור בגרות יכול לפתוח לך אותן.<div class="step-actions">${prepLink('bagrut')}</div></li>`);
  if (act.englishAdvanced) steps.push(`<li><strong>אנגלית.</strong> ${act.englishAdvanced === 1 ? 'בתוכנית אחת' : `ב־${act.englishAdvanced} תוכניות`} נדרשת רמת אנגלית גבוהה (מתקדמים או 100 ומעלה). מבחן אמירנט יכול לחסוך קורסי אנגלית בתואר.<div class="step-actions">${prepLink('english')}</div></li>`);
  if (act.bagrutRoutes) steps.push(`<li><strong>יש גם מסלול בלי פסיכומטרי.</strong> ${act.bagrutRoutes === 1 ? 'בתוכנית אחת' : `ב־${act.bagrutRoutes} תוכניות`} אפשר להתקבל לפי בגרות או מכינה. שיפור ממוצע הבגרות יכול להספיק.<div class="step-actions">${prepLink('bagrut')}</div></li>`);
  out.innerHTML = `<p class="adm-count" role="status">${found.length === 1 ? 'תוכנית אחת' : `${found.length} תוכניות`} ב${(n => n === 1 ? 'מוסד אחד' : `־${n} מוסדות`)(new Set(found.map(r => r.institutionId)).size)}</p>${steps.length ? `<section class="guide-panel next-steps" aria-labelledby="next-title"><h2 id="next-title">מה הצעד הבא שלך?</h2><ol>${steps.join('')}</ol></section>` : ''}<div class="adm-grid">${found.map(r => { const i = inst(r.institutionId), c = T.psychometricCheck(r, admScore); return `<article class="adm-card"><header><button type="button" class="save-btn" data-save="${e(r.id)}" aria-pressed="${savedIds().includes(r.id)}" aria-label="שמירת ${e(r.program)} ב${e(i.name)} באזור שלי">${savedIds().includes(r.id) ? '★ נשמר' : '☆ שמירה'}</button><h3>${e(i.name)}</h3><p class="program">${e(r.program)}</p><span class="tag">${e(r.year)}</span><label class="pick compare-pick"><input type="checkbox" data-adm-compare="${e(r.id)}" ${admCompare.includes(r.id) ? 'checked' : ''}> להשוואה</label></header>${c ? `<p class="psy-check psy-${c.level}"><span aria-hidden="true">${c.level === 'below' ? '✕' : c.level === 'noNumber' ? '?' : '✓'}</span> ${e(CHECK_TEXT[c.level](c))}</p>` : ''}<dl class="meta-list">${[['ציון סכם / משוקלל', r.weighted], ['פסיכומטרי', r.psychometric], ['קבלה בדרך אחרת', r.alternatives], ['בגרות', r.bagrut], ['מתמטיקה', r.math], ['אנגלית', r.english], ['תנאים נוספים', r.additional]].filter(x => x[1]).map(([k, v]) => `<dt>${k}</dt><dd>${e(v)}</dd>`).join('')}</dl><div class="sources"><a class="text-link" href="${e(r.url)}" target="_blank" rel="noopener noreferrer">לתנאי הקבלה באתר המוסד ↗</a>${i.calculatorUrl ? `<a class="text-link" href="${e(i.calculatorUrl)}" target="_blank" rel="noopener noreferrer">למחשבון הסכם של ${e(i.name)} ↗</a>` : ''}</div><p class="small muted">נבדק ב־${fmtDate(r.reviewed)}</p></article>`; }).join('')}</div>${missingNote}`;
 }

 // ============ routing ============
 const handlers = { [PATHS.quiz]: quizPage, [PATHS.scholarships]: scholarshipsPage, [PATHS.gear]: gearPage, [PATHS.admissions]: admissionsPage };
 window.StudyTools = {
  paths: PATHS,
  handles: path => !!handlers[path],
  render(path, helpers) {
   A = helpers;
   A.setMeta(...META[path]);
   if (!landingTracked) { landingTracked = true; A.track('tool_landing', path.split('/').pop(), T.trafficSource(document.referrer, location.search + location.hash)); }
   handlers[path]();
  }
 };
})();
