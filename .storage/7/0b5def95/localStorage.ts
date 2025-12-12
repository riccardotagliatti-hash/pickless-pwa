// localStorage manager for Pickless PWA
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  baselineEnergy: number;
  goals: string[];
  preferredNudgeTimes: string[];
  streakDays: number;
  lastActivityDate: string | null;
}

export interface UserHistory {
  id: string;
  userId: string;
  datetime: string;
  date: string;
  sleepHours: number | null;
  energyBefore: number | null;
  energyAfter: number | null;
  triggerCode: string;
  weatherRaw: string;
  weatherSimple: string;
  latitude: number | null;
  longitude: number | null;
  nudgeId: string;
  action: 'do_now' | 'snooze' | 'no_today';
  feedbackText: 'helped' | 'neutral' | 'not_helpful' | null;
  note: string | null;
}

export interface Nudge {
  id: string;
  triggerCode: string;
  title: string;
  fullText: string;
  category: 'energy' | 'mental' | 'nutrition' | 'social' | 'study';
  priority: number;
  effectDescription: string;
  minAge: number;
  maxAge: number;
}

export interface Trophy {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  unlockCondition: string;
  shareMessage: string;
}

export interface UserTrophy {
  id: string;
  userId: string;
  trophyId: string;
  unlockedAt: string;
  isShared: boolean;
}

const STORAGE_KEYS = {
  CURRENT_USER: 'pickless_current_user',
  USERS: 'pickless_users',
  HISTORY: 'pickless_history',
  NUDGES: 'pickless_nudges',
  TROPHIES: 'pickless_trophies',
  USER_TROPHIES: 'pickless_user_trophies',
};

// Initialize localStorage with seed data
export const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.NUDGES)) {
    localStorage.setItem(STORAGE_KEYS.NUDGES, JSON.stringify(SEED_NUDGES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.TROPHIES)) {
    localStorage.setItem(STORAGE_KEYS.TROPHIES, JSON.stringify(SEED_TROPHIES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.HISTORY)) {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USER_TROPHIES)) {
    localStorage.setItem(STORAGE_KEYS.USER_TROPHIES, JSON.stringify([]));
  }
};

// User management
export const getCurrentUser = (): User | null => {
  const userId = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  if (!userId) return null;
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  return users.find(u => u.id === userId) || null;
};

export const setCurrentUser = (userId: string | null) => {
  if (userId) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, userId);
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

export const createUser = (email: string, name: string, password: string): User => {
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  const newUser: User = {
    id: crypto.randomUUID(),
    email,
    name,
    createdAt: new Date().toISOString(),
    baselineEnergy: 5,
    goals: [],
    preferredNudgeTimes: [],
    streakDays: 0,
    lastActivityDate: null,
  };
  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  return newUser;
};

export const updateUser = (userId: string, updates: Partial<User>) => {
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }
};

export const loginUser = (email: string, password: string): User | null => {
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  return users.find(u => u.email === email) || null;
};

// History management
export const addHistory = (entry: Omit<UserHistory, 'id'>) => {
  const history: UserHistory[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || '[]');
  const newEntry: UserHistory = {
    ...entry,
    id: crypto.randomUUID(),
  };
  history.push(newEntry);
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  return newEntry;
};

export const getUserHistory = (userId: string): UserHistory[] => {
  const history: UserHistory[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || '[]');
  return history.filter(h => h.userId === userId).sort((a, b) => 
    new Date(b.datetime).getTime() - new Date(a.datetime).getTime()
  );
};

export const deleteUserData = (userId: string) => {
  const history: UserHistory[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || '[]');
  const userTrophies: UserTrophy[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_TROPHIES) || '[]');
  
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history.filter(h => h.userId !== userId)));
  localStorage.setItem(STORAGE_KEYS.USER_TROPHIES, JSON.stringify(userTrophies.filter(t => t.userId !== userId)));
};

// Nudge management
export const getAllNudges = (): Nudge[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.NUDGES) || '[]');
};

export const getNudgesByTrigger = (triggerCode: string): Nudge[] => {
  const nudges = getAllNudges();
  return nudges.filter(n => n.triggerCode === triggerCode).sort((a, b) => b.priority - a.priority);
};

export const getNudgesByCategory = (category: string): Nudge[] => {
  const nudges = getAllNudges();
  return nudges.filter(n => n.category === category).sort((a, b) => b.priority - a.priority);
};

// Trophy management
export const getAllTrophies = (): Trophy[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.TROPHIES) || '[]');
};

export const getUserTrophies = (userId: string): UserTrophy[] => {
  const userTrophies: UserTrophy[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_TROPHIES) || '[]');
  return userTrophies.filter(t => t.userId === userId);
};

export const unlockTrophy = (userId: string, trophyId: string) => {
  const userTrophies: UserTrophy[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_TROPHIES) || '[]');
  const existing = userTrophies.find(t => t.userId === userId && t.trophyId === trophyId);
  if (!existing) {
    const newTrophy: UserTrophy = {
      id: crypto.randomUUID(),
      userId,
      trophyId,
      unlockedAt: new Date().toISOString(),
      isShared: false,
    };
    userTrophies.push(newTrophy);
    localStorage.setItem(STORAGE_KEYS.USER_TROPHIES, JSON.stringify(userTrophies));
    return newTrophy;
  }
  return existing;
};

// Seed data
const SEED_NUDGES: Nudge[] = [
  // ENERGY CATEGORY (15 nudges)
  { id: 'nudge_001', triggerCode: 'morning_lowSleep', title: 'Morning Stretch', fullText: 'Take a 5-minute gentle stretch instead of hitting snooze again. Your body will thank you.', category: 'energy', priority: 9, effectDescription: 'Increases alertness and reduces morning grogginess', minAge: 18, maxAge: 30 },
  { id: 'nudge_002', triggerCode: 'morning_goodSleep', title: 'Morning Walk', fullText: 'You slept well! Celebrate with a 10-minute walk outside to boost your energy even more.', category: 'energy', priority: 8, effectDescription: 'Enhances mood and energy levels', minAge: 18, maxAge: 30 },
  { id: 'nudge_003', triggerCode: '14_sunny_afterLunch', title: 'Outdoor Break', fullText: 'Take a 5-minute walk outside instead of another coffee. The sun will energize you naturally.', category: 'energy', priority: 10, effectDescription: 'Natural energy boost from sunlight and movement', minAge: 18, maxAge: 30 },
  { id: 'nudge_004', triggerCode: 'afternoon_lowEnergy', title: 'Power Nap', fullText: 'Feeling tired? Try a 15-minute power nap instead of scrolling. Set an alarm!', category: 'energy', priority: 8, effectDescription: 'Restores energy and improves focus', minAge: 18, maxAge: 30 },
  { id: 'nudge_005', triggerCode: 'evening_tired', title: 'Early Wind Down', fullText: 'Start your bedtime routine 30 minutes early tonight. Your tomorrow-self will appreciate it.', category: 'energy', priority: 7, effectDescription: 'Improves sleep quality', minAge: 18, maxAge: 30 },
  { id: 'nudge_006', triggerCode: 'morning_rainy', title: 'Indoor Movement', fullText: 'Rainy morning? Do 5 minutes of gentle yoga or stretching indoors to wake up your body.', category: 'energy', priority: 7, effectDescription: 'Activates muscles and circulation', minAge: 18, maxAge: 30 },
  { id: 'nudge_007', triggerCode: 'afternoon_sunny', title: 'Sunlight Boost', fullText: 'Step outside for 3 minutes of sunlight. It\'s a natural mood and energy booster.', category: 'energy', priority: 9, effectDescription: 'Vitamin D and circadian rhythm support', minAge: 18, maxAge: 30 },
  { id: 'nudge_008', triggerCode: 'midday_lowEnergy', title: 'Hydration Check', fullText: 'Drink a full glass of water. Dehydration often feels like tiredness.', category: 'energy', priority: 8, effectDescription: 'Improves alertness and cognitive function', minAge: 18, maxAge: 30 },
  { id: 'nudge_009', triggerCode: 'evening_highEnergy', title: 'Creative Time', fullText: 'You have energy! Spend 20 minutes on a creative hobby you enjoy.', category: 'energy', priority: 6, effectDescription: 'Channels energy positively', minAge: 18, maxAge: 30 },
  { id: 'nudge_010', triggerCode: 'morning_cloudy', title: 'Bright Light', fullText: 'Turn on bright lights and open curtains. Light helps wake up your brain even on cloudy days.', category: 'energy', priority: 7, effectDescription: 'Supports alertness', minAge: 18, maxAge: 30 },
  { id: 'nudge_011', triggerCode: 'afternoon_cold', title: 'Warm Movement', fullText: 'Do 2 minutes of jumping jacks or dancing to warm up and energize.', category: 'energy', priority: 7, effectDescription: 'Increases body temperature and energy', minAge: 18, maxAge: 30 },
  { id: 'nudge_012', triggerCode: 'midday_goodEnergy', title: 'Tackle One Task', fullText: 'You\'re feeling good! Pick one small task you\'ve been avoiding and complete it now.', category: 'energy', priority: 8, effectDescription: 'Builds momentum and satisfaction', minAge: 18, maxAge: 30 },
  { id: 'nudge_013', triggerCode: 'evening_moderate', title: 'Gentle Walk', fullText: 'Take a 10-minute evening walk to help your body transition to rest mode.', category: 'energy', priority: 6, effectDescription: 'Aids digestion and sleep preparation', minAge: 18, maxAge: 30 },
  { id: 'nudge_014', triggerCode: 'morning_snow', title: 'Cozy Movement', fullText: 'Snowy day? Do 5 minutes of indoor stretching by the window while enjoying the view.', category: 'energy', priority: 6, effectDescription: 'Gentle energy boost', minAge: 18, maxAge: 30 },
  { id: 'nudge_015', triggerCode: 'afternoon_tired', title: 'Breathing Exercise', fullText: 'Try 2 minutes of deep breathing: 4 counts in, 4 counts hold, 6 counts out. Repeat 5 times.', category: 'energy', priority: 9, effectDescription: 'Increases oxygen and reduces fatigue', minAge: 18, maxAge: 30 },

  // MENTAL CATEGORY (12 nudges)
  { id: 'nudge_016', triggerCode: 'morning_anxious', title: 'Gratitude Moment', fullText: 'Name 3 small things you\'re grateful for right now. They can be tiny things.', category: 'mental', priority: 9, effectDescription: 'Shifts focus to positive aspects', minAge: 18, maxAge: 30 },
  { id: 'nudge_017', triggerCode: 'afternoon_stressed', title: 'Mindful Pause', fullText: 'Take 3 minutes to sit quietly and notice 5 things you can see, 4 you can touch, 3 you can hear.', category: 'mental', priority: 10, effectDescription: 'Grounding technique for anxiety', minAge: 18, maxAge: 30 },
  { id: 'nudge_018', triggerCode: 'evening_worried', title: 'Brain Dump', fullText: 'Write down everything on your mind for 5 minutes. Don\'t edit, just write. Then close the notebook.', category: 'mental', priority: 8, effectDescription: 'Clears mental clutter', minAge: 18, maxAge: 30 },
  { id: 'nudge_019', triggerCode: 'midday_overwhelmed', title: 'One Thing Only', fullText: 'Pick just ONE thing to focus on for the next 25 minutes. Everything else can wait.', category: 'mental', priority: 9, effectDescription: 'Reduces decision fatigue', minAge: 18, maxAge: 30 },
  { id: 'nudge_020', triggerCode: 'morning_calm', title: 'Set Intention', fullText: 'Take 2 minutes to set one gentle intention for today. What feeling do you want to cultivate?', category: 'mental', priority: 7, effectDescription: 'Provides direction and purpose', minAge: 18, maxAge: 30 },
  { id: 'nudge_021', triggerCode: 'afternoon_distracted', title: 'Phone Away', fullText: 'Put your phone in another room for 30 minutes. Notice how you feel.', category: 'mental', priority: 8, effectDescription: 'Reduces digital overwhelm', minAge: 18, maxAge: 30 },
  { id: 'nudge_022', triggerCode: 'evening_restless', title: 'Gentle Reading', fullText: 'Read 10 pages of fiction (not news or work). Let your mind wander into a story.', category: 'mental', priority: 7, effectDescription: 'Mental relaxation', minAge: 18, maxAge: 30 },
  { id: 'nudge_023', triggerCode: 'midday_frustrated', title: 'Change of Scene', fullText: 'Step outside or move to a different room for 5 minutes. A new environment can shift your mood.', category: 'mental', priority: 8, effectDescription: 'Breaks negative thought loops', minAge: 18, maxAge: 30 },
  { id: 'nudge_024', triggerCode: 'morning_lowMood', title: 'Small Win', fullText: 'Do one tiny thing that makes you feel accomplished: make your bed, wash one dish, or water a plant.', category: 'mental', priority: 9, effectDescription: 'Builds positive momentum', minAge: 18, maxAge: 30 },
  { id: 'nudge_025', triggerCode: 'afternoon_lonely', title: 'Reach Out', fullText: 'Send a quick message to someone you care about. Just say hi or share something that made you smile.', category: 'mental', priority: 8, effectDescription: 'Strengthens social connection', minAge: 18, maxAge: 30 },
  { id: 'nudge_026', triggerCode: 'evening_anxious', title: 'Worry Time Limit', fullText: 'Set a timer for 10 minutes. Allow yourself to worry during that time, then consciously move on.', category: 'mental', priority: 7, effectDescription: 'Contains anxiety', minAge: 18, maxAge: 30 },
  { id: 'nudge_027', triggerCode: 'midday_calm', title: 'Savor Moment', fullText: 'Take 3 minutes to fully enjoy something: your coffee, the view, or a song. Be completely present.', category: 'mental', priority: 6, effectDescription: 'Practices mindfulness', minAge: 18, maxAge: 30 },

  // NUTRITION CATEGORY (10 nudges)
  { id: 'nudge_028', triggerCode: 'morning_hungry', title: 'Protein Breakfast', fullText: 'Add some protein to your breakfast: eggs, yogurt, or nuts. It\'ll keep you satisfied longer.', category: 'nutrition', priority: 8, effectDescription: 'Stabilizes blood sugar', minAge: 18, maxAge: 30 },
  { id: 'nudge_029', triggerCode: 'afternoon_snack', title: 'Healthy Snack', fullText: 'Grab an apple or handful of nuts instead of chips. Your energy will be more stable.', category: 'nutrition', priority: 7, effectDescription: 'Provides sustained energy', minAge: 18, maxAge: 30 },
  { id: 'nudge_030', triggerCode: 'midday_thirsty', title: 'Water First', fullText: 'Drink a glass of water before reaching for a snack. Sometimes thirst feels like hunger.', category: 'nutrition', priority: 9, effectDescription: 'Prevents dehydration', minAge: 18, maxAge: 30 },
  { id: 'nudge_031', triggerCode: 'evening_hungry', title: 'Light Dinner', fullText: 'Keep dinner light tonight. Your sleep will be better and you\'ll feel more energized tomorrow.', category: 'nutrition', priority: 6, effectDescription: 'Improves sleep quality', minAge: 18, maxAge: 30 },
  { id: 'nudge_032', triggerCode: 'afternoon_tired', title: 'Skip the Sugar', fullText: 'Feeling tired? Try a handful of almonds instead of candy. You\'ll avoid the energy crash.', category: 'nutrition', priority: 8, effectDescription: 'Prevents blood sugar spike and crash', minAge: 18, maxAge: 30 },
  { id: 'nudge_033', triggerCode: 'morning_rushed', title: 'Quick Breakfast', fullText: 'Even if rushed, grab a banana and some nuts. 2 minutes of eating beats skipping breakfast.', category: 'nutrition', priority: 7, effectDescription: 'Provides essential morning fuel', minAge: 18, maxAge: 30 },
  { id: 'nudge_034', triggerCode: 'midday_stressed', title: 'Mindful Eating', fullText: 'Take 10 minutes to eat lunch away from screens. Taste each bite.', category: 'nutrition', priority: 8, effectDescription: 'Improves digestion and satisfaction', minAge: 18, maxAge: 30 },
  { id: 'nudge_035', triggerCode: 'afternoon_hot', title: 'Hydrating Snack', fullText: 'Hot day? Eat some watermelon, cucumber, or other water-rich foods.', category: 'nutrition', priority: 6, effectDescription: 'Hydration and nutrients', minAge: 18, maxAge: 30 },
  { id: 'nudge_036', triggerCode: 'evening_snack', title: 'Herbal Tea', fullText: 'Try herbal tea instead of a late snack. Chamomile or peppermint can be satisfying and calming.', category: 'nutrition', priority: 6, effectDescription: 'Supports sleep without calories', minAge: 18, maxAge: 30 },
  { id: 'nudge_037', triggerCode: 'midday_lowEnergy', title: 'Colorful Plate', fullText: 'Add one colorful vegetable to your lunch. More colors = more nutrients and energy.', category: 'nutrition', priority: 7, effectDescription: 'Increases nutrient intake', minAge: 18, maxAge: 30 },

  // SOCIAL CATEGORY (8 nudges)
  { id: 'nudge_038', triggerCode: 'morning_lonely', title: 'Morning Message', fullText: 'Send a good morning text to someone you care about. Connection starts with small gestures.', category: 'social', priority: 8, effectDescription: 'Initiates social connection', minAge: 18, maxAge: 30 },
  { id: 'nudge_039', triggerCode: 'afternoon_isolated', title: 'Coffee Invitation', fullText: 'Invite someone for a quick coffee or walk this week. Put it in your calendar now.', category: 'social', priority: 7, effectDescription: 'Plans social interaction', minAge: 18, maxAge: 30 },
  { id: 'nudge_040', triggerCode: 'evening_alone', title: 'Video Call', fullText: 'Schedule a 15-minute video call with a friend or family member for this week.', category: 'social', priority: 7, effectDescription: 'Maintains relationships', minAge: 18, maxAge: 30 },
  { id: 'nudge_041', triggerCode: 'midday_happy', title: 'Share Joy', fullText: 'Share something that made you happy today with someone. Joy multiplies when shared.', category: 'social', priority: 6, effectDescription: 'Spreads positivity', minAge: 18, maxAge: 30 },
  { id: 'nudge_042', triggerCode: 'afternoon_grateful', title: 'Thank Someone', fullText: 'Send a quick thank you message to someone who helped you recently, even in a small way.', category: 'social', priority: 7, effectDescription: 'Strengthens relationships', minAge: 18, maxAge: 30 },
  { id: 'nudge_043', triggerCode: 'evening_social', title: 'Plan Gathering', fullText: 'Plan a small gathering or activity with friends for next week. Having something to look forward to matters.', category: 'social', priority: 6, effectDescription: 'Creates anticipation', minAge: 18, maxAge: 30 },
  { id: 'nudge_044', triggerCode: 'morning_connected', title: 'Compliment Someone', fullText: 'Give someone a genuine compliment today. Notice something specific and tell them.', category: 'social', priority: 6, effectDescription: 'Builds positive interactions', minAge: 18, maxAge: 30 },
  { id: 'nudge_045', triggerCode: 'midday_withdrawn', title: 'Join Activity', fullText: 'Look up one local activity or group that interests you. Just research, no commitment yet.', category: 'social', priority: 7, effectDescription: 'Opens social possibilities', minAge: 18, maxAge: 30 },

  // STUDY/PRODUCTIVITY CATEGORY (10 nudges)
  { id: 'nudge_046', triggerCode: 'morning_focused', title: 'Deep Work Block', fullText: 'You\'re focused! Block out 90 minutes for your most important task. Turn off notifications.', category: 'study', priority: 9, effectDescription: 'Maximizes productivity', minAge: 18, maxAge: 30 },
  { id: 'nudge_047', triggerCode: 'afternoon_distracted', title: 'Pomodoro Timer', fullText: 'Try one 25-minute Pomodoro. Just 25 minutes of focused work, then a 5-minute break.', category: 'study', priority: 8, effectDescription: 'Improves focus', minAge: 18, maxAge: 30 },
  { id: 'nudge_048', triggerCode: 'midday_procrastinating', title: 'Two-Minute Rule', fullText: 'Pick the smallest task on your list and do it right now. If it takes less than 2 minutes, just start.', category: 'study', priority: 9, effectDescription: 'Overcomes procrastination', minAge: 18, maxAge: 30 },
  { id: 'nudge_049', triggerCode: 'morning_planning', title: 'Top 3 Tasks', fullText: 'Write down your top 3 priorities for today. Not 10, just 3. What really matters?', category: 'study', priority: 8, effectDescription: 'Clarifies focus', minAge: 18, maxAge: 30 },
  { id: 'nudge_050', triggerCode: 'afternoon_tired', title: 'Easy Task', fullText: 'Feeling tired? Switch to an easier task that still needs doing. Progress is progress.', category: 'study', priority: 7, effectDescription: 'Maintains momentum', minAge: 18, maxAge: 30 },
  { id: 'nudge_051', triggerCode: 'evening_productive', title: 'Review Day', fullText: 'Take 5 minutes to review what you accomplished today. Acknowledge your wins, big or small.', category: 'study', priority: 6, effectDescription: 'Builds self-awareness', minAge: 18, maxAge: 30 },
  { id: 'nudge_052', triggerCode: 'midday_stuck', title: 'Change Approach', fullText: 'Stuck on something? Take a 10-minute break, then come back with a different approach.', category: 'study', priority: 8, effectDescription: 'Enables problem-solving', minAge: 18, maxAge: 30 },
  { id: 'nudge_053', triggerCode: 'morning_creative', title: 'Creative Work First', fullText: 'Your creative energy is high! Tackle creative or strategic work before checking emails.', category: 'study', priority: 9, effectDescription: 'Leverages peak creativity', minAge: 18, maxAge: 30 },
  { id: 'nudge_054', triggerCode: 'afternoon_learning', title: 'Learn Something', fullText: 'Spend 15 minutes learning something new related to your interests or goals.', category: 'study', priority: 6, effectDescription: 'Supports growth', minAge: 18, maxAge: 30 },
  { id: 'nudge_055', triggerCode: 'evening_planning', title: 'Tomorrow Prep', fullText: 'Spend 5 minutes preparing for tomorrow: lay out clothes, pack bag, write top 3 tasks.', category: 'study', priority: 7, effectDescription: 'Reduces morning stress', minAge: 18, maxAge: 30 },
];

const SEED_TROPHIES: Trophy[] = [
  { id: 'trophy_first_nudge', title: 'First Step', description: 'Completed your very first nudge', category: 'milestone', icon: '🌱', unlockCondition: 'Complete 1 nudge with DO NOW action', shareMessage: 'I just took my first step with Pickless – one small decision at a time!' },
  { id: 'trophy_3_days', title: '3 Serene Days', description: 'Maintained a 3-day streak', category: 'streak', icon: '🔥', unlockCondition: '3 consecutive days with at least 3 DO NOW actions each', shareMessage: 'I\'ve had 3 serene days in a row with Pickless!' },
  { id: 'trophy_7_days', title: '7 Serene Days', description: 'One full week of better decisions', category: 'streak', icon: '✨', unlockCondition: '7 consecutive days with at least 3 DO NOW actions each', shareMessage: 'I just earned the \'7 Serene Days\' trophy with Pickless!' },
  { id: 'trophy_30_days', title: '30 Serene Days', description: 'A full month of consistent growth', category: 'streak', icon: '🏆', unlockCondition: '30 consecutive days with at least 3 DO NOW actions each', shareMessage: 'I\'ve completed 30 serene days with Pickless!' },
  { id: 'trophy_energy_boost', title: 'Energy Master', description: 'Consistently improved your energy levels', category: 'improvement', icon: '⚡', unlockCondition: 'Average energy increase of +2 or more over 30 days', shareMessage: 'I\'ve mastered my energy with Pickless!' },
  { id: 'trophy_100_nudges', title: 'Century Club', description: 'Followed 100 nudges', category: 'milestone', icon: '💯', unlockCondition: 'Complete 100 nudges with DO NOW action', shareMessage: 'I\'ve followed 100 nudges with Pickless!' },
  { id: 'trophy_focus_hero', title: 'Focus Hero', description: 'Mastered productivity and focus', category: 'category', icon: '🎯', unlockCondition: 'Complete 20+ study/productivity nudges', shareMessage: 'I\'ve become a Focus Hero with Pickless!' },
  { id: 'trophy_sleep_guardian', title: 'Sleep Guardian', description: 'Developed healthy sleep patterns', category: 'category', icon: '🌙', unlockCondition: 'Maintain 7-9 hours sleep for 14 consecutive days', shareMessage: 'I\'m a Sleep Guardian now!' },
  { id: 'trophy_social_connector', title: 'Social Connector', description: 'Strengthened your relationships', category: 'category', icon: '💝', unlockCondition: 'Complete 10+ social nudges', shareMessage: 'I\'ve become a Social Connector with Pickless!' },
  { id: 'trophy_wellness_warrior', title: 'Wellness Warrior', description: 'Balanced all aspects of wellbeing', category: 'achievement', icon: '🌟', unlockCondition: 'Complete at least 5 nudges in each category', shareMessage: 'I\'m a Wellness Warrior!' },
  { id: 'trophy_morning_person', title: 'Morning Person', description: 'Mastered morning routines', category: 'time', icon: '🌅', unlockCondition: 'Complete 20+ morning nudges', shareMessage: 'I\'ve become a Morning Person with Pickless!' },
  { id: 'trophy_mindful_master', title: 'Mindful Master', description: 'Cultivated mental clarity and calm', category: 'category', icon: '🧘', unlockCondition: 'Complete 15+ mental/mindfulness nudges', shareMessage: 'I\'m a Mindful Master now!' },
  { id: 'trophy_nutrition_ninja', title: 'Nutrition Ninja', description: 'Built healthier eating habits', category: 'category', icon: '🥗', unlockCondition: 'Complete 15+ nutrition nudges', shareMessage: 'I\'m a Nutrition Ninja!' },
  { id: 'trophy_comeback_kid', title: 'Comeback Kid', description: 'Bounced back after a break', category: 'resilience', icon: '💪', unlockCondition: 'Return and complete 5 nudges after a 7+ day gap', shareMessage: 'I\'m a Comeback Kid!' },
  { id: 'trophy_weather_warrior', title: 'Weather Warrior', description: 'Adapted to all weather conditions', category: 'adaptability', icon: '🌦️', unlockCondition: 'Complete nudges in 4 different weather conditions', shareMessage: 'I\'m a Weather Warrior!' },
];