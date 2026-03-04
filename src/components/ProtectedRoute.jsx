import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function ProtectedRoute({ children }) {
  const { currentUser, userProfile, loading } = useAuth();
  if (loading) return <div className="loading">Loading...</div>;
  if (!currentUser) return <Navigate to="/login" />;
  if (!userProfile) return <Navigate to="/profile/create" />;
  return children;
}

export function AdminRoute({ children }) {
  const { currentUser, userProfile, loading } = useAuth();
  const ADMIN_EMAILS = ['admin@safariox.com'];
  if (loading) return <div className="loading">Loading...</div>;
  if (!currentUser) return <Navigate to="/login" />;
  const isAdmin = ADMIN_EMAILS.includes(currentUser.email) || userProfile?.isAdmin === true;
  if (!isAdmin) return <Navigate to="/" />;
  return children;
}
