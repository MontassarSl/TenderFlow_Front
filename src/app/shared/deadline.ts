export interface DeadlineInfo {
  label: string;
  tone: 'overdue' | 'soon' | 'normal' | 'none';
}

/** Nombre de jours entre aujourd'hui et une date ISO yyyy-MM-dd (négatif si passée). */
export function daysUntil(isoDate: string): number {
  const [y, m, d] = isoDate.split('-').map(Number);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((new Date(y, m - 1, d).getTime() - today.getTime()) / 86_400_000);
}

export function deadlineInfo(isoDate: string | null): DeadlineInfo {
  if (!isoDate) return { label: '', tone: 'none' };
  const n = daysUntil(isoDate);
  if (n < 0) return { label: n === -1 ? '1 day overdue' : `${-n} days overdue`, tone: 'overdue' };
  if (n === 0) return { label: 'Due today', tone: 'soon' };
  if (n === 1) return { label: 'Due tomorrow', tone: 'soon' };
  return { label: `In ${n} days`, tone: n <= 7 ? 'soon' : 'normal' };
}
