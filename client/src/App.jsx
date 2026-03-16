// ============================================================
// App.jsx — Root component with React Router setup
// ============================================================
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './services/AuthContext';

import LandingPage    from './pages/LandingPage';
import LoginPage      from './pages/LoginPage';
import RegisterPage   from './pages/RegisterPage';
import Dashboard      from './pages/Dashboard';
import PredictionsPage from './pages/PredictionsPage';
import SentimentPage  from './pages/SentimentPage';
import ReportsPage    from './pages/ReportsPage';
import Navbar         from './components/Navbar';

// Protect routes — redirect to login if not authenticated
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen text-gray-500">Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"           element={<LandingPage />} />
        <Route path="/login"      element={<LoginPage />} />
        <Route path="/register"   element={<RegisterPage />} />

        {/* Protected routes */}
        <Route path="/dashboard"    element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/predictions"  element={<PrivateRoute><PredictionsPage /></PrivateRoute>} />
        <Route path="/sentiment"    element={<PrivateRoute><SentimentPage /></PrivateRoute>} />
        <Route path="/reports"      element={<PrivateRoute><ReportsPage /></PrivateRoute>} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
