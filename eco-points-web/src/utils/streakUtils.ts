export const calculateStreak = (lastLoginDate: Date | null): { shouldIncrement: boolean; newStreak: number } => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (!lastLoginDate) {
    return { shouldIncrement: true, newStreak: 1 };
  }
  
  const lastLogin = new Date(lastLoginDate);
  lastLogin.setHours(0, 0, 0, 0);
  
  const timeDiff = today.getTime() - lastLogin.getTime();
  const dayDiff = timeDiff / (1000 * 3600 * 24);
  
  if (dayDiff === 1) {
    return { shouldIncrement: true, newStreak: 0 }; // 0 means increment by 1 in the caller
  } else if (dayDiff === 0) {
    return { shouldIncrement: false, newStreak: 0 }; // No change
  } else {
    return { shouldIncrement: true, newStreak: 1 }; // Reset streak to 1
  }
};

export const formatStreak = (streak: number): string => {
  return `${streak} day${streak !== 1 ? 's' : ''} 🔥`;
};
