/**
 * Leather Goods structured catalog (Handbags, Wallets, Belts, Travel & Duffles, Cardholders).
 * Ready for backend API replacement.
 */

export const LEATHER_GOODS_ITEMS = [
  { label: 'Handbags', slug: 'handbags' },
  { label: 'Wallets', slug: 'wallets' },
  { label: 'Belts', slug: 'belts' },
  { label: 'Travel Bags', slug: 'travel-bags' },
  { label: 'Cardholders', slug: 'cardholders' },
];

export const LEATHER_GOODS_PRODUCTS = [
  {
    id: 'lg-handbag-01',
    title: 'Travertine Top-Handle Bag',
    subtitle: 'Pebbled Calfskin · Obsidian',
    category: 'handbags',
    gender: 'women',
    price: 420,
    badge: 'BESTSELLER',
    rating: 4.9,
    colors: ['#141414'],
    image: '/images/goods-handbag.jpg',
    description:
      'Structured architectural top-handle handbag crafted in pebbled calfskin with suede-lined interior compartments.',
  },
  {
    id: 'lg-handbag-02',
    title: 'Atelier Structured Tote',
    subtitle: 'Full-Grain Calfskin · Black',
    category: 'handbags',
    gender: 'women',
    price: 460,
    badge: 'NEW',
    rating: 4.9,
    colors: ['#141414', '#3B2314'],
    image: '/images/goods-handbag.jpg',
    description:
      'Everyday luxury tote with reinforced rolled handles and discreet magnetic closure.',
  },
  {
    id: 'lg-wallet-01',
    title: 'Saddler Bifold Wallet',
    subtitle: 'Full-Grain Bridle · Espresso',
    category: 'wallets',
    gender: 'men',
    price: 135,
    badge: 'BESTSELLER',
    rating: 4.8,
    colors: ['#3B2314', '#141414'],
    image: '/images/goods-wallet.jpg',
    description:
      'Hand-creased edges and waxed linen stitching with six card slots and full-length billfold.',
  },
  {
    id: 'lg-wallet-02',
    title: 'Noir Slim Billfold Wallet',
    subtitle: 'Smooth Calfskin · Jet Black',
    category: 'wallets',
    gender: 'men',
    price: 125,
    badge: null,
    rating: 4.8,
    colors: ['#141414'],
    image: '/images/goods-wallet.jpg',
    description:
      'Ultra-slim pocket profile crafted from drum-dyed calfskin with tonal edge paint.',
  },
  {
    id: 'lg-belt-01',
    title: 'Solid Brass Bridle Belt',
    subtitle: 'Vegetable-Tanned Hide · Espresso',
    category: 'belts',
    gender: 'men',
    price: 115,
    badge: null,
    rating: 4.9,
    colors: ['#3B2314', '#141414'],
    image: '/images/goods-duffle.jpg',
    description:
      'Heavyweight 3.5mm full-grain leather strap paired with a hand-cast antique brass buckle.',
  },
  {
    id: 'lg-travel-01',
    title: 'Weekender Leather Duffle',
    subtitle: 'Tumbled Cowhide · Charcoal',
    category: 'travel-bags',
    gender: 'men',
    price: 580,
    badge: 'NEW',
    rating: 5.0,
    colors: ['#1A1A1A'],
    image: '/images/goods-duffle.jpg',
    description:
      'Cabin-sized weekender duffle with solid antique brass hardware and detachable shoulder strap.',
  },
  {
    id: 'lg-cardholder-01',
    title: 'Minimalist 4-Slot Cardholder',
    subtitle: 'Pebbled Cowhide · Espresso',
    category: 'cardholders',
    gender: 'men',
    price: 75,
    badge: null,
    rating: 4.8,
    colors: ['#3B2314', '#141414'],
    image: '/images/craft-macro.jpg',
    description:
      'Compact everyday cardholder with central currency sleeve and reinforced corner stitching.',
  },
];
