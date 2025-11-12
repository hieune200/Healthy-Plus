import React from 'react';
import { Navigate } from 'react-router-dom';
import storage from '../Utils/storage';

const ProtectedRoute = ({ children, requiredRole }) => {
  const user = storage.getJSON('hp_user');
  const token = storage.getRaw('hp_token');
  
  if (!user || !token) {
    // Not logged in or invalid token, clear storage and redirect to login page
    storage.remove('hp_user');
    storage.remove('hp_token');
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    // Wrong role, redirect to appropriate page based on role
    switch(user.role) {
      case 'doctor':
        // Doctors attempting to access patient pages go to doctor profile
        return <Navigate to="/doctor-profile" replace />;
      case 'patient':
        // Patients attempting to access doctor pages go to patient profile
        return <Navigate to="/profile" replace />;
      default:
        // Unknown roles go to login
        storage.remove('hp_user');
        storage.remove('hp_token');
        return <Navigate to="/login" replace />;
    }
  }

  // Authorized, render component
  return children;
};

export default ProtectedRoute;