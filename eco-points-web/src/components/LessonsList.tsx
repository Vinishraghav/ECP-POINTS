import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { collection, getDocs, query, doc, getDoc, DocumentData } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { completeLesson } from '../services/database';
import { checkAndGenerateCertificate } from '../services/certificateService';

interface Lesson {
  id: string;
  title: string;
  description: string;
  badge: {
    id: string;
    name: string;
    emoji: string;
  };
  completed?: boolean;
  [key: string]: any; // Allow additional properties
}

export default function LessonsList({ userId }: { userId: string }) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    fetchLessons();
  }, [userId]);

  const fetchLessons = async () => {
    try {
      // Fetch user data
      const userRef = doc(db, 'users', userId);
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        setUserName(userSnap.data().displayName || 'User');
      }

      // Fetch all lessons
      const lessonsQuery = query(collection(db, 'lessons'));
      const querySnapshot = await getDocs(lessonsQuery);
      
      const lessonsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        completed: userSnap.data()?.lessonsCompleted?.includes(doc.id) || false
      })) as Lesson[];
      
      setLessons(lessonsData);
    } catch (err) {
      console.error('Error fetching lessons:', err);
      setError('Failed to load lessons. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteLesson = async (lessonId: string) => {
    try {
      // Find the lesson to get its title
      const lesson = lessons.find(l => l.id === lessonId);
      if (!lesson) return;
      
      // Mark lesson as completed
      await completeLesson(userId, lessonId, lesson.title);
      
      // Check if all lessons are completed to generate certificate
      await checkAndGenerateCertificate(userId, userName);
      
      // Refresh the lessons list
      await fetchLessons();
    } catch (error) {
      console.error('Error completing lesson:', error);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading lessons...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Eco Lessons</Text>
      {lessons.map((lesson) => (
        <View key={lesson.id} style={styles.lessonCard}>
          <View style={styles.lessonHeader}>
            <Text style={styles.lessonTitle}>{lesson.title}</Text>
            {lesson.completed && (
              <Text style={styles.completedBadge}>✓ Completed</Text>
            )}
          </View>
          <Text style={styles.lessonDescription}>{lesson.description}</Text>
          {lesson.completed ? (
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeEmoji}>{lesson.badge.emoji}</Text>
              <Text style={styles.badgeText}>Earned: {lesson.badge.name}</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.completeButton}
              onPress={() => handleCompleteLesson(lesson.id)}
            >
              <Text style={styles.completeButtonText}>Complete Lesson</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2e7d32',
  },
  lessonCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lessonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  lessonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2e7d32',
    flex: 1,
  },
  completedBadge: {
    color: '#388e3c',
    fontWeight: '600',
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
  },
  lessonDescription: {
    color: '#555',
    marginBottom: 12,
    lineHeight: 20,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    padding: 8,
    borderRadius: 4,
  },
  badgeEmoji: {
    fontSize: 20,
    marginRight: 8,
  },
  badgeText: {
    color: '#2e7d32',
    fontWeight: '500',
  },
  completeButton: {
    backgroundColor: '#2e7d32',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  completeButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  errorText: {
    color: '#d32f2f',
    textAlign: 'center',
    marginTop: 20,
  }
});
