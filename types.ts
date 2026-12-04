import type { ReactNode } from 'react';

export interface MenuItemData {
  id: string;
  label: string;
  icon: ReactNode;
  color: string;
  badge?: string;
  disabled?: boolean;
}

export interface MenuCategory {
  title: string;
  items: MenuItemData[];
}

export interface SocialLinkData {
  id: string;
  name: string;
  icon: ReactNode;
  color: string;
  hoverColor: string;
}

