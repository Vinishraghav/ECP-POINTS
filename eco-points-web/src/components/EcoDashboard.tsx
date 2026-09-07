import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaCheckCircle, FaLeaf, FaBolt, FaChartLine, FaTrophy } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import { ROUTES } from '../constants/navigation';
import { collection, getDocs, query, doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

interface Lesson {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

interface Activity {
  id: number;
  title: string;
  points: number;
  timeAgo: string;
}

export default function EcoDashboard() {
  const { currentUser } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  const userData = {
    displayName: currentUser?.displayName || 'User',
    points: 1250,
    lessonsCompleted: lessons.filter(lesson => lesson.completed).length,
    streakCount: 7
  };

  // Sample recent activities
  const recentActivities: Activity[] = [
    { id: 1, title: 'Completed Lesson: Recycling Basics', points: 50, timeAgo: '2h ago' },
    { id: 2, title: 'Daily Check-in', points: 10, timeAgo: '5h ago' },
    { id: 3, title: 'Invited a friend', points: 100, timeAgo: '1d ago' }
  ];

  useEffect(() => {
    const fetchLessons = async () => {
      if (!currentUser?.uid) return;
      
      try {
        const lessonsQuery = query(collection(db, 'lessons'));
        const querySnapshot = await getDocs(lessonsQuery);
        
        const userRef = doc(db, 'users', currentUser.uid);
        const userSnap = await getDoc(userRef);
        const completedLessons = userSnap.data()?.lessonsCompleted || [];
        
        const lessonsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          title: doc.data().title,
          description: doc.data().description,
          completed: completedLessons.includes(doc.id)
        })) as Lesson[];
        
        setLessons(lessonsData);
      } catch (error) {
        console.error('Error fetching lessons:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Header with Welcome and Points */}
      <div className="bg-gradient-to-r from-[#4CAF50] to-[#8BC34A] text-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold mb-1">Welcome back,</h1>
              <p className="text-xl font-medium">{userData.displayName}!</p>
              <div className="mt-6 flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 w-fit">
                <FaLeaf className="mr-2" />
                <span className="font-medium">{userData.points} Eco Points</span>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-2xl font-bold">{userData.displayName.charAt(0)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Stats and Lessons */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-2">
                  <div className="p-2 bg-blue-50 rounded-lg mr-3">
                    <FaBolt className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Points</p>
                    <p className="text-xl font-bold">{userData.points}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-2">
                  <div className="p-2 bg-green-50 rounded-lg mr-3">
                    <FaCheckCircle className="text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Lessons Completed</p>
                    <p className="text-xl font-bold">{userData.lessonsCompleted}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-2">
                  <div className="p-2 bg-purple-50 rounded-lg mr-3">
                    <FaChartLine className="text-purple-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Current Streak</p>
                    <p className="text-xl font-bold">{userData.streakCount} days</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Lessons */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Continue Learning</h2>
                <button 
                  onClick={() => navigate(ROUTES.FULL_PATHS.DASHBOARD_LESSONS)}
                  className="text-sm text-green-600 hover:text-green-700 flex items-center"
                >
                  View All <FiArrowRight className="ml-1" />
                </button>
              </div>
              
              <div className="space-y-4">
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2].map(i => (
                      <div key={i} className="h-24 bg-gray-100 rounded-xl animate-pulse"></div>
                    ))}
                  </div>
                ) : lessons.slice(0, 2).map((lesson) => (
                  <div 
                    key={lesson.id} 
                    className="p-5 rounded-xl border border-gray-100 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => !lesson.completed && navigate(`${ROUTES.FULL_PATHS.DASHBOARD_LESSONS}/${lesson.id}`)}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <div className={`w-2 h-2 rounded-full mr-2 ${lesson.completed ? 'bg-green-500' : 'bg-yellow-400'}`}></div>
                          <span className="text-xs text-gray-500">
                            {lesson.completed ? 'Completed' : 'In Progress'}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-1">{lesson.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-2">{lesson.description}</p>
                        
                        <div className="mt-3 w-full bg-gray-100 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{ width: lesson.completed ? '100%' : '40%' }}
                          ></div>
                        </div>
                      </div>
                      <div className="ml-4">
                        {lesson.completed ? (
                          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                            <FaCheckCircle className="text-green-500" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                            <FiArrowRight />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Your Achievements</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-yellow-50 p-4 rounded-xl flex items-center">
                    <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center mr-3">
                      <FaTrophy className="text-yellow-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Current Level</p>
                      <p className="font-medium">Eco Warrior</p>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl flex items-center">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mr-3">
                      <FaLeaf className="text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Next Level</p>
                      <p className="font-medium">500 pts to go</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Recent Activities */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 sticky top-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Recent Activities</h2>
                <button className="text-sm text-green-600 hover:text-green-700 flex items-center">
                  View All <FiArrowRight className="ml-1" />
                </button>
              </div>
              
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start p-4 hover:bg-gray-50 rounded-xl transition-colors">
                    <div className={`p-2 rounded-lg mr-3 mt-0.5 ${
                      activity.id === 1 ? 'bg-green-100 text-green-600' : 
                      activity.id === 2 ? 'bg-blue-100 text-blue-600' : 
                      'bg-purple-100 text-purple-600'
                    }`}>
                      {activity.id === 1 ? <FaCheckCircle /> : 
                       activity.id === 2 ? <FaLeaf /> : <FaTrophy />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{activity.title}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-gray-500">{activity.timeAgo}</span>
                        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                          +{activity.points} pts
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Daily Challenge</h3>
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-5 rounded-xl">
                  <div className="flex items-start">
                    <div className="bg-white p-2 rounded-lg shadow-sm mr-3">
                      <FaLeaf className="text-green-500" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">Complete 3 lessons today</h4>
                      <p className="text-xs text-gray-500 mt-1">Earn 50 bonus points</p>
                      <div className="mt-3 w-full bg-white/50 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full w-1/3"></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-right">1/3 completed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
