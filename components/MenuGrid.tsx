import React from 'react';

interface MenuGridProps {
  children: React.ReactNode;
}

const MenuGrid: React.FC<MenuGridProps> = ({ children }) => {
  return (
    <div className="flex flex-col gap-2">
      {children}
    </div>
  );
};

export default MenuGrid;
