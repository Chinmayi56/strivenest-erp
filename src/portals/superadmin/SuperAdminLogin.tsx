import React from 'react';
import { PortalLogin } from '../../components/common/PortalLogin';

export const SuperAdminLogin: React.FC = () => {
  return <PortalLogin portalRole="SUPER_ADMIN" />;
};
