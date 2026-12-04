import React from 'react';
import { CaretRight } from '@phosphor-icons/react';
import type { MenuItemData } from '../types';

interface MenuItemProps {
  item: MenuItemData;
  onItemClick: (item: MenuItemData) => void;
}

// genai-legoarch tokens: 8px grid / 6px fillet / matte-ABS elevation
// (inset top highlight + grounded hard-offset shadow + soft ambient)
const CARD_SHADOW =
  'shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(16,24,40,0.05),0_3px_0_-1px_rgba(16,24,40,0.04),0_12px_24px_-16px_rgba(16,24,40,0.18)]';
const CARD_SHADOW_HOVER =
  'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_4px_rgba(16,24,40,0.07),0_4px_0_-1px_rgba(16,24,40,0.05),0_16px_28px_-16px_rgba(16,24,40,0.22)]';
const CARD_SHADOW_PRESS =
  'active:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(16,24,40,0.05),0_1px_0_-1px_rgba(16,24,40,0.04)]';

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
      className={`group relative w-full flex items-center gap-3 bg-white px-4 py-3 rounded-md border border-gray-200/80 text-left transition-all duration-150 ${CARD_SHADOW}
        ${isDisabled
          ? 'cursor-not-allowed opacity-50'
          : `cursor-pointer hover:border-gray-300 ${CARD_SHADOW_HOVER} active:translate-y-[2px] ${CARD_SHADOW_PRESS}`
        }`}
      aria-label={`${item.label} 계산기`}
      aria-disabled={isDisabled}
    >
      {/* LEGO studs on top edge */}
      <span className="absolute -top-[4px] inset-x-8 flex justify-between pointer-events-none" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <i
            key={i}
            className="block h-1 w-3 rounded-t-full bg-[#fdfdfb] shadow-[inset_0_-1px_0_rgba(0,0,0,0.06),0_-1px_1px_rgba(0,0,0,0.03)]"
          />
        ))}
      </span>

      <span className={`relative w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${item.color}`}>
        <span className="absolute -top-[5px] left-1/2 flex -translate-x-1/2 gap-[5px]" aria-hidden>
          <i className="block h-[5px] w-[10px] rounded-t-[2.5px] bg-white/70 shadow-[inset_0_-1px_0_rgba(0,0,0,0.06)]" />
          <i className="block h-[5px] w-[10px] rounded-t-[2.5px] bg-white/70 shadow-[inset_0_-1px_0_rgba(0,0,0,0.06)]" />
        </span>
        {item.order != null ? (
          <span className="text-sm font-bold text-slate-700 leading-none">{String(item.order).padStart(2, '0')}</span>
        ) : (
          <span className="w-6 h-6 flex items-center justify-center text-slate-800">{item.icon}</span>
        )}
        {item.badge && (
          <span className="absolute -top-1.5 -right-1.5 bg-gray-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow">
            {item.badge}
          </span>
        )}
      </span>
      <span className="flex-1 min-w-0 text-[16px] font-semibold text-gray-800 leading-snug tracking-[-0.01em]">
        {item.label}
      </span>
      {!isDisabled && (
        <CaretRight size={18} weight="bold" className="text-gray-300 group-hover:text-gray-500 shrink-0 transition-colors" />
      )}

      {/* LEGO underside tubes */}
      <span className="absolute -bottom-[3px] inset-x-10 flex justify-between pointer-events-none" aria-hidden>
        {[0, 1, 2].map((i) => (
          <i
            key={i}
            className="block h-[3px] w-4 rounded-b-[3px] bg-gray-300/70 shadow-[inset_0_1px_1px_rgba(0,0,0,0.08)]"
          />
        ))}
      </span>
    </button>
  );
};

export default MenuItem;
