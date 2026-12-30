import type { HeadphoneCustomization } from './headphone.config';

export interface StoreProduct {
  id: string;
  name: string;
  tagline: string;
  category: 'Headphones' | 'Accessories';
  price: number;
  badge?: string;
  specs: string[];
  accentHex: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  customization?: HeadphoneCustomization;
  engraving?: string;
  carePlus?: boolean;
}

export const HELIOS_CARE_PRICE = 59;
export const HELIOS_FLAGSHIP_PRICE = 549;

export const HELIOS_CATALOG: StoreProduct[] = [
  {
    id: 'helios-studio-one',
    name: 'HELIOS ONE',
    tagline: 'Flagship anodized aluminum over-ear wireless headphones with adaptive isolation.',
    category: 'Headphones',
    price: 549,
    badge: 'Flagship',
    specs: ['Anodized Aluminum', 'Adaptive Isolation', 'USB-C Lossless'],
    accentHex: '#17191f',
  },
  {
    id: 'helios-studio-pro',
    name: 'HELIOS Studio Pro',
    tagline: 'Titanium PVD edition tuned for mastering engineers and extended studio sessions.',
    category: 'Headphones',
    price: 649,
    badge: 'Studio Edition',
    specs: ['Titanium PVD', 'Balanced Studio Tuning', 'Braided Cable Included'],
    accentHex: '#4f545e',
  },
  {
    id: 'helios-air-lite',
    name: 'HELIOS Air Lite',
    tagline: 'Featherweight wireless over-ear headphones engineered for daily travel.',
    category: 'Headphones',
    price: 379,
    specs: ['Lightweight Arch', 'Fold-Flat Yokes', 'Quick Charge'],
    accentHex: '#1d324d',
  },
  {
    id: 'helios-cushions',
    name: 'HELIOS Acoustic Knit Cushions',
    tagline: 'Magnetic replacement memory-foam ear cushions in four studio finishes.',
    category: 'Accessories',
    price: 69,
    specs: ['Viscoelastic Foam', 'Magnetic Snap-Fit', 'Breathable Knit'],
    accentHex: '#c8cdd5',
  },
  {
    id: 'helios-usbc-cable',
    name: 'HELIOS Braided USB-C Cable',
    tagline: '2-meter woven studio cable for zero-latency digital audio and fast charging.',
    category: 'Accessories',
    price: 39,
    specs: ['2.0m Braided', '24-bit Digital Audio', 'Aluminum Shells'],
    accentHex: '#7c818a',
  },
  {
    id: 'helios-travel-case',
    name: 'HELIOS Molded Travel Case',
    tagline: 'Ballistic nylon hard-shell case with dedicated cable pocket and magnetic clasp.',
    category: 'Accessories',
    price: 89,
    specs: ['Hard-Shell Core', 'Microfiber Lining', 'Magnetic Closure'],
    accentHex: '#1e2026',
  },
];

export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
