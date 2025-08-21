import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import type { ChildrenType } from '../types/AuthTypes';

const PublicRoute = ({ children }:ChildrenType) => {
  const { isAuthenticated } = useAuth();
  console.log(isAuthenticated);
  

    if (isAuthenticated) {
        return <Navigate to="/products" replace />;
    }

    return children;
};

export default PublicRoute;