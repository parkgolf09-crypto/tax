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
  'shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(16,24,40,0.05),0_4px_0_-1px_rgba(16,24,40,0.05),0_14px_28px_-16px_rgba(16,24,40,0.2)]';
const CARD_SHADOW_HOVER =
  'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_4px_rgba(16,24,40,0.07),0_5px_0_-1px_rgba(16,24,40,0.06),0_18px_32px_-16px_rgba(16,24,40,0.24)]';
const CARD_SHADOW_PRESS =
  'active:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(16,24,40,0.05),0_1px_0_-1px_rgba(16,24,40,0.05)]';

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
      className={`group relative w-full flex items-center gap-4 bg-white px-6 py-4 rounded-md border border-gray-200/80 text-left transition-all duration-150 ${CARD_SHADOW}
        ${isDisabled
          ? 'cursor-not-allowed opacity-50'
          : `cursor-pointer hover:border-gray-300 ${CARD_SHADOW_HOVER} active:translate-y-[2px] ${CARD_SHADOW_PRESS}`
        }`}
      aria-label={`${item.label} 계산기`}
      aria-disabled={isDisabled}
    >
      {/* LEGO studs on top edge — 실제 브릭 돌기 */}
      <span className="absolute -top-[5px] inset-x-8 flex justify-between pointer-events-none" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <i
            key={i}
            className="block h-[5px] w-4 rounded-t-full border border-gray-200/70 border-b-0 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.08)]"
          />
        ))}
      </span>

      <span className={`relative w-12 h-12 rounded-md flex items-center justify-center shrink-0 ${item.color}`}>
        <span className="absolute -top-[6px] left-1/2 flex -translate-x-1/2 gap-1" aria-hidden>
          <i className="block h-1.5 w-2.5 rounded-t-full bg-white/80 shadow-[inset_0_-1px_0_rgba(0,0,0,0.08)]" />
          <i className="block h-1.5 w-2.5 rounded-t-full bg-white/80 shadow-[inset_0_-1px_0_rgba(0,0,0,0.08)]" />
        </span>
        {item.order != null ? (
          <span className="text-base font-bold text-slate-700 leading-none">{String(item.order).padStart(2, '0')}</span>
        ) : (
          <span className="w-6 h-6 flex items-center justify-center text-slate-800">{item.icon}</span>
        )}
        {item.badge && (
          <span className="absolute -top-2 -right-2 bg-gray-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow">
            {item.badge}
          </span>
        )}
      </span>
      <span className="flex-1 min-w-0 text-lg font-bold text-gray-800 leading-snug tracking-[-0.01em]">
        {item.label}
      </span>
      {!isDisabled && (
        <CaretRight size={20} weight="bold" className="text-gray-300 group-hover:text-gray-500 shrink-0 transition-colors" />
      )}

      {/* LEGO underside tubes — 브릭 밑면 튜브 */}
      <span className="absolute -bottom-[4px] inset-x-10 flex justify-between pointer-events-none" aria-hidden>
        {[0, 1, 2].map((i) => (
          <i
            key={i}
            className="block h-1 w-5 rounded-b-md border border-gray-300/60 border-t-0 bg-gray-200/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]"
          />
        ))}
      </span>
    </button>
  );
};

export default MenuItem;
