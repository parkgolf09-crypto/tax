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
    <button
      type="button"
      onClick={handleClick}
      disabled={isDisabled}
      className={`group w-full flex items-center gap-3.5 bg-white px-4 py-3.5 rounded-xl border border-gray-200/80 text-left transition-all duration-150
        ${isDisabled
          ? 'cursor-not-allowed opacity-50'
          : 'cursor-pointer hover:border-gray-300 hover:shadow-sm active:bg-gray-50 active:scale-[0.99]'
        }`}
      aria-label={`${item.label} 계산기`}
      aria-disabled={isDisabled}
    >
      <span className={`relative w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
        <span className="w-6 h-6 flex items-center justify-center text-slate-800">{item.icon}</span>
        {item.badge && (
          <span className="absolute -top-1.5 -right-1.5 bg-gray-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow">
            {item.badge}
          </span>
        )}
      </span>
      <span className="flex-1 min-w-0 text-[16px] font-semibold text-gray-800 leading-snug">
        {item.label}
      </span>
      {!isDisabled && (
        <svg
          className="w-5 h-5 text-gray-300 group-hover:text-gray-400 shrink-0 transition-colors"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden
        >
          <path d="m9 6 6 6-6 6" />
        </svg>
      )}
    </button>
  );
};

export default MenuItem;
