
import type { Merchant } from '../types/merchants';

export const initialMerchants: Merchant[] = [
  {
    id: 1,
    name: 'Kopi Nusantara',
    city: 'Yogyakarta',
    tier: 'unggulan',
    min_order: 15000,
    rating: 4.8,
    is_open: true,
    promo_text: 'Diskon 10% untuk pelanggan baru.',
  },
  {
    id: 2,
    name: 'Roti Bahagia',
    city: 'Solo',
    tier: 'reguler',
    min_order: 10000,
    rating: 4.5,
    is_open: true,
  },
  {
    id: 3,
    name: 'Dapur Sejahtera',
    city: 'Semarang',
    tier: 'verified',
    min_order: 20000,
    rating: 4.9,
    is_open: false,
  },
];
