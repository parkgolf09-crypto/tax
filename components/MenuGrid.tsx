
import React from 'react';

interface MenuGridProps {
  children: React.ReactNode;
}

const MenuGrid: React.FC<MenuGridProps> = ({ children }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
      {children}
    </div>
  );
};

export default MenuGrid;
