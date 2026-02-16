import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthProvider from "./store/AuthProvider";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import Signup from "./components/auth/Signup";
import Login from "./components/auth/Login";
import IncompleteProfile from "./components/profile/IncompleteProfile";
import CompleteProfile from "./components/profile/CompleteProfile";
import Navigation from "./components/layout/Navigation";
import Dashboard from "./components/dashboard/Dashboard";
import ForgotPassword from "./components/auth/ForgotPassword";
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="app-container">
          <Navigation />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              
              {/* Protected Routes */}
              <Route path="/profile/incomplete" element={
                <ProtectedRoute requireProfileComplete={false}>
                  <IncompleteProfile />
                </ProtectedRoute>
              } />
              
              <Route path="/profile/complete" element={
                <ProtectedRoute requireProfileComplete={false}>
                  <CompleteProfile />
                </ProtectedRoute>
              } />
              
              <Route path="/dashboard" element={
                <ProtectedRoute requireProfileComplete={true}>
                  <Dashboard />
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;