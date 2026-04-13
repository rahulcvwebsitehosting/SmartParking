
import React from 'react';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  onNavigate: (view: string) => void;
  allowedRoles?: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, onNavigate, allowedRoles }) => {
  const { currentUser, isAuthenticated } = useAuth();

  React.useEffect(() => {
    if (!isAuthenticated) {
      onNavigate('login');
    } else if (allowedRoles && currentUser && !allowedRoles.includes(currentUser.role)) {
      onNavigate('home');
    }
  }, [isAuthenticated, currentUser, onNavigate, allowedRoles]);

  if (!isAuthenticated) return null;
  if (allowedRoles && currentUser && !allowedRoles.includes(currentUser.role)) return null;

  return <>{children}</>;
};

export default ProtectedRoute;
