import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import DashboardHome from './pages/DashboardHome';
import Payroll from './pages/Payroll';
import People from './pages/People';
import System from './pages/System';
import LoginPage from './pages/LoginPage';
import Tutors from './pages/Tutors';
import TutorPayments from './pages/TutorPayments';
import { AuthProvider, useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#10b981] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route path="/" element={
              <ProtectedRoute>
                <DashboardHome />
              </ProtectedRoute>
            } />
            <Route path="/people" element={
              <ProtectedRoute>
                <People />
              </ProtectedRoute>
            } />
            <Route path="/tutors" element={
              <ProtectedRoute>
                <Tutors />
              </ProtectedRoute>
            } />
            <Route path="/payments" element={
              <ProtectedRoute>
                <Payroll />
              </ProtectedRoute>
            } />
            <Route path="/tutor-payments" element={
              <ProtectedRoute>
                <TutorPayments />
              </ProtectedRoute>
            } />
            <Route path="/system" element={
              <ProtectedRoute>
                <System />
              </ProtectedRoute>
            } />

            <Route path="*" element={
              <div className="p-8 text-center text-gray-400 font-bold uppercase tracking-widest mt-20">
                Page Not Found
              </div>
            } />
          </Routes>
        </MainLayout>
      </Router>
    </AuthProvider>
  );
}

export default App;
