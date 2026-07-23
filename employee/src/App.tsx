import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SuperAdminPortal } from './portals/superadmin/SuperAdminPortal';
import { SubAdminPortal } from './portals/subadmin/SubAdminPortal';
import { EmployeePortal } from './portals/employee/EmployeePortal';
import { PortalLogin } from './components/common/PortalLogin';

const MainAppContent: React.FC = () => {
  const { isAuthenticated, portalRole } = useAuth();

  if (!isAuthenticated) {
    return <PortalLogin portalRole={portalRole} />;
  }

  if (portalRole === 'SUPER_ADMIN') {
    return <SuperAdminPortal />;
  }

  if (portalRole === 'SUB_ADMIN') {
    return <SubAdminPortal />;
  }

  return <EmployeePortal />;
};

export default function App() {
  return (
    <AuthProvider>
      <MainAppContent />
    </AuthProvider>
  );
}
