/**
 * Frontend-only service abstraction.
 * Ready to be swapped for real REST/GraphQL endpoints in the backend phase.
 */

import { FULL_CATALOG, HOMEPAGE_JACKETS, NEW_ARRIVALS } from '../data/products';
import { MEN_CATEGORIES, MEN_PRODUCTS } from '../data/menLeatherCatalog';
import { WOMEN_CATEGORIES, WOMEN_PRODUCTS } from '../data/womenLeatherCatalog';
import {
  LEATHER_GOODS_ITEMS,
  LEATHER_GOODS_PRODUCTS,
} from '../data/leatherGoodsCatalog';
import { formatCategoryTitle } from '../utils/formatters';

const COLOR_NAME_MAP = {
  '#141414': 'Obsidian Black',
  '#1A1A1A': 'Charcoal Black',
  '#2C1B12': 'Dark Espresso',
  '#3B2314': 'Espresso Brown',
  '#7C4724': 'Cognac Tan',
  '#8B5A2B': 'Cognac',
};

function enrichProductDetails(product) {
  if (!product) return null;

  const isWomen = product.gender === 'women';
  const editorialImage = isWomen
    ? '/images/womens-collection.jpg'
    : '/images/mens-collection.jpg';

  const colorOptions = (product.colors || ['#141414']).map((hex) => ({
    hex,
    name: COLOR_NAME_MAP[hex.toUpperCase()] || COLOR_NAME_MAP[hex] || 'Classic Finish',
  }));

  return {
    ...product,
    sku: product.sku || `PL-${product.id.toUpperCase()}`,
    categoryLabel: formatCategoryTitle(product.category || 'leather-jackets'),
    colorOptions,
    sizes: product.sizes || ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    gallery: product.gallery || [
      { label: 'Front View', src: product.image },
      { label: 'Back View', src: product.image },
      { label: 'Side View', src: editorialImage },
      { label: 'Leather Texture', src: '/images/craft-macro.jpg' },
      { label: 'Full Editorial', src: editorialImage },
    ],
    materials:
      product.materials ||
      'Crafted from select top-grain hide with breathable interior lining and solid metal hardware. Material specifications can be updated per SKU.',
    fitNotes:
      product.fitNotes ||
      'Tailored silhouette designed for comfortable layering. True to standard sizing; select Custom Measurements for a made-to-measure fit.',
    detailsList: product.detailsList || [
      'Full-length front metal zipper closure',
      'Two exterior zippered hand pockets & interior chest pocket',
      'Reinforced seam stitching throughout stress points',
      'Breathable woven interior lining',
    ],
    careInstructions:
      product.careInstructions ||
      'Spot clean with a soft, dry cloth. Keep away from direct heat and prolonged moisture. Use a pH-balanced leather conditioner sparingly.',
    shippingNote:
      product.shippingNote ||
      'Placeholder shipping & returns policy: Final delivery timeframes, international duties, and return windows will be configured with backend fulfillment.',
  };
}

export const mockStoreService = {
  getHomepageJackets() {
    return HOMEPAGE_JACKETS;
  },

  getNewArrivals() {
    return NEW_ARRIVALS;
  },

  getMenCategories() {
    return MEN_CATEGORIES;
  },

  getMenCategoryBySlug(slug) {
    return MEN_CATEGORIES.find((cat) => cat.slug === slug) || null;
  },

  getMenProductsByCategory(categorySlug) {
    if (!categorySlug) return MEN_PRODUCTS;
    return MEN_PRODUCTS.filter((item) => item.category === categorySlug);
  },

  getWomenCategories() {
    return WOMEN_CATEGORIES;
  },

  getWomenCategoryBySlug(slug) {
    return WOMEN_CATEGORIES.find((cat) => cat.slug === slug) || null;
  },

  getWomenProductsByCategory(categorySlug) {
    if (!categorySlug) return WOMEN_PRODUCTS;
    return WOMEN_PRODUCTS.filter((item) => item.category === categorySlug);
  },

  getLeatherGoodsCategoryBySlug(slug) {
    return LEATHER_GOODS_ITEMS.find((cat) => cat.slug === slug) || null;
  },

  getLeatherGoodsByCategory(categorySlug) {
    if (!categorySlug) return LEATHER_GOODS_PRODUCTS;
    return LEATHER_GOODS_PRODUCTS.filter((item) => item.category === categorySlug);
  },

  getAllProducts() {
    const map = new Map();
    [
      ...MEN_PRODUCTS,
      ...WOMEN_PRODUCTS,
      ...LEATHER_GOODS_PRODUCTS,
      ...HOMEPAGE_JACKETS,
      ...NEW_ARRIVALS,
      ...FULL_CATALOG,
    ].forEach((item) => {
      if (!map.has(item.id)) map.set(item.id, item);
    });
    return Array.from(map.values());
  },

  getProductById(id) {
    const found = this.getAllProducts().find((item) => item.id === id);
    return enrichProductDetails(found || MEN_PRODUCTS[0]);
  },

  getRelatedProducts(product, limit = 3) {
    if (!product) return [];
    const pool =
      product.gender === 'women' ? WOMEN_PRODUCTS : MEN_PRODUCTS;
    return pool.filter((item) => item.id !== product.id).slice(0, limit);
  },

  getCollection({ gender, categorySlug }) {
    if (gender === 'men') {
      return this.getMenProductsByCategory(categorySlug);
    }
    if (gender === 'women') {
      return this.getWomenProductsByCategory(categorySlug);
    }
    return FULL_CATALOG.filter((item) => {
      const matchesGender = !gender || item.gender === gender;
      const matchesCategory = !categorySlug || item.category === categorySlug;
      return matchesGender && matchesCategory;
    });
  },

  searchCatalog(query) {
    const q = query.trim().toLowerCase();
    const combined = [...MEN_PRODUCTS, ...WOMEN_PRODUCTS, ...LEATHER_GOODS_PRODUCTS];
    if (!q) return combined;
    return combined.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.gender.toLowerCase().includes(q)
    );
  },
};
