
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
      className={`group relative bg-gray-50 hover:bg-gray-100 p-4 rounded-xl transition-all duration-300 ease-in-out flex flex-col items-center justify-center aspect-square border border-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
        ${isDisabled 
          ? 'cursor-not-allowed opacity-60' 
          : 'cursor-pointer hover:shadow-xl hover:shadow-amber-400/50 hover:-translate-y-1 active:scale-95 active:shadow-2xl active:shadow-amber-400/70'
        }`}
      onClick={handleClick}
      role="button"
      tabIndex={isDisabled ? -1 : 0}
      onKeyDown={(e) => !isDisabled && (e.key === 'Enter' || e.key === ' ') && handleClick()}
      aria-label={`${item.label} 계산기`}
      aria-disabled={isDisabled}
    >
      {!isDisabled && (
        <>
          <span className="sparkle" style={{ top: '15%', left: '15%', animationDelay: '0s' }}></span>
          <span className="sparkle" style={{ top: '80%', left: '70%', animationDelay: '0.8s' }}></span>
          <span className="sparkle" style={{ top: '40%', left: '90%', animationDelay: '1.6s' }}></span>
        </>
      )}
      {item.badge && (
        <span className="absolute top-1 right-1 bg-gray-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md z-10">
          {item.badge}
        </span>
      )}
      <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-2 transition-all duration-300 ease-in-out ${!isDisabled ? 'group-hover:scale-110' : ''} ${item.color}`}>
        <div className={`w-11 h-11 sm:w-12 sm:h-12 text-white transition-transform duration-300 ease-in-out ${!isDisabled ? 'group-hover:-rotate-6' : ''}`}>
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
