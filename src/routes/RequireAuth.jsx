import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

export default function RequireAuth({ children, requiredRole }) {
  const { token, isInitialized, role } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!isInitialized) return <div>Loading...</div>;

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
