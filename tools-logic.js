/* Pure logic for the three study tools. No DOM; covered by tests.cjs. */
(function (root) {
 'use strict';
 const has = (list, id) => Array.isArray(list) && list.includes(id);
 const intersect = (a, b) => (a || []).filter(x => has(b, x));

 // ---------- Tool 1: directions ----------
 function emptyAnswers() { return { interests: [], tasks: [], tasksSkipped: false, keepTasks: [], tryNew: false, workday: [], track: '', refine: '' }; }
 function normalizeAnswers(a) {
  const base = emptyAnswers();
  if (!a || typeof a !== 'object') return base;
  for (const key of ['interests', 'tasks', 'keepTasks', 'workday']) base[key] = Array.isArray(a[key]) ? a[key].filter(x => typeof x === 'string') : [];
  base.tasksSkipped = !!a.tasksSkipped; base.tryNew = !!a.tryNew;
  base.track = ['degree', 'course', 'both'].includes(a.track) ? a.track : '';
  base.refine = typeof a.refine === 'string' ? a.refine : '';
  base.keepTasks = base.keepTasks.filter(t => base.tasks.includes(t));
  return base;
 }
 function offersTrack(direction, track) {
  if (track === 'degree') return !!direction.tracks.degree;
  if (track === 'course') return !!direction.tracks.course;
  return true;
 }
 // Experience counts only when the user chose to keep doing it.
 function scoreDirection(direction, answers, weights) {
  const interestHits = intersect(answers.interests, direction.interests);
  const workdayHits = intersect(answers.workday, direction.workday);
  const experienceHits = answers.tryNew ? [] : intersect(answers.keepTasks, direction.tasks);
  const refined = answers.refine === direction.id;
  const score = interestHits.length * weights.interest + workdayHits.length * weights.workday + experienceHits.length * weights.experience + (refined ? weights.refine : 0);
  return { direction, score, interestHits, workdayHits, experienceHits, refined, preferenceScore: interestHits.length + workdayHits.length };
 }
 function rankDirections(directions, rawAnswers, weights) {
  const answers = normalizeAnswers(rawAnswers);
  return directions.map((d, order) => ({ ...scoreDirection(d, answers, weights), order }))
   .filter(r => offersTrack(r.direction, answers.track) && r.preferenceScore > 0)
   .sort((a, b) => b.score - a.score || b.interestHits.length - a.interestHits.length || a.order - b.order);
 }
 // Ambiguous when the cut-off at 3 splits a tie, or when the top three are exactly equal.
 function refineCandidates(ranked, answers) {
  if (answers.refine || ranked.length < 2) return [];
  const third = ranked[Math.min(2, ranked.length - 1)].score;
  const splitTie = ranked.length > 3 && ranked[3].score === third;
  const allEqual = ranked.slice(0, 3).every(r => r.score === ranked[0].score);
  if (!splitTie && !allEqual) return [];
  const tied = ranked.filter(r => r.score === (allEqual ? ranked[0].score : third));
  return tied.slice(0, 4).map(r => r.direction);
 }
 function nextStep(step, answers) {
  if (step === 2 && (!answers.tasks.length || answers.tasksSkipped)) return 4;
  return step + 1;
 }
 function prevStep(step, answers) {
  if (step === 4 && (!answers.tasks.length || answers.tasksSkipped)) return 2;
  return Math.max(1, step - 1);
 }
 function stepComplete(step, answers) {
  if (step === 1) return answers.interests.length > 0;
  if (step === 2) return true;
  if (step === 3) return answers.tryNew || answers.keepTasks.length > 0;
  if (step === 4) return answers.workday.length > 0;
  if (step === 5) return !!answers.track;
  return false;
 }
 // First step the user still has to answer, so a deep link never shows an unanswerable screen.
 function firstIncomplete(answers) {
  for (let s = 1; s <= 5; s = nextStep(s, answers)) if (!stepComplete(s, answers)) return s;
  return 0;
 }

 // ---------- Tool 2: scholarships ----------
 function scholarshipStatus(s, today) {
  if (s.deadline && s.deadline < today) return 'closed';
  if (s.opens && s.opens > today) return 'upcoming';
  if (s.deadline) return 'open';
  return 'unpublished';
 }
 const FILTER_KEYS = ['stage', 'region', 'institution', 'volunteer'];
 function matchesScholarship(s, f) {
  if (f.stage && !has(s.stages, f.stage)) return false;
  if (f.institution && !has(s.institutions, f.institution)) return false;
  if (f.region === 'notPriority' && s.region === 'priority') return false;
  if (f.volunteer === 'no' && s.volunteering === 'yes') return false;
  return true;
 }
 function filterScholarships(list, filters, today) {
  const f = filters || {};
  const matched = list.filter(s => matchesScholarship(s, f));
  const rank = { open: 0, unpublished: 1, upcoming: 2 };
  const active = matched.filter(s => scholarshipStatus(s, today) !== 'closed')
   .sort((a, b) => rank[scholarshipStatus(a, today)] - rank[scholarshipStatus(b, today)] || (a.deadline || '9999').localeCompare(b.deadline || '9999')
    || intersect(f.attributes, b.audiences).length - intersect(f.attributes, a.audiences).length);
  const closed = matched.filter(s => scholarshipStatus(s, today) === 'closed');
  return { active, closed };
 }
 // Which single filter, when removed, brings back the most active results.
 function suggestFilterRemoval(list, filters, today) {
  let best = null;
  for (const key of FILTER_KEYS) {
   if (!filters[key]) continue;
   const count = filterScholarships(list, { ...filters, [key]: '' }, today).active.length;
   if (count && (!best || count > best.count)) best = { key, count };
  }
  return best;
 }

 // ---------- Tool 3: equipment ----------
 function equipmentFor(data, directionId) {
  const direction = data.directions.find(d => d.id === directionId);
  const listId = direction && direction.equipment;
  const list = listId && data.equipmentLists[listId];
  const items = data.equipmentBase.map(x => ({ ...x }));
  if (list) for (const extra of list.items) {
   const i = items.findIndex(x => x.id === extra.id);
   if (i >= 0) items[i] = { ...items[i], ...extra }; else items.push({ ...extra });
  }
  return { isBase: !list, items };
 }
 function shareText(fieldName, groups, items, url) {
  const lines = [`רשימת ציוד כללית לתחילת לימודי ${fieldName} (למשתחרר)`];
  for (const g of groups) {
   const inGroup = items.filter(x => x.group === g.id);
   if (inGroup.length) lines.push('', `${g.label}:`, ...inGroup.map(x => `• ${x.name}`));
  }
  lines.push('', `הרשימה המלאה עם הסברים: ${url}`);
  return lines.join('\n');
 }

 // ---------- Admissions: degree search, psychometric check against published thresholds ----------
 const norm = v => String(v || '').replace(/[֑-ׇ״"'׳־\-\s]+/g, '').toLowerCase();
 function matchDegree(records, query) {
  const q = norm(query); if (!q) return [];
  return records.filter(r => norm(r.degree).includes(q) || norm(r.program).includes(q) || (q.length >= 3 && q.includes(norm(r.degree))));
 }
 function parsePsychometric(value) {
  if (value === '' || value == null) return { score: null, error: '' };
  const n = Number(value);
  if (!Number.isInteger(n) || n < 200 || n > 800) return { score: null, error: 'ציון פסיכומטרי הוא מספר שלם בין 200 ל־800.' };
  return { score: n, error: '' };
 }
 // Only numbers the institution published are compared. Combined scores (סכם) are never estimated.
 function psychometricCheck(record, score) {
  if (score == null) return null;
  const min = Number(record.psychoMin) || 0, direct = Number(record.psychoDirect) || 0;
  if (min && score < min) return { level: 'below', gap: min - score, min, direct };
  if (direct && score >= direct) return { level: 'direct', min, direct };
  if (direct) return { level: 'between', gap: direct - score, min, direct };
  if (min) return { level: 'meetsMin', min, direct };
  return { level: 'noNumber', min, direct };
 }
 function admissionActions(records, score) {
  const checks = records.map(r => psychometricCheck(r, score)).filter(Boolean);
  const below = checks.filter(c => c.level === 'below'), between = checks.filter(c => c.level === 'between');
  return {
   usesPsychometric: records.some(r => r.psychoMin || r.psychoDirect || /סכם|משוקלל|פסיכומטרי/.test(r.weighted + r.psychometric)),
   belowCount: below.length, gapToAllMinimums: below.length ? Math.max(...below.map(c => c.gap)) : 0,
   directCount: checks.filter(c => c.level === 'direct').length,
   closestDirectGap: between.length ? Math.min(...between.map(c => c.gap)) : 0,
   math5: records.filter(r => /5 יח/.test(r.math)).length,
   englishAdvanced: records.filter(r => /מתקדמים|\b1[0-2]\d\b/.test(r.english)).length,
   bagrutRoutes: records.filter(r => /בגרות|מכינה/.test(r.alternatives)).length
  };
 }

 // ---------- Money: how much of the degree is covered ----------
 // Year by year: Mimadim (if eligible, for its funded years) and other yearly aid reduce tuition;
 // the deposit then pays what is left until it runs out. Amounts are rounded to agorot.
 const round2 = n => Math.round(n * 100) / 100;
 function parseAmount(value, max) {
  if (value === '' || value == null) return { value: 0, error: '' };
  const n = Number(String(value).replace(/[,\s₪]/g, ''));
  if (!Number.isFinite(n) || n < 0 || n > max) return { value: 0, error: `סכום בין 0 ל־${max.toLocaleString('he-IL')} ₪` };
  return { value: n, error: '' };
 }
 function coverageCalc(input, rules) {
  const years = Math.max(1, Math.min(7, Math.round(Number(input.years) || 0)));
  const tuition = Math.max(0, Number(input.tuition) || 0), other = Math.max(0, Number(input.otherPerYear) || 0);
  const fundedYears = input.mimadim ? (input.longDegree ? rules.yearsLong : rules.yearsRegular) : 0;
  let deposit = Math.max(0, Number(input.deposit) || 0);
  const rows = [];
  for (let y = 1; y <= years; y++) {
   const mimadim = y <= fundedYears ? round2(Math.min(tuition * rules.pct, rules.cap)) : 0;
   const otherAid = round2(Math.min(other, tuition - mimadim));
   const remaining = round2(tuition - mimadim - otherAid);
   const fromDeposit = round2(Math.min(deposit, remaining));
   deposit = round2(deposit - fromDeposit);
   rows.push({ year: y, tuition, mimadim, otherAid, fromDeposit, fromPocket: round2(remaining - fromDeposit) });
  }
  const sum = k => round2(rows.reduce((s, r) => s + r[k], 0));
  return { years, rows, total: sum('tuition'), mimadim: sum('mimadim'), otherAid: sum('otherAid'), fromDeposit: sum('fromDeposit'), fromPocket: sum('fromPocket'), depositLeft: deposit };
 }

 function isMobilePhone(value) { return /^05\d{8}$/.test(String(value || '').replace(/[\s-]/g, '')); }
 function trafficSource(referrer, search) {
  if (/utm_source=whatsapp|[?&]src=wa/i.test(search || '') || /whatsapp|wa\.me/i.test(referrer || '')) return 'whatsapp';
  if (/google\.|bing\.|duckduckgo\.|yahoo\./i.test(referrer || '')) return 'search';
  if (!referrer) return 'direct';
  return 'referral';
 }

 const api = { emptyAnswers, normalizeAnswers, rankDirections, refineCandidates, nextStep, prevStep, stepComplete, firstIncomplete, scholarshipStatus, filterScholarships, suggestFilterRemoval, equipmentFor, shareText, matchDegree, parsePsychometric, psychometricCheck, admissionActions, parseAmount, coverageCalc, isMobilePhone, trafficSource, FILTER_KEYS };
 if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.StudyToolsLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);
