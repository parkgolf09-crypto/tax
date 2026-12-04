
import React from 'react';

interface MenuGridProps {
  children: React.ReactNode;
}

const MenuGrid: React.FC<MenuGridProps> = ({ children }) => {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-[22px]">
      {children}
    </div>
  );
};

export default MenuGrid;
