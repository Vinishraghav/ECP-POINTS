import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './components/theme-provider';
import { DashboardLayout } from './components/layout/DashboardLayout';
import EcoDashboard from './components/EcoDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';
import { ROUTES } from './constants/navigation';
import './styles/global.scss';
import { Toaster } from 'sonner';

// Layout component for protected routes
const ProtectedLayout = () => {
  const { currentUser } = useAuth();
  const location = useLocation();
  
  if (!currentUser) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }
  
  return (
    <DashboardLayout>
      <Routes>
        <Route path="home" element={<EcoDashboard />} />
        <Route path="lessons" element={<div>Lessons</div>} />
        <Route path="achievements" element={<div>Achievements</div>} />
        <Route path="settings" element={<div>Settings</div>} />
        <Route index element={<Navigate to="home" replace />} />
      </Routes>
    </DashboardLayout>
  );
};

// Layout component for public routes
const PublicLayout = () => {
  const { currentUser } = useAuth();
  const location = useLocation();
  
  if (currentUser) {
    return <Navigate to={ROUTES.DASHBOARD} state={{ from: location }} replace />;
  }
  
  return (
    <Routes>
      <Route path={ROUTES.LANDING} element={<Landing />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.SIGNUP} element={<Signup />} />
      <Route path="*" element={<Navigate to={ROUTES.LANDING} replace />} />
    </Routes>
  );
};

  
// Main App component with routing
const AppContent = () => {
  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />
      <Routes>
        <Route path="/" element={<PublicLayout />} />
        <Route path={`${ROUTES.DASHBOARD}/*`} element={<ProtectedLayout />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

// App wrapper with providers
function App() {
  return (
    <Router>
      <ThemeProvider defaultTheme="light">
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
