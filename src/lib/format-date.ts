import { Experience } from "./data-types";

export const getTotalExpMonths = (exp: Experience[]) => {
  const now = new Date();
  const currentMonth = now.getFullYear() * 12 + now.getMonth();

  const periods = exp.map((item) => {
    const [startYear, startMonth] = item.start_date.split('-').map(Number);

    const [endYear, endMonth] = item.end_date
      ? item.end_date.split('-').map(Number)
      : [now.getFullYear(), now.getMonth() + 1];

    return {
      start: startYear * 12 + startMonth - 1,
      end: Math.min(endYear * 12 + endMonth - 1, currentMonth)
    }
  }).sort((a, b) => a.start - b.start)

  if (!periods.length) return 0;

  const merged = [periods[0]];

  for (const period of periods.slice(1)) {
    const last = merged[merged.length - 1];

    if (period.start <= last.end + 1) {
      last.end = Math.max(last.end, period.end);
    } else {
      merged.push({ ...period });
    }
  }

  return merged.reduce((total, period) => total + period.end - period.start + 1, 0);
}

export function formatExpDuration(totalMonths: number) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'Year' : 'Years'}`);
  }

  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'Month' : 'Months'}`);
  }

  return parts.join(' ') || 'Less than a month';
}

export function formatMinimumYears(totalMonths: number) {
  const years = Math.floor(totalMonths / 12);

  if (years === totalMonths / 12 ) return years;
  
  return `${years}+`
}

export function formatDate(date: string) {
  const [year, month] = date.split('-').map(Number);

  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1))
}