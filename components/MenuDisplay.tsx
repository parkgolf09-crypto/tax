
import React from 'react';
import type { MenuCategory, MenuItemData } from '../types';
import MenuGrid from './MenuGrid';
import MenuItem from './MenuItem';
import AdGridItem from './AdGridItem';

interface MenuDisplayProps {
  categories: MenuCategory[];
  onItemClick: (item: MenuItemData) => void;
  adSlot: string;
  isAdminMode: boolean;
}

const AD_INTERVAL = 8; // Show an ad every 8 items

const MenuDisplay: React.FC<MenuDisplayProps> = ({ categories, onItemClick, adSlot, isAdminMode }) => {
  return (
    <div className="space-y-10">
      {categories.map((category) => {
        const itemsWithAds: React.ReactNode[] = [];
        category.items.forEach((item, index) => {
          itemsWithAds.push(<MenuItem key={item.id} item={item} onItemClick={onItemClick} />);
          // Insert an ad after the 8th item (index 7), 16th item, etc.
          if ((index + 1) % AD_INTERVAL === 0) {
            itemsWithAds.push(<AdGridItem key={`ad-${category.title}-${index}`} adSlot={adSlot} isAdminMode={isAdminMode} />);
          }
        });

        return (
          <section key={category.title}>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">
              {category.title}
            </h2>
            <MenuGrid>
              {itemsWithAds}
            </MenuGrid>
          </section>
        );
      })}
    </div>
  );
};

export default MenuDisplay;
