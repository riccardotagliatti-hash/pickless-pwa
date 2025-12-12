import { getUserHistory, getUserTrophies, getAllTrophies, unlockTrophy, type Trophy, type UserHistory } from './localStorage';
import { differenceInDays, parseISO } from 'date-fns';

export const checkAndUnlockTrophies = (userId: string): Trophy[] => {
  const history = getUserHistory(userId);
  const userTrophies = getUserTrophies(userId);
  const allTrophies = getAllTrophies();
  const unlockedTrophyIds = userTrophies.map(t => t.trophyId);
  const newlyUnlocked: Trophy[] = [];
  
  // Check each trophy condition
  allTrophies.forEach(trophy => {
    if (unlockedTrophyIds.includes(trophy.id)) return; // Already unlocked
    
    let shouldUnlock = false;
    
    switch (trophy.id) {
      case 'trophy_first_nudge':
        shouldUnlock = history.filter(h => h.action === 'do_now').length >= 1;
        break;
        
      case 'trophy_3_days':
        shouldUnlock = checkConsecutiveDays(history, 3);
        break;
        
      case 'trophy_7_days':
        shouldUnlock = checkConsecutiveDays(history, 7);
        break;
        
      case 'trophy_30_days':
        shouldUnlock = checkConsecutiveDays(history, 30);
        break;
        
      case 'trophy_energy_boost':
        shouldUnlock = checkEnergyImprovement(history);
        break;
        
      case 'trophy_100_nudges':
        shouldUnlock = history.filter(h => h.action === 'do_now').length >= 100;
        break;
        
      case 'trophy_focus_hero':
        shouldUnlock = history.filter(h => h.action === 'do_now' && h.triggerCode.includes('study')).length >= 20;
        break;
        
      case 'trophy_sleep_guardian':
        shouldUnlock = checkSleepPattern(history);
        break;
        
      case 'trophy_social_connector':
        shouldUnlock = history.filter(h => h.action === 'do_now' && h.triggerCode.includes('social')).length >= 10;
        break;
        
      case 'trophy_wellness_warrior':
        shouldUnlock = checkBalancedCategories(history);
        break;
        
      case 'trophy_morning_person':
        shouldUnlock = history.filter(h => h.action === 'do_now' && h.triggerCode.includes('morning')).length >= 20;
        break;
        
      case 'trophy_mindful_master':
        shouldUnlock = history.filter(h => h.action === 'do_now' && h.triggerCode.includes('mental')).length >= 15;
        break;
        
      case 'trophy_nutrition_ninja':
        shouldUnlock = history.filter(h => h.action === 'do_now' && h.triggerCode.includes('nutrition')).length >= 15;
        break;
        
      case 'trophy_comeback_kid':
        shouldUnlock = checkComebackPattern(history);
        break;
        
      case 'trophy_weather_warrior':
        shouldUnlock = checkWeatherVariety(history);
        break;
    }
    
    if (shouldUnlock) {
      unlockTrophy(userId, trophy.id);
      newlyUnlocked.push(trophy);
    }
  });
  
    return newlyUnlocked;
};

const checkConsecutiveDays = (history: UserHistory[], days: number): boolean => {
  if (history.length === 0) return false;
  
  const dates = [...new Set(history.filter(h => h.action === 'do_now').map(h => h.date))].sort();
  if (dates.length < days) return false;
  
  let consecutiveCount = 1;
  for (let i = 1; i < dates.length; i++) {
    const diff = differenceInDays(parseISO(dates[i]), parseISO(dates[i - 1]));
    if (diff === 1) {
      consecutiveCount++;
      if (consecutiveCount >= days) return true;
    } else {
      consecutiveCount = 1;
    }
  }
  
  return false;
};

const checkEnergyImprovement = (history: UserHistory[]): boolean => {
  const last30Days = history.filter(h => {
    const daysDiff = differenceInDays(new Date(), parseISO(h.datetime));
    return daysDiff <= 30 && h.energyBefore !== null && h.energyAfter !== null;
  });
  
  if (last30Days.length < 10) return false;
  
  const avgImprovement = last30Days.reduce((sum, h) => sum + ((h.energyAfter || 0) - (h.energyBefore || 0)), 0) / last30Days.length;
  return avgImprovement >= 2;
};

const checkSleepPattern = (history: UserHistory[]): boolean => {
  const last14Days = history.filter(h => {
    const daysDiff = differenceInDays(new Date(), parseISO(h.datetime));
    return daysDiff <= 14 && h.sleepHours !== null;
  });
  
  if (last14Days.length < 14) return false;
  
  return last14Days.every(h => h.sleepHours !== null && h.sleepHours >= 7 && h.sleepHours <= 9);
};

const checkBalancedCategories = (history: UserHistory[]): boolean => {
  const categories = ['energy', 'mental', 'nutrition', 'social', 'study'];
  return categories.every(cat => 
    history.filter(h => h.action === 'do_now' && h.triggerCode.includes(cat)).length >= 5
  );
};

const checkComebackPattern = (history: UserHistory[]): boolean => {
  if (history.length < 6) return false;
  
  const dates = history.map(h => h.date).sort();
  let hadGap = false;
  
  for (let i = 1; i < dates.length; i++) {
    const diff = differenceInDays(parseISO(dates[i]), parseISO(dates[i - 1]));
    if (diff >= 7) {
      hadGap = true;
    }
  }
  
  return hadGap && history.filter(h => h.action === 'do_now').length >= 5;
};

const checkWeatherVariety = (history: UserHistory[]): boolean => {
  const weatherTypes = [...new Set(history.map(h => h.weatherSimple))];
  return weatherTypes.length >= 4;
};