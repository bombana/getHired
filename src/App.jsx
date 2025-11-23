import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AppLayout from './components/Layout/AppLayout';
import JobBoard from './pages/JobBoard';
import ApplicationTracker from './pages/ApplicationTracker';
import LearningHub from './pages/LearningHub';
import CommunityHub from './pages/CommunityHub';
import AccountSettings from './pages/AccountSettings';
import Preferences from './pages/Preferences';
import LoginPage from './pages/LoginPage';
import LandingPage from './pages/LandingPage';
import './index.css';
import { AppProvider } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { HeaderProvider } from './context/HeaderContext';

// ... imports

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <HeaderProvider>
            <Router>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />

                <Route path="/app" element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }>
                  <Route index element={<Navigate to="/app/jobs" replace />} />
                  <Route path="jobs" element={<JobBoard />} />
                  <Route path="tracker" element={<ApplicationTracker />} />
                  <Route path="learning" element={<LearningHub />} />
                  <Route path="community" element={<CommunityHub />} />
                  <Route path="account" element={<AccountSettings />} />
                  <Route path="preferences" element={<Preferences />} />
                </Route>

                {/* Redirect legacy routes or unknown routes to home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Router>
          </HeaderProvider>
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
