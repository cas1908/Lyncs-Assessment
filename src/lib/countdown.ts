import { TimeRemaining, UrgencyTier } from "./types";


export function getTimeRemaining(targetDate: string): TimeRemaining {
  const now = Date.now();
  const target = new Date(targetDate).getTime();
  const total = target - now;
  const isPast = total <= 0;

  if (isPast) {
    const elapsed = Math.abs(total);
    return {
      days: Math.floor(elapsed / (1000 * 60 * 60 * 24)),
      hours: Math.floor((elapsed / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((elapsed / (1000 * 60)) % 60),
      seconds: Math.floor((elapsed / 1000) % 60),
      total,
      tier: 'past',
      isPast: true,
    };
  }

  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);

  const tier: UrgencyTier =
    days === 0 && hours < 24 ? 'critical'
    : days < 7 ? 'soon'
    : days < 30 ? 'upcoming'
    : 'distant';

  return { days, hours, minutes, seconds, total, tier, isPast };
}

export function formatEventDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const ACCENT_COLORS = [
  '#E8C547', 
  '#5BE8A0', 
  '#E85B8A',
  '#5BB4E8',
  '#B45BE8',
  '#E8825B',
  '#5BE8D4',
];

export function getTierLabel(tier: string): string {
  switch (tier) {
    case 'critical': return 'TODAY';
    case 'soon': return 'THIS WEEK';
    case 'upcoming': return 'THIS MONTH';
    case 'distant': return 'COMING UP';
    case 'past': return 'PASSED';
    default: return '';
  }
}