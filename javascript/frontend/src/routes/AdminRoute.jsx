import {
  Navigate
} from 'react-router-dom';

import {
  useAuth
} from '../context/AuthContext';

function AdminRoute({
  children
}) {
  const {
    user,
    loading
  } = useAuth();
  if (loading) {
    return <div>Loading...</div>;
  }
  if (!user) {
    return (
      <Navigate to="/login" />
    );
  }
  if (!user.is_admin) {
    return (
      <Navigate to="/" />
    );
  }
  return children;
}

export default AdminRoute;