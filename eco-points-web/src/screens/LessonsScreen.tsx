import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaChevronDown, FaChevronUp, FaLock, FaCheckCircle, FaChevronRight, FaArrowLeft } from 'react-icons/fa';
import { ECO_LESSONS } from '../data/lessons';
import styles from '../styles/LessonsScreen.module.scss';
import { ROUTES } from '../constants/navigation';

interface LessonItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  points: number;
  image: string;
  category: string;
  completed: boolean;
  locked: boolean;
}

interface SectionData {
  title: string;
  data: LessonItem[];
}

const LessonsScreen = () => {
  const navigate = useNavigate();
  const { lessonId } = useParams<{ lessonId?: string }>();
  const [sections] = useState<SectionData[]>(() => {
    // Transform the lessons data to match the expected format
    const transformedLessons = ECO_LESSONS.map(lesson => ({
      ...lesson,
      image: lesson.image || 'default-lesson',
      completed: false,
      locked: false,
      duration: '5 min',
      points: 10,
      category: lesson.category || 'beginner' // Ensure category is always defined
    }));
    
    // Group by category
    const categories = ['beginner', 'intermediate', 'advanced'];
    return categories.map(category => ({
      title: category.charAt(0).toUpperCase() + category.slice(1),
      data: transformedLessons.filter(lesson => 
        lesson.category.toLowerCase() === category
      )
    }));
  });
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    beginner: true,
    intermediate: true,
    advanced: true,
  });

  // If we have a lessonId, show the lesson detail
  if (lessonId) {
    // Find the lesson by ID
    const lesson = ECO_LESSONS.find(l => l.id === lessonId);
    if (!lesson) {
      return (
        <div className={styles.container}>
          <button 
            onClick={() => navigate(-1)} 
            className={styles.backButton}
          >
            <FaArrowLeft /> Back to Lessons
          </button>
          <div className={styles.errorMessage}>Lesson not found</div>
        </div>
      );
    }
    
    return (
      <div className={styles.lessonDetail}>
        <button 
          onClick={() => navigate(ROUTES.FULL_PATHS.DASHBOARD_LESSONS)} 
          className={styles.backButton}
        >
          <FaArrowLeft /> Back to Lessons
        </button>
        <h1>{lesson.title}</h1>
        <div className={styles.lessonContent}>
          <p>{lesson.description}</p>
          {/* Add your lesson content here */}
        </div>
      </div>
    );
  }

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };
  
  const handleLessonClick = (lesson: LessonItem) => {
    if (lesson.locked) return;
    navigate(`${ROUTES.FULL_PATHS.DASHBOARD_LESSONS}/${lesson.id}`);
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'beginner':
        return '#48bb78';
      case 'intermediate':
        return '#4299e1';
      case 'advanced':
        return '#9f7aea';
      default:
        return '#a0aec0';
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Eco Lessons</h1>
        <p className={styles.subtitle}>Learn and earn points</p>
      </div>

      <div className={styles.sectionList}>
        {sections.map((section) => (
          <div key={section.title} className={styles.section}>
            <button
              className={styles.sectionHeader}
              onClick={() => toggleSection(section.title.toLowerCase())}
              aria-expanded={expandedSections[section.title.toLowerCase()]}
            >
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              {expandedSections[section.title.toLowerCase()] ? (
                <FaChevronUp className={styles.sectionIcon} />
              ) : (
                <FaChevronDown className={styles.sectionIcon} />
              )}
            </button>

            {expandedSections[section.title.toLowerCase()] && (
              <div className={styles.lessonsList}>
                {section.data.map((lesson) => (
                  <div 
                    key={lesson.id} 
                    className={`${styles.lessonItem} ${lesson.locked ? styles.locked : styles.clickable}`}
                    onClick={() => handleLessonClick(lesson)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleLessonClick(lesson);
                      }
                    }}
                  >
                    <div className={styles.lessonContent}>
                      <div 
                        className={styles.lessonImage}
                        style={{ backgroundColor: getCategoryColor(lesson.category) }}
                        aria-hidden="true"
                      >
                        {lesson.completed && (
                          <div className={styles.completedBadge}>
                            <FaCheckCircle />
                          </div>
                        )}
                        {lesson.locked && (
                          <div className={styles.lockIcon}>
                            <FaLock />
                          </div>
                        )}
                      </div>
                      <div className={styles.lessonInfo}>
                        <h3 className={styles.lessonTitle}>{lesson.title}</h3>
                        <p className={styles.lessonMeta}>
                          {lesson.duration} • {lesson.points} pts
                        </p>
                      </div>
                    </div>
                    <FaChevronRight className={styles.chevronIcon} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonsScreen;