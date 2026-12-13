import { useParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { mockStoreService } from '../../services/mockStoreService';

export default function LeatherGoods() {
  const { category } = useParams();
  const activeCategory = category
    ? mockStoreService.getLeatherGoodsCategoryBySlug(category)
    : null;
  const products = mockStoreService.getLeatherGoodsByCategory(
    activeCategory ? activeCategory.slug : null
  );

  return (
    <div className="w-full overflow-x-hidden bg-[#F7F5F0] text-[#141414]">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative min-h-[44vh] w-full overflow-hidden bg-[#0B0B0B] text-[#F7F5F0] sm:min-h-[50vh]">
        <img
          src="/images/goods-duffle.jpg"
          alt="Artisan leather goods editorial"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/60 to-[#0A0A0A]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/30" />

        <div className="relative mx-auto flex min-h-[44vh] max-w-7xl flex-col justify-end px-4 pb-12 pt-20 sm:min-h-[50vh] sm:px-6 sm:pb-16 lg:px-10">
          <div className="max-w-xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
              {activeCategory ? 'Leather Goods · Category' : 'Artisan Accessories'}
            </p>
            <h1 className="mt-2.5 font-serif text-4xl font-normal uppercase leading-[1.06] tracking-wide text-[#F7F5F0] sm:text-5xl">
              {activeCategory ? activeCategory.label : 'Leather Goods'}
            </h1>
            <p className="mt-3.5 max-w-md text-xs leading-relaxed text-[#D6D1C9] sm:text-sm">
              Structured handbags, vegetable-tanned wallets, solid brass bridle belts,
              and cabin-ready travel duffles crafted from full-grain hides.
            </p>
          </div>
        </div>
      </section>

      {/* 2. LEATHER GOODS — DIRECT PRODUCTS GRID */}
      <section className="bg-[#F7F5F0] py-14 text-[#141414] sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-3 border-b border-black/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6B655E]">
                Small-Batch Craft
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal uppercase tracking-wide text-[#141414] sm:text-4xl">
                {activeCategory ? activeCategory.label : 'All Leather Goods'}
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
    </div>
  );
}
