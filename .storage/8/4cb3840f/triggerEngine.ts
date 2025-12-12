import { getAllNudges, getUserHistory, type Nudge } from './localStorage';
import { format } from 'date-fns';

export interface TriggerContext {
  timeOfDay: 'morning' | 'midday' | 'afternoon' | 'evening';
  weather: 'sunny' | 'rainy' | 'cloudy' | 'snow' | 'unknown';
  sleepHours: number | null;
  energyLevel: number | null;
  userId: string;
}

export const generateTriggerCode = (context: TriggerContext): string => {
  const { timeOfDay, weather, sleepHours, energyLevel } = context;
  
  // Build trigger code based on context
  let triggerCode = timeOfDay;
  
  if (weather && weather !== 'unknown') {
    triggerCode += `_${weather}`;
  }
  
  if (sleepHours !== null) {
    if (sleepHours < 6) {
      triggerCode += '_lowSleep';
    } else if (sleepHours >= 7 && sleepHours <= 9) {
      triggerCode += '_goodSleep';
    }
  }
  
  if (energyLevel !== null) {
    if (energyLevel <= 3) {
      triggerCode += '_lowEnergy';
    } else if (energyLevel >= 7) {
      triggerCode += '_highEnergy';
    } else {
      triggerCode += '_moderate';
    }
  }
  
  return triggerCode;
};

export const getTimeOfDay = (): 'morning' | 'midday' | 'afternoon' | 'evening' => {
  const hour = new Date().getHours();
  
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 14) return 'midday';
  if (hour >= 14 && hour < 18) return 'afternoon';
  return 'evening';
};

export const getNudgesForContext = (context: TriggerContext): Nudge[] => {
  const allNudges = getAllNudges();
  const triggerCode = generateTriggerCode(context);
  
  // Get recent history to avoid repeating nudges
  const history = getUserHistory(context.userId);
  const recentNudgeIds = history.slice(0, 10).map(h => h.nudgeId);
  
  // Find nudges matching the trigger code
  let matchingNudges = allNudges.filter(n => 
    n.triggerCode.includes(triggerCode.split('_')[0]) && // Match time of day
    !recentNudgeIds.includes(n.id) // Avoid recent nudges
  );
  
  // If no exact matches, get nudges by category based on energy level
  if (matchingNudges.length === 0) {
    const category = context.energyLevel && context.energyLevel <= 4 ? 'energy' : 'mental';
    matchingNudges = allNudges.filter(n => 
      n.category === category &&
      !recentNudgeIds.includes(n.id)
    );
  }
  
  // Sort by priority
  matchingNudges.sort((a, b) => b.priority - a.priority);
  
  return matchingNudges.slice(0, 4); // Return top 4 nudges
};

export const getMockWeather = (): { weatherRaw: string; weatherSimple: 'sunny' | 'rainy' | 'cloudy' | 'snow' | 'unknown' } => {
  const conditions = [
    { raw: 'clear sky', simple: 'sunny' as const },
    { raw: 'few clouds', simple: 'cloudy' as const },
    { raw: 'scattered clouds', simple: 'cloudy' as const },
    { raw: 'light rain', simple: 'rainy' as const },
    { raw: 'overcast clouds', simple: 'cloudy' as const },
  ];
  
  const random = conditions[Math.floor(Math.random() * conditions.length)];
  return { weatherRaw: random.raw, weatherSimple: random.simple };
};

export const getMockGeolocation = (): { latitude: number; longitude: number } => {
  // Mock coordinates (San Francisco area)
  return {
    latitude: 37.7749 + (Math.random() - 0.5) * 0.1,
    longitude: -122.4194 + (Math.random() - 0.5) * 0.1,
  };
};