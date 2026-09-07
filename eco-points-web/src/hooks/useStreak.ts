import { useState, useEffect } from 'react';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { calculateStreak } from '../utils/streakUtils';

export const useStreak = (userId: string | null) => {
  const [streak, setStreak] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setIsLoading(false);
      return;
    }

    const updateUserStreak = async () => {
      try {
        const userRef = doc(db, 'users', userId);
        const userDoc = await getDoc(userRef);
        
        if (!userDoc.exists()) {
          throw new Error('User not found');
        }

        const userData = userDoc.data();
        const lastLoginDate = userData.lastLoginDate?.toDate() || null;
        const currentStreak = userData.streakCount || 0;
        
        const { shouldIncrement, newStreak } = calculateStreak(lastLoginDate);
        
        let updatedStreak = currentStreak;
        
        if (shouldIncrement) {
          updatedStreak = newStreak > 0 ? newStreak : currentStreak + 1;
          
          await updateDoc(userRef, {
            lastLoginDate: serverTimestamp(),
            streakCount: updatedStreak,
          });
        }
        
        setStreak(updatedStreak);
      } catch (err) {
        console.error('Error updating streak:', err);
        setError('Failed to update login streak');
      } finally {
        setIsLoading(false);
      }
    };

    updateUserStreak();
  }, [userId]);

  return { streak, isLoading, error };
};
