import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { MaterialIcons } from '@expo/vector-icons';

type LessonDetailScreenRouteProp = RouteProp<RootStackParamList, 'LessonDetail'>;
type LessonDetailNavigationProp = NativeStackNavigationProp<RootStackParamList, 'LessonDetail'>;

const MOCK_LESSON_CONTENT = {
  '1': {
    title: 'Introduction to Sustainability',
    image: require('../assets/lessons/sustainability.jpg'),
    duration: '10 min',
    points: 10,
    content: [
      'Sustainability is the ability to exist and develop without depleting natural resources for the future.',
      'The concept of sustainability is composed of three pillars: economic, environmental, and social—also known informally as profits, planet, and people.',
      'Key principles include reducing waste, using renewable resources, and protecting ecosystems.',
      'Sustainable practices help combat climate change and preserve biodiversity.'
    ],
    tips: [
      'Start by reducing single-use plastics in your daily life.',
      'Consider the lifecycle of products before purchasing.',
      'Support companies with sustainable practices.'
    ]
  },
  '2': {
    title: 'Waste Management',
    image: require('../assets/lessons/waste.jpg'),
    duration: '15 min',
    points: 15,
    content: [
      'Proper waste management is crucial for environmental protection.',
      'The waste hierarchy consists of: Reduce, Reuse, Recycle, Recover, and Dispose.',
      'Composting organic waste can significantly reduce landfill contributions.',
      'E-waste contains hazardous materials that require special disposal methods.'
    ],
    tips: [
      'Always separate recyclables from general waste.',
      'Donate or sell items you no longer need.',
      'Use reusable containers and bags instead of disposable ones.'
    ]
  },
  '3': {
    title: 'Energy Conservation',
    image: require('../assets/lessons/energy.jpg'),
    duration: '12 min',
    points: 12,
    content: [
      'Energy conservation reduces the demand for energy production.',
      'Simple actions like turning off lights can make a significant impact.',
      'Energy-efficient appliances use less electricity and save money.',
      'Renewable energy sources like solar and wind power are sustainable alternatives.'
    ],
    tips: [
      'Switch to LED light bulbs.',
      'Unplug devices when not in use.',
      'Use natural light during the day.'
    ]
  }
};

const LessonDetailScreen = () => {
  const route = useRoute<LessonDetailScreenRouteProp>();
  const navigation = useNavigation<LessonDetailNavigationProp>();
  const { lessonId, title } = route.params;
  
  const lesson = MOCK_LESSON_CONTENT[lessonId as keyof typeof MOCK_LESSON_CONTENT];
  
  useLayoutEffect(() => {
    navigation.setOptions({
      title: title || 'Lesson Details',
      headerRight: () => (
        <TouchableOpacity 
          style={styles.headerButton}
          onPress={() => console.log('Mark as completed')}
        >
          <Text style={styles.headerButtonText}>Complete</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, title]);

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text>Lesson not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={lesson.image} style={styles.lessonImage} />
      
      <View style={styles.header}>
        <Text style={styles.title}>{lesson.title}</Text>
        <View style={styles.metaContainer}>
          <View style={styles.metaItem}>
            <MaterialIcons name="access-time" size={16} color="#4e73df" />
            <Text style={styles.metaText}>{lesson.duration}</Text>
          </View>
          <View style={styles.metaItem}>
            <MaterialIcons name="star" size={16} color="#f6c23e" />
            <Text style={styles.metaText}>{lesson.points} points</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What You'll Learn</Text>
        {lesson.content.map((paragraph, index) => (
          <View key={index} style={styles.paragraphContainer}>
            <View style={styles.bulletPoint} />
            <Text style={styles.paragraph}>{paragraph}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Tips</Text>
        {lesson.tips.map((tip, index) => (
          <View key={index} style={styles.tipContainer}>
            <MaterialIcons name="lightbulb-outline" size={20} color="#f6c23e" style={styles.tipIcon} />
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity 
        style={styles.completeButton}
        onPress={() => console.log('Complete lesson')}
      >
        <Text style={styles.completeButtonText}>Mark as Completed</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fc',
  },
  lessonImage: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eaeaea',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  metaText: {
    marginLeft: 6,
    color: '#4a5568',
    fontSize: 14,
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 12,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eaeaea',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 16,
  },
  paragraphContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4e73df',
    marginTop: 8,
    marginRight: 12,
  },
  paragraph: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: '#4a5568',
  },
  tipContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff9e6',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  tipIcon: {
    marginRight: 10,
    marginTop: 2,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#744210',
    lineHeight: 20,
  },
  completeButton: {
    backgroundColor: '#00b09b',
    margin: 20,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  completeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  headerButton: {
    marginRight: 16,
    padding: 8,
  },
  headerButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default LessonDetailScreen;
