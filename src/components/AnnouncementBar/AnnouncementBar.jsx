import { useState, useEffect } from 'react';

const OFFERS = [
  'BESPOKE LEATHER CRAFTSMANSHIP  ·  TAILORED TO YOUR EXACT MEASUREMENTS  ·  COMPLIMENTARY US SHIPPING',
  'NEW SEASONAL HIDES AVAILABLE  ·  PAKISTANI TANNERY CRAFT  ·  DESIGNED FOR THE UNITED STATES',
  'CUSTOM SIZES & MADE-TO-MEASURE  ·  FULL-GRAIN COWHIDE & ANILINE LAMBSKIN  ·  100% ARTISAN BUILT',
];

export default function AnnouncementBar() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % OFFERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full overflow-hidden border-b border-white/10 bg-[#050505] py-2 text-[#D6D1C9]">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 text-center">
        <p
          key={activeIndex}
          className="truncate text-[9px] font-medium uppercase tracking-[0.22em] transition-opacity duration-500 sm:text-[10px]"
        >
          {OFFERS[activeIndex]}
        </p>
      </div>
    </div>
  );
}
