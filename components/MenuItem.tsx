
import React from 'react';
import type { MenuItemData } from '../types';

interface MenuItemProps {
  item: MenuItemData;
  onItemClick: (item: MenuItemData) => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ item, onItemClick }) => {
  const handleClick = () => {
    if (item.disabled) return;
    onItemClick(item);
  };

  const isDisabled = !!item.disabled;

  return (
    <div 
      className={`group relative bg-white hover:bg-gray-50 p-4 rounded-2xl transition-all duration-200 ease-out flex flex-col items-center justify-center aspect-square border border-gray-200/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
        ${isDisabled 
          ? 'cursor-not-allowed opacity-60' 
          : 'cursor-pointer hover:border-gray-300 hover:shadow-md active:scale-[0.98]'
        }`}
      onClick={handleClick}
      role="button"
      tabIndex={isDisabled ? -1 : 0}
      onKeyDown={(e) => !isDisabled && (e.key === 'Enter' || e.key === ' ') && handleClick()}
      aria-label={`${item.label} 계산기`}
      aria-disabled={isDisabled}
    >
      {item.badge && (
        <span className="absolute top-1 right-1 bg-gray-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md z-10">
          {item.badge}
        </span>
      )}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 transition-transform duration-200 ${!isDisabled ? 'group-hover:scale-105' : ''} ${item.color}`}>
        <div className="w-8 h-8 text-white">
          {item.icon}
        </div>
      </div>
      <span className="font-semibold text-center text-xs sm:text-sm text-gray-700 transition-colors duration-200 leading-snug">
        {item.label}
      </span>
    </div>
  );
};

export default MenuItem;
