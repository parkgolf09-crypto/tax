import React from 'react';
import { CaretRight } from '@phosphor-icons/react';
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
      className={`group relative w-full flex items-center gap-3 bg-white px-4 py-3 rounded-md border border-gray-200/80 border-b-[3px] border-b-gray-300/60 text-left transition-all duration-150 shadow-[0_1px_2px_rgba(16,24,40,0.04)]
        ${isDisabled
          ? 'cursor-not-allowed opacity-50'
          : 'cursor-pointer hover:border-gray-300 hover:border-b-gray-300 hover:shadow-md active:bg-gray-50 active:translate-y-px'
        }`}
      aria-label={`${item.label} 계산기`}
      aria-disabled={isDisabled}
    >
      <span className={`relative w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${item.color}`}>
        <span className="absolute -top-[5px] left-1/2 flex -translate-x-1/2 gap-[5px]" aria-hidden>
          <i className="block h-[5px] w-[10px] rounded-t-[2.5px] bg-white/70 shadow-[inset_0_-1px_0_rgba(0,0,0,0.06)]" />
          <i className="block h-[5px] w-[10px] rounded-t-[2.5px] bg-white/70 shadow-[inset_0_-1px_0_rgba(0,0,0,0.06)]" />
        </span>
        {item.order != null ? (
          <span className="text-[13px] font-bold text-slate-700 leading-none">{String(item.order).padStart(2, '0')}</span>
        ) : (
          <span className="w-6 h-6 flex items-center justify-center text-slate-800">{item.icon}</span>
        )}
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
        <CaretRight size={18} weight="bold" className="text-gray-300 group-hover:text-gray-500 shrink-0 transition-colors" />
      )}
    </button>
  );
};

export default MenuItem;
