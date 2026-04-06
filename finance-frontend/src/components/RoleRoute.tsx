import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Role } from '../types';

interface RoleRouteProps {
  children: React.ReactNode;
  allowedRoles: Role[];
}

const RoleRoute = ({ children, allowedRoles }: RoleRouteProps) => {
  const user = useAuthStore((state) => state.user);

  if (!user || !allowedRoles.includes(user.role as Role)) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
};

export default RoleRoute;
