/**
 * Frontend-only placeholder data for the Customer Profile & Account UI.
 * Ready to be replaced with backend API responses later.
 */

export const DEFAULT_PROFILE = {
  fullName: 'Marcus Vance',
  email: 'marcus.vance@example.com',
  phone: '+1 (212) 555-0148',
};

export const INITIAL_ADDRESSES = [
  {
    id: 'addr-01',
    fullName: 'Marcus Vance',
    phone: '+1 (212) 555-0148',
    street: '412 Mercer Street',
    apartment: 'Suite 4B',
    city: 'New York',
    state: 'NY',
    zip: '10013',
    country: 'United States (USA)',
    isDefault: true,
  },
  {
    id: 'addr-02',
    fullName: 'Marcus Vance (Studio)',
    phone: '+1 (310) 555-0192',
    street: '8440 Melrose Place',
    apartment: 'Floor 2',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90069',
    country: 'United States (USA)',
    isDefault: false,
  },
];

export const MOCK_ORDERS = [
  {
    id: 'PL-2026-8841',
    date: 'October 14, 2026',
    status: 'DELIVERED',
    total: 545,
    subtotal: 545,
    shipping: 0,
    trackingPlaceholder:
      'Placeholder tracking status: Live carrier tracking numbers will appear here once backend fulfillment is connected.',
    shippingAddress: {
      fullName: 'Marcus Vance',
      street: '412 Mercer Street, Suite 4B',
      cityStateZip: 'New York, NY 10013',
      country: 'United States (USA)',
      phone: '+1 (212) 555-0148',
    },
    items: [
      {
        id: 'men-biker-01',
        title: 'Noir Asymmetrical Biker',
        image: '/images/jacket-black-biker.jpg',
        color: 'Obsidian Black',
        size: 'M',
        quantity: 1,
        price: 545,
      },
    ],
  },
  {
    id: 'PL-2026-7920',
    date: 'September 22, 2026',
    status: 'IN TRANSIT',
    total: 510,
    subtotal: 510,
    shipping: 0,
    trackingPlaceholder:
      'Placeholder tracking status: Shipment updates will sync automatically in the backend phase.',
    shippingAddress: {
      fullName: 'Marcus Vance',
      street: '412 Mercer Street, Suite 4B',
      cityStateZip: 'New York, NY 10013',
      country: 'United States (USA)',
      phone: '+1 (212) 555-0148',
    },
    items: [
      {
        id: 'men-bomber-01',
        title: 'Cognac Tailored Bomber',
        image: '/images/jacket-cognac-racer.jpg',
        color: 'Cognac',
        size: 'M',
        quantity: 1,
        price: 510,
      },
    ],
  },
  {
    id: 'PL-2026-6415',
    date: 'August 08, 2026',
    status: 'PROCESSING',
    total: 135,
    subtotal: 135,
    shipping: 0,
    trackingPlaceholder:
      'Placeholder tracking status: Atelier dispatch details will be available once backend orders are active.',
    shippingAddress: {
      fullName: 'Marcus Vance (Studio)',
      street: '8440 Melrose Place, Floor 2',
      cityStateZip: 'Los Angeles, CA 90069',
      country: 'United States (USA)',
      phone: '+1 (310) 555-0192',
    },
    items: [
      {
        id: 'lg-wallet-01',
        title: 'Saddler Bifold Wallet',
        image: '/images/goods-wallet.jpg',
        color: 'Espresso Brown',
        size: 'One Size',
        quantity: 1,
        price: 135,
      },
    ],
  },
];
