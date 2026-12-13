/**
 * Structured navigation & mega-menu categories.
 * Edit, add, or remove categories here without touching component markup.
 */

import { LEATHER_GOODS_ITEMS } from './leatherGoodsCatalog';

export const MEN_LEATHER_CATEGORIES = [
  { label: 'Biker Jackets', slug: 'biker-jackets', description: 'Asymmetrical zips & structured lapels' },
  { label: 'Bomber Jackets', slug: 'bomber-jackets', description: 'Rib-knit cuffs in supple lambskin' },
  { label: 'Cafe Racer Jackets', slug: 'cafe-racer-jackets', description: 'Minimalist snap-collar silhouettes' },
  { label: 'Aviator / Flight Jackets', slug: 'aviator-jackets', description: 'Heritage flight cuts & shearling collars' },
];

export const WOMEN_LEATHER_CATEGORIES = [
  { label: 'Biker Jackets', slug: 'biker-jackets', description: 'Iconic tailored moto silhouettes' },
  { label: 'Cropped Leather Jackets', slug: 'cropped-leather-jackets', description: 'High-waisted proportions & clean lines' },
  { label: 'Bomber Jackets', slug: 'bomber-jackets', description: 'Softly draped lambskin essentials' },
  { label: 'Moto Jackets', slug: 'moto-jackets', description: 'Sculpted seams & brushed hardware' },
  { label: 'Cafe Racer Jackets', slug: 'cafe-racer-jackets', description: 'Sleek collarless minimalism' },
  { label: 'Aviator Jackets', slug: 'aviator-jackets', description: 'Structured flight jackets with warmth' },
  { label: 'Vintage Leather Jackets', slug: 'vintage-leather-jackets', description: 'Heirloom patina & timeless cuts' },
  { label: 'Oversized Leather Jackets', slug: 'oversized-leather-jackets', description: 'Effortless architectural drape' },
  { label: 'Leather Blazers', slug: 'leather-blazers', description: 'Refined day-to-evening tailoring' },
  { label: 'Leather Coats', slug: 'leather-coats', description: 'Belted trenches & statement coats' },
  { label: 'Shearling Jackets', slug: 'shearling-jackets', description: 'Plush shearling-trimmed outerwear' },
  { label: 'Fashion / Urban Jackets', slug: 'fashion-urban-jackets', description: 'Modern runway-inspired statements' },
];

export const NAVBAR_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    to: '/',
    hasDropdown: false,
  },
  {
    id: 'men-leather',
    label: 'Men Leather',
    to: '/men-leather',
    hasDropdown: true,
    dropdownType: 'simple',
    basePath: '/men-leather',
    categories: MEN_LEATHER_CATEGORIES,
  },
  {
    id: 'women-leather',
    label: 'Women Leather',
    to: '/women-leather',
    hasDropdown: true,
    dropdownType: 'simple',
    basePath: '/women-leather',
    categories: WOMEN_LEATHER_CATEGORIES,
  },
  {
    id: 'leather-goods',
    label: 'Leather Goods',
    to: '/leather-goods',
    hasDropdown: true,
    dropdownType: 'simple',
    basePath: '/leather-goods',
    categories: LEATHER_GOODS_ITEMS,
  },
  {
    id: 'custom-jackets',
    label: 'Custom Jackets',
    to: '/custom-jackets',
    hasDropdown: false,
  },
];
