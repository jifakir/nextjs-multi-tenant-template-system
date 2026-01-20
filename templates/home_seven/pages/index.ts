// templates/home_seven/pages/index.ts - Page components export

import React from 'react';
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import CartPage from './CartPage';
import SettingsPage from './SettingsPage';
import { Tenant } from '@/lib/tenant';

export interface PageComponentProps {
  tenant: Tenant;
}

export const pages: Record<string, React.ComponentType<PageComponentProps>> = {
  'home': HomePage,
  'index': HomePage, // Alias for home
  'about': AboutPage,
  'cart': CartPage,
  'settings': SettingsPage,
};

export { HomePage, AboutPage, CartPage, SettingsPage };

