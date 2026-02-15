// templates/home_seven/pages/index.ts - Page components export

import React from 'react';
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import CartPage from './CartPage';
import SettingsPage from './SettingsPage';
import ProductsPage from './ProductsPage';
import ProductPage from './ProductPage';
import { Tenant } from '@/lib/tenant';
import { Product } from '@/lib/product';

export interface PageComponentProps {
  tenant: Tenant;
  product?: Product;
}

export const pages: Record<string, React.ComponentType<PageComponentProps>> = {
  'home': HomePage,
  'index': HomePage, // Alias for home
  'products': ProductsPage,
  'about': AboutPage,
  'cart': CartPage,
  'settings': SettingsPage,
  'product': ProductPage,
};

export { HomePage, AboutPage, CartPage, SettingsPage, ProductsPage, ProductPage };

