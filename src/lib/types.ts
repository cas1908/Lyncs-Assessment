export type UrgencyTier = 'past' | 'critical' | 'soon' | 'upcoming' | 'distant';

export interface CountdownEvent {
  id: string;
  name: string;
  date: string;
  description?: string;
  accentColor: string;
  createdAt: string;
}

export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
  tier: UrgencyTier;
  isPast: boolean;
}