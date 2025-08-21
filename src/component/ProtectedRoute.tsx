import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import type { ChildrenType } from '../types/AuthTypes';

const ProtectedRoute = ({ children }:ChildrenType) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;