/**
 * Men Leather structured catalog:
 * Exactly 4 categories, 10 products total (3 + 3 + 2 + 2).
 * Ready for backend API replacement.
 */

export const MEN_CATEGORIES = [
  {
    slug: 'biker-jackets',
    title: 'Biker Jackets',
    shortLabel: 'Biker',
    count: 3,
    description: 'Asymmetrical hardware, notched lapels & structured shoulders.',
    image: '/images/jacket-black-biker.jpg',
    heroSubtitle:
      'Iconic asymmetrical moto silhouettes cut from heavyweight 1.2mm full-grain cowhide.',
  },
  {
    slug: 'bomber-jackets',
    title: 'Bomber Jackets',
    shortLabel: 'Bomber',
    count: 3,
    description: 'Clean rib-knit cuffs & supple drum-dyed lambskin.',
    image: '/images/jacket-black-bomber.jpg',
    heroSubtitle:
      'Refined flight-inspired bombers tailored with custom merino ribbing and matte hardware.',
  },
  {
    slug: 'cafe-racer-jackets',
    title: 'Cafe Racer Jackets',
    shortLabel: 'Cafe Racer',
    count: 2,
    description: 'Minimalist snap-tab collars & streamlined zip fronts.',
    image: '/images/jacket-cognac-racer.jpg',
    heroSubtitle:
      'Streamlined heritage racing jackets with minimal seaming and waxed calfskin patina.',
  },
  {
    slug: 'aviator-jackets',
    title: 'Aviator / Flight Jackets',
    shortLabel: 'Aviator',
    count: 2,
    description: 'Shearling-lined collars & heritage utility pockets.',
    image: '/images/jacket-trench-coat.jpg',
    heroSubtitle:
      'Cold-weather flight outerwear pairing distressed hides with plush merino shearling.',
  },
];

export const MEN_PRODUCTS = [
  // 1. Biker Jackets (3 products)
  {
    id: 'men-biker-01',
    title: 'Noir Asymmetrical Biker',
    subtitle: 'Full-Grain Cowhide · Obsidian',
    category: 'biker-jackets',
    gender: 'men',
    price: 545,
    badge: 'BESTSELLER',
    rating: 4.9,
    colors: ['#141414', '#3B2314'],
    image: '/images/jacket-black-biker.jpg',
    description:
      'Signature asymmetrical zip biker crafted in 1.2mm drum-dyed cowhide with brushed silver hardware.',
  },
  {
    id: 'men-biker-02',
    title: 'Espresso Moto Biker',
    subtitle: 'Vintage Calfskin · Espresso',
    category: 'biker-jackets',
    gender: 'men',
    price: 575,
    badge: null,
    rating: 4.8,
    colors: ['#3B2314', '#141414'],
    image: '/images/jacket-espresso-biker.jpg',
    description:
      'Hand-burnished espresso moto jacket with quilted shoulder panels and cupro satin lining.',
  },
  {
    id: 'men-biker-03',
    title: 'Atelier Brando Leather Jacket',
    subtitle: 'Pebbled Cowhide · Jet Black',
    category: 'biker-jackets',
    gender: 'men',
    price: 595,
    badge: 'NEW',
    rating: 5.0,
    colors: ['#141414'],
    image: '/images/jacket-black-biker.jpg',
    description:
      'Heavyweight belted biker silhouette with snap-down lapels and solid YKK Excella zippers.',
  },

  // 2. Bomber Jackets (3 products)
  {
    id: 'men-bomber-01',
    title: 'Cognac Tailored Bomber',
    subtitle: 'Aniline Lambskin · Cognac',
    category: 'bomber-jackets',
    gender: 'men',
    price: 510,
    badge: 'BESTSELLER',
    rating: 4.9,
    colors: ['#8B5A2B', '#141414'],
    image: '/images/jacket-cognac-racer.jpg',
    description:
      'Supple cognac lambskin bomber finished with tonal merino rib-knit collar, cuffs, and hem.',
  },
  {
    id: 'men-bomber-02',
    title: 'Noir Lambskin Bomber',
    subtitle: 'Nappa Lambskin · Obsidian',
    category: 'bomber-jackets',
    gender: 'men',
    price: 495,
    badge: null,
    rating: 4.8,
    colors: ['#141414'],
    image: '/images/jacket-black-bomber.jpg',
    description:
      'Clean-lined minimalist bomber with concealed welt pockets and matte gunmetal two-way zip.',
  },
  {
    id: 'men-bomber-03',
    title: 'Heritage Espresso Bomber',
    subtitle: 'Waxed Calfskin · Dark Brown',
    category: 'bomber-jackets',
    gender: 'men',
    price: 530,
    badge: 'NEW',
    rating: 4.9,
    colors: ['#3B2314'],
    image: '/images/mens-collection.jpg',
    description:
      'Structured everyday bomber jacket with tailored sleeves and soft brushed cotton lining.',
  },

  // 3. Cafe Racer Jackets (2 products)
  {
    id: 'men-racer-01',
    title: 'Sialkot Heritage Cafe Racer',
    subtitle: 'Waxed Calfskin · Cognac',
    category: 'cafe-racer-jackets',
    gender: 'men',
    price: 495,
    badge: 'BESTSELLER',
    rating: 4.9,
    colors: ['#7C4724', '#141414'],
    image: '/images/jacket-cognac-racer.jpg',
    description:
      'Classic snap-tab collar cafe racer in hand-waxed calfskin that builds a rich patina.',
  },
  {
    id: 'men-racer-02',
    title: 'Noir Minimalist Cafe Racer',
    subtitle: 'Full-Grain Lambskin · Black',
    category: 'cafe-racer-jackets',
    gender: 'men',
    price: 485,
    badge: null,
    rating: 4.8,
    colors: ['#141414'],
    image: '/images/jacket-black-biker.jpg',
    description:
      'Sleek collarless silhouette with zippered chest pocket and articulated riding sleeves.',
  },

  // 4. Aviator / Flight Jackets (2 products)
  {
    id: 'men-aviator-01',
    title: 'Espresso Shearling Aviator',
    subtitle: 'Distressed Cowhide · Espresso',
    category: 'aviator-jackets',
    gender: 'men',
    price: 695,
    badge: 'HERITAGE',
    rating: 5.0,
    colors: ['#3B2314', '#141414'],
    image: '/images/jacket-trench-coat.jpg',
    description:
      'Mid-century flight jacket featuring a detachable merino shearling collar and dual storm pockets.',
  },
  {
    id: 'men-aviator-02',
    title: 'Noir Flight Deck Aviator',
    subtitle: 'Full-Grain Cowhide · Jet Black',
    category: 'aviator-jackets',
    gender: 'men',
    price: 660,
    badge: null,
    rating: 4.9,
    colors: ['#141414'],
    image: '/images/mens-collection.jpg',
    description:
      'Insulated flight aviator with shearling trim, heavy rib-knit cuffs, and utility sleeve pocket.',
  },
];
