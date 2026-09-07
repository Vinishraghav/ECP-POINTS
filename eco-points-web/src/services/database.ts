import { doc, getDoc, setDoc, updateDoc, arrayUnion, Timestamp } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

// User Collection
export const updateUserStreak = async (userId: string) => {
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) {
    await setDoc(userRef, {
      streakCount: 1,
      lastLoginDate: Timestamp.now(),
      lessonsCompleted: [],
      badges: []
    });
    return 1;
  }

  const userData = userSnap.data();
  const lastLogin = userData.lastLoginDate?.toDate();
  const today = new Date();
  
  // Reset time for accurate date comparison
  const lastLoginDate = lastLogin ? new Date(lastLogin.setHours(0, 0, 0, 0)) : null;
  const todayDate = new Date(today.setHours(0, 0, 0, 0));
  
  let newStreak = userData.streakCount || 1;
  
  if (lastLoginDate) {
    const diffTime = todayDate.getTime() - lastLoginDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      // Consecutive day
      newStreak++;
    } else if (diffDays > 1) {
      // Missed a day, reset streak
      newStreak = 1;
    }
    // Same day, keep the same streak
  }
  
  await updateDoc(userRef, {
    lastLoginDate: Timestamp.now(),
    streakCount: newStreak
  });
  
  return newStreak;
};

// Lessons Collection
export const completeLesson = async (userId: string, lessonId: string, lessonTitle: string) => {
  const userRef = doc(db, 'users', userId);
  const lessonRef = doc(db, 'lessons', lessonId);
  
  // Add to user's completed lessons
  await updateDoc(userRef, {
    lessonsCompleted: arrayUnion(lessonId)
  });
  
  // Get lesson data for badge assignment
  const lessonSnap = await getDoc(lessonRef);
  if (lessonSnap.exists() && lessonSnap.data().badge) {
    await updateDoc(userRef, {
      badges: arrayUnion(lessonSnap.data().badge)
    });
    return { success: true, badge: lessonSnap.data().badge };
  }
  
  return { success: true };
};

// Initialize sample lessons if they don't exist
export const initializeLessons = async () => {
  const lessons = [
    {
      id: 'waste-segregation',
      title: 'Waste Segregation',
      description: 'Learn how to properly separate waste for recycling.',
      content: '...', // Add your lesson content here
      badge: { id: 'waste-warrior', name: 'Waste Warrior', emoji: '🥇' }
    },
    {
      id: 'tree-plantation',
      title: 'Tree Plantation',
      description: 'Understand the importance of planting trees.',
      content: '...', // Add your lesson content here
      badge: { id: 'green-thumb', name: 'Green Thumb', emoji: '🌱' }
    },
    {
      id: 'co2-awareness',
      title: 'CO₂ Awareness',
      description: 'Learn about carbon footprint and how to reduce it.',
      content: '...', // Add your lesson content here
      badge: { id: 'carbon-neutral', name: 'Carbon Neutral', emoji: '🌍' }
    }
  ];
  
  const batch = writeBatch(db);
  
  for (const lesson of lessons) {
    const lessonRef = doc(db, 'lessons', lesson.id);
    batch.set(lessonRef, {
      title: lesson.title,
      description: lesson.description,
      content: lesson.content,
      badge: lesson.badge,
      createdAt: Timestamp.now()
    }, { merge: true });
  }
  
  await batch.commit();
};
