import React from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from 'src/context/TodoContext';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoggedIn } = useUser();

  if (!isLoggedIn) {
    return <Navigate to="/register" replace />;
  }

  return <>{children}</>;
};