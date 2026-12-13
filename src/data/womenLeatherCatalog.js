/**
 * Women Leather structured catalog:
 * 6 categories matching the Women Leather dropdown, with assigned products per category.
 * Ready for backend API replacement.
 */

export const WOMEN_CATEGORIES = [
  {
    slug: 'biker-jackets',
    title: 'Biker Jackets',
    shortLabel: 'Biker',
    count: 2,
    description: 'Iconic tailored moto silhouettes with asymmetric hardware.',
    image: '/images/jacket-cropped-women.jpg',
    heroSubtitle:
      'Sculpted asymmetrical biker jackets crafted from butter-soft aniline lambskin.',
  },
  {
    slug: 'cropped-leather-jackets',
    title: 'Cropped Leather Jackets',
    shortLabel: 'Cropped',
    count: 2,
    description: 'High-waisted proportions & clean architectural lines.',
    image: '/images/womens-collection.jpg',
    heroSubtitle:
      'Elevated cropped silhouettes designed to pair effortlessly with high-rise tailoring.',
  },
  {
    slug: 'bomber-jackets',
    title: 'Bomber Jackets',
    shortLabel: 'Bomber',
    count: 2,
    description: 'Softly draped lambskin essentials with rib-knit trim.',
    image: '/images/jacket-black-bomber.jpg',
    heroSubtitle:
      'Supple nappa lambskin bombers finished with custom merino ribbing and clean welt pockets.',
  },
  {
    slug: 'moto-jackets',
    title: 'Moto Jackets',
    shortLabel: 'Moto',
    count: 2,
    description: 'Sculpted seams, snap collars & brushed metal zips.',
    image: '/images/jacket-black-biker.jpg',
    heroSubtitle:
      'Modern moto outerwear engineered with articulated sleeves and minimalist hardware.',
  },
  {
    slug: 'cafe-racer-jackets',
    title: 'Cafe Racer Jackets',
    shortLabel: 'Cafe Racer',
    count: 1,
    description: 'Sleek collarless minimalism in waxed calfskin.',
    image: '/images/jacket-cognac-racer.jpg',
    heroSubtitle:
      'Streamlined snap-tab collar racers tailored for a refined feminine profile.',
  },
  {
    slug: 'aviator-jackets',
    title: 'Aviator Jackets',
    shortLabel: 'Aviator',
    count: 1,
    description: 'Structured flight jackets & belted longline coats.',
    image: '/images/jacket-trench-coat.jpg',
    heroSubtitle:
      'Heritage flight silhouettes and belted leather outerwear built for warmth and poise.',
  },
];

export const WOMEN_PRODUCTS = [
  // 1. Biker Jackets (2 products)
  {
    id: 'women-biker-01',
    title: 'Atelier Asymmetric Biker',
    subtitle: 'Aniline Lambskin · Jet Black',
    category: 'biker-jackets',
    gender: 'women',
    price: 525,
    badge: 'BESTSELLER',
    rating: 4.9,
    colors: ['#141414', '#3B2314'],
    image: '/images/jacket-cropped-women.jpg',
    description:
      'Tailored asymmetric biker cut from butter-soft lambskin with brushed silver hardware.',
  },
  {
    id: 'women-biker-02',
    title: 'Espresso Heritage Biker',
    subtitle: 'Full-Grain Calfskin · Espresso',
    category: 'biker-jackets',
    gender: 'women',
    price: 550,
    badge: 'NEW',
    rating: 4.8,
    colors: ['#3B2314'],
    image: '/images/jacket-espresso-biker.jpg',
    description:
      'Rich espresso calfskin biker with belted hem and satin cupro lining.',
  },

  // 2. Cropped Leather Jackets (2 products)
  {
    id: 'women-cropped-01',
    title: 'Cropped Sculpted Moto',
    subtitle: 'Nappa Lambskin · Jet Black',
    category: 'cropped-leather-jackets',
    gender: 'women',
    price: 465,
    badge: 'BESTSELLER',
    rating: 4.9,
    colors: ['#141414'],
    image: '/images/jacket-cropped-women.jpg',
    description:
      'Architectural cropped silhouette with tailored waist darts and minimalist silver zips.',
  },
  {
    id: 'women-cropped-02',
    title: 'Noir Studio Cropped Jacket',
    subtitle: 'Supple Lambskin · Obsidian',
    category: 'cropped-leather-jackets',
    gender: 'women',
    price: 480,
    badge: null,
    rating: 4.8,
    colors: ['#141414'],
    image: '/images/womens-collection.jpg',
    description:
      'Clean-lined cropped jacket with structured shoulders and concealed snap closures.',
  },

  // 3. Bomber Jackets (2 products)
  {
    id: 'women-bomber-01',
    title: 'Noir Draped Lambskin Bomber',
    subtitle: 'Aniline Lambskin · Black',
    category: 'bomber-jackets',
    gender: 'women',
    price: 495,
    badge: 'NEW',
    rating: 4.9,
    colors: ['#141414'],
    image: '/images/jacket-black-bomber.jpg',
    description:
      'Effortlessly draped lambskin bomber with soft rib-knit trim and dual welt pockets.',
  },
  {
    id: 'women-bomber-02',
    title: 'Cognac Atelier Bomber',
    subtitle: 'Waxed Lambskin · Cognac',
    category: 'bomber-jackets',
    gender: 'women',
    price: 510,
    badge: null,
    rating: 4.8,
    colors: ['#8B5A2B', '#141414'],
    image: '/images/jacket-cognac-racer.jpg',
    description:
      'Warm cognac bomber jacket tailored with delicate seaming and matte gunmetal hardware.',
  },

  // 4. Moto Jackets (2 products)
  {
    id: 'women-moto-01',
    title: 'Signature Noir Moto',
    subtitle: 'Full-Grain Cowhide · Black',
    category: 'moto-jackets',
    gender: 'women',
    price: 535,
    badge: 'BESTSELLER',
    rating: 4.9,
    colors: ['#141414'],
    image: '/images/jacket-black-biker.jpg',
    description:
      'Contoured moto silhouette with zippered cuffs and quilted shoulder detailing.',
  },
  {
    id: 'women-moto-02',
    title: 'Sialkot Minimalist Moto',
    subtitle: 'Nappa Lambskin · Espresso',
    category: 'moto-jackets',
    gender: 'women',
    price: 520,
    badge: null,
    rating: 4.8,
    colors: ['#3B2314', '#141414'],
    image: '/images/jacket-espresso-biker.jpg',
    description:
      'Softly structured espresso moto jacket finished with antique brass zippers.',
  },

  // 5. Cafe Racer Jackets (1 product)
  {
    id: 'women-racer-01',
    title: 'Cognac Minimalist Cafe Racer',
    subtitle: 'Waxed Calfskin · Cognac',
    category: 'cafe-racer-jackets',
    gender: 'women',
    price: 475,
    badge: null,
    rating: 4.8,
    colors: ['#7C4724', '#141414'],
    image: '/images/jacket-cognac-racer.jpg',
    description:
      'Clean collarless racer tailored for a sleek, body-skimming profile.',
  },

  // 6. Aviator Jackets (1 product)
  {
    id: 'women-aviator-01',
    title: 'Belted Espresso Aviator Coat',
    subtitle: 'Aniline Lambskin · Espresso',
    category: 'aviator-jackets',
    gender: 'women',
    price: 790,
    badge: 'LIMITED',
    rating: 5.0,
    colors: ['#2C1B12', '#141414'],
    image: '/images/jacket-trench-coat.jpg',
    description:
      'Longline belted flight trench tailored in supple espresso lambskin with storm flap.',
  },
];
