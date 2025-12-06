import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function ProtectedRoute({ children, adminOnly = false, superAdminOnly = false }) {
     const { user } = useAuthStore();

     if (!user) {
          return <Navigate to="/login" />;
     }

     if (superAdminOnly && user.role !== 'super_admin') {
          return <Navigate to="/" />;
     }

     if (adminOnly && user.role !== 'admin' && user.role !== 'super_admin') {
          return <Navigate to="/" />;
     }

     return children;
}
