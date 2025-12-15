import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import {useAuthStore} from '../auth/authStore';

/**
 * Usage:
 * <Route element={<ProtectedRoute />}>
 *   <Route path="/products" element={<Products />} />
 * </Route>
 *
 * For role-based protection:
 * <Route element={<ProtectedRoute roles={['vendor','admin']} />}>...</Route>
 */
export default function ProtectedRoute({ roles = [] }) {
  const token = useAuthStore(state => state.token);
  const user = useAuthStore(state => state.user);

  if (!token) {
    // not logged in
    return <Navigate to="/login" replace />;
  }
  if (roles.length > 0 && (!user || !roles.includes(user.role))) {
    // logged in but role not allowed
    return <Navigate to="/" replace />;
  }
  // authorized -> render nested routes
  return <Outlet />;
}
