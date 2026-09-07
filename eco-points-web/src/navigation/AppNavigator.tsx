import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import EcoDashboard from '../components/EcoDashboard';
import LessonsScreen from '../screens/LessonsScreen';
import { ROUTES } from '../constants/navigation';

// Main App Navigator Component
export const AppNavigator = () => {
  const location = useLocation();
  
  // If we're at the root of protected routes, redirect to dashboard home
  if (location.pathname === ROUTES.DASHBOARD || location.pathname === `${ROUTES.DASHBOARD}/`) {
    return <Navigate to={ROUTES.FULL_PATHS.DASHBOARD_HOME} replace />;
  }

  return (
    <Routes>
      {/* Dashboard home route */}
      <Route 
        path={ROUTES.DASHBOARD_HOME} 
        element={<EcoDashboard />} 
      />
      
      {/* Lessons routes */}
      <Route 
        path={`${ROUTES.DASHBOARD_LESSONS}/*`} 
        element={<LessonsScreen />} 
      />
      
      {/* Redirect any unmatched routes to dashboard home */}
      <Route 
        path="*" 
        element={
          <Navigate to={ROUTES.FULL_PATHS.DASHBOARD_HOME} replace />
        } 
      />
    </Routes>
  );
};
