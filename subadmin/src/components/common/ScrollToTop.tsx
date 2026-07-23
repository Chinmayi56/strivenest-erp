import React, { useEffect } from 'react';

interface ScrollToTopProps {
  activeModule?: string;
  children?: React.ReactNode;
}

export const ScrollToTop: React.FC<ScrollToTopProps> = ({ activeModule, children }) => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [activeModule]);

  return <>{children || null}</>;
};
