// plan id → the special days it covers (types of specialDays); a plan added in the backend has none here
const DAYS_OF_PLAN = {
  pradosham: ['Pradosham'], pournami: ['Pournami'], sashti: ['Sashti'], amavasai: ['Amavasai'],
  all: ['Pradosham', 'Pournami', 'Sashti', 'Amavasai'],
};

/** The coming days of a plan, from tomorrow on */
export const daysOfPlan = (plan, specialDays, today) => specialDays.filter(d => d.date > today && DAYS_OF_PLAN[plan.id]?.includes(d.type));

/** What the complete plan saves each month against its plans one by one, or 0 */
export function savingOf(plan, plans) {
  const parts = plans.filter(p => p.id !== 'all' && DAYS_OF_PLAN[p.id]);
  return plan.id === 'all' && parts.length === DAYS_OF_PLAN.all.length ? Math.max(0, parts.reduce((sum, p) => sum + p.price, 0) - plan.price) : 0;
}
