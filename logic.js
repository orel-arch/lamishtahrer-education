(function (root) {
  'use strict';
  const budgetKeys = ['tuition','housing','bills','food','transport','other','equipment','moving','oneOff','work','income','scholarships'];
  function calculateBudget(values) {
    const v = {};
    for (const key of budgetKeys) {
      const raw = values[key] ?? '';
      if (typeof raw !== 'number' && typeof raw !== 'string') throw new Error('יש להזין סכום תקין');
      v[key] = raw === '' ? 0 : Number(raw);
      if (!Number.isFinite(v[key]) || v[key] < 0 || v[key] > 100000000) throw new Error('יש להזין סכום בין 0 ל־100,000,000 ₪');
    }
    const expenses = v.tuition + 12 * (v.housing + v.bills + v.food + v.transport + v.other) + v.equipment + v.moving + v.oneOff;
    const income = 12 * (v.work + v.income) + v.scholarships;
    return { expenses, monthlyExpenses: expenses / 12, income, balance: income - expenses, monthlyBalance: (income - expenses) / 12 };
  }
  function safeUrl(value) {
    try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) ? u.href : ''; } catch { return ''; }
  }
  function published(items) { return items.filter(item => item.status === 'published'); }
  function filterAdmissions(items, query, year) {
    const q = query.trim().toLocaleLowerCase('he');
    return published(items).filter(item => (!year || item.year === year) && (!q || [item.degree, item.institution, item.program].join(' ').toLocaleLowerCase('he').includes(q)));
  }
  function eventPayload(event, type, id) { return { event, tool_type: type, item_id: id || '' }; }
  const api = { calculateBudget, budgetKeys, safeUrl, published, filterAdmissions, eventPayload };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.EducationLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);
