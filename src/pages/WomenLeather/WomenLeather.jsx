import { useParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { mockStoreService } from '../../services/mockStoreService';

export default function WomenLeather() {
  const { category } = useParams();
  const activeCategory = category
    ? mockStoreService.getWomenCategoryBySlug(category)
    : null;
  const products = mockStoreService.getWomenProductsByCategory(
    activeCategory ? activeCategory.slug : null
  );

  return (
    <div className="w-full overflow-x-hidden bg-[#F7F5F0] text-[#141414]">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative min-h-[48vh] w-full overflow-hidden bg-[#0B0B0B] text-[#F7F5F0] sm:min-h-[54vh]">
        <img
          src="/images/womens-collection.jpg"
          alt="Women's leather jacket editorial"
          className="absolute inset-0 h-full w-full object-cover object-top opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/55 to-[#0A0A0A]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/30" />

        <div className="relative mx-auto flex min-h-[48vh] max-w-7xl flex-col justify-end px-4 pb-12 pt-20 sm:min-h-[54vh] sm:px-6 sm:pb-16 lg:px-10">
          <div className="max-w-xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
              {activeCategory ? "Women's Leather · Category" : "Women's Outerwear"}
            </p>
            <h1 className="mt-2.5 font-serif text-4xl font-normal uppercase leading-[1.06] tracking-wide text-[#F7F5F0] sm:text-5xl">
              {activeCategory ? (
                activeCategory.title
              ) : (
                <>
                  Women&apos;s Leather
                  <br />
                  Collection
                </>
              )}
            </h1>
            <p className="mt-3.5 max-w-md text-xs leading-relaxed text-[#D6D1C9] sm:text-sm">
              {activeCategory
                ? activeCategory.heroSubtitle
                : 'Sculpted silhouettes cut from butter-soft aniline hides, tailored for effortless poise from day to evening.'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. WOMEN'S LEATHER JACKETS — DIRECT PRODUCTS GRID */}
      <section className="bg-[#F7F5F0] py-14 text-[#141414] sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-3 border-b border-black/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6B655E]">
                Curated Silhouettes
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal uppercase tracking-wide text-[#141414] sm:text-4xl">
                {activeCategory ? activeCategory.title : "Women's Leather Jackets"}
              </h2>
            </div>
            <p className="text-xs text-[#6B655E]">
              {products.length} {products.length === 1 ? 'Product' : 'Products'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} showAddToBag />
            ))}
          </div>
        </div>
      </section>

      {/* 3. CRAFTSMANSHIP / EDITORIAL SECTION (Dark #111111) */}
      <section className="bg-[#111111] py-16 text-[#F7F5F0] sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-6">
            <div className="aspect-[16/11] w-full overflow-hidden bg-[#1D1D1D]">
              <img
                src="/images/craft-macro.jpg"
                alt="Macro detail of full-grain pebbled leather and heavy-gauge zipper"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
              Tailoring &amp; Materiality
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#F7F5F0] sm:text-4xl lg:text-[44px]">
              Cut for Structure.
              <br />
              Finished by Hand.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A8A29E]">
              Every women&apos;s leather jacket is cut from select top-grain hides,
              reinforced with high-tensile bonded stitching, and fitted with solid metal
              hardware engineered to age with distinction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
