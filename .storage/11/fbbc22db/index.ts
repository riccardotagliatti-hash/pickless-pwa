export type { User, UserHistory, Nudge, Trophy, UserTrophy } from '@/lib/localStorage';

export interface NudgeCardProps {
  nudge: Nudge;
  weather: string;
  timeOfDay: string;
  onAction: (action: 'do_now' | 'snooze' | 'no_today') => void;
}

export interface TrophyProgress {
  trophy: Trophy;
  isUnlocked: boolean;
  progress?: number;
  total?: number;
}