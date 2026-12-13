import { Link, useParams } from 'react-router-dom';
import ProductCard from '../ProductCard/ProductCard';
import { mockStoreService } from '../../services/mockStoreService';
import { formatCategoryTitle } from '../../utils/formatters';

export default function CollectionView({
  gender,
  title,
  subtitle,
  bannerImage,
  basePath,
  categories,
}) {
  const { category } = useParams();
  const products = mockStoreService.getCollection({
    gender,
    categorySlug: category || null,
  });

  const displayProducts =
    products.length > 0
      ? products
      : mockStoreService.getCollection({ gender, categorySlug: null });

  const activeCategoryLabel = category ? formatCategoryTitle(category) : `All ${title}`;

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141414]">
      {/* Editorial Collection Header */}
      <section className="relative bg-[#111111] py-16 text-[#F7F5F0] sm:py-20">
        <img
          src={bannerImage}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
            {title}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal sm:text-5xl">
            {activeCategoryLabel}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C7C1B8]">
            {subtitle}
          </p>
        </div>
      </section>

      {/* Category Filter Strip */}
      <div className="border-b border-black/10 bg-[#EFECE6]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-4 sm:px-6 lg:px-10">
          <Link
            to={basePath}
            className={`shrink-0 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
              !category
                ? 'bg-[#141414] text-[#F7F5F0]'
                : 'bg-white/70 text-[#141414] hover:bg-white'
            }`}
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`${basePath}/${cat.slug}`}
              className={`shrink-0 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                category === cat.slug
                  ? 'bg-[#141414] text-[#F7F5F0]'
                  : 'bg-white/70 text-[#141414] hover:bg-white'
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        {category && products.length === 0 && (
          <div className="mb-8 border border-black/10 bg-[#EFECE6] px-5 py-4 text-xs text-[#4A433C]">
            Showing featured {title.toLowerCase()} pieces while{' '}
            <strong>{activeCategoryLabel}</strong> catalog items are being finalized.
            You can also commission this exact style in our{' '}
            <Link
              to={`/custom-jackets?gender=${gender}&style=${encodeURIComponent(
                activeCategoryLabel
              )}`}
              className="underline"
            >
              Custom Leather Jackets Studio
            </Link>
            .
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} showAddToBag />
          ))}
        </div>
      </section>
    </div>
  );
}
