import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Heart,
  Minus,
  Plus,
  Ruler,
  ChevronDown,
  Sparkles,
  X,
  ArrowRight,
} from 'lucide-react';
import { mockStoreService } from '../../services/mockStoreService';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import ProductCard from '../../components/ProductCard/ProductCard';

const SIZE_CHART_ROWS = [
  { size: 'XS', chest: '34–36"', waist: '28–30"', shoulder: '16.5"', sleeve: '24.0"' },
  { size: 'S', chest: '36–38"', waist: '30–32"', shoulder: '17.2"', sleeve: '24.5"' },
  { size: 'M', chest: '38–40"', waist: '32–34"', shoulder: '18.0"', sleeve: '25.0"' },
  { size: 'L', chest: '41–43"', waist: '35–37"', shoulder: '18.8"', sleeve: '25.5"' },
  { size: 'XL', chest: '44–46"', waist: '38–40"', shoulder: '19.5"', sleeve: '26.0"' },
  { size: 'XXL', chest: '47–49"', waist: '41–43"', shoulder: '20.2"', sleeve: '26.5"' },
];

export default function ProductDetails() {
  const { id } = useParams();
  const product = mockStoreService.getProductById(id);
  const relatedProducts = mockStoreService.getRelatedProducts(product, 3);
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product?.colorOptions[0]?.name || ''
  );
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState('description');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Reset selections when navigating between products
  const productId = product?.id;
  const defaultColorName = product?.colorOptions[0]?.name || '';
  useEffect(() => {
    setSelectedImageIndex(0);
    setSelectedColor(defaultColorName);
    setSelectedSize('M');
    setQuantity(1);
    setOpenSection('description');
  }, [productId, defaultColorName]);

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);
  const activeImage = product.gallery[selectedImageIndex] || product.gallery[0];
  const collectionPath = product.gender === 'women' ? '/women-leather' : '/men-leather';
  const collectionLabel = product.gender === 'women' ? 'Women Leather' : 'Men Leather';

  function handleAddToBag() {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product, selectedSize);
    }
  }

  const accordionItems = [
    {
      id: 'description',
      title: 'Product Description',
      content: <p>{product.description}</p>,
    },
    {
      id: 'materials',
      title: 'Leather & Materials',
      content: <p>{product.materials}</p>,
    },
    {
      id: 'fit',
      title: 'Fit & Sizing',
      content: <p>{product.fitNotes}</p>,
    },
    {
      id: 'details',
      title: 'Product Details',
      content: (
        <ul className="list-disc space-y-1.5 pl-4">
          {product.detailsList.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'care',
      title: 'Care Instructions',
      content: <p>{product.careInstructions}</p>,
    },
    {
      id: 'shipping',
      title: 'Shipping & Returns',
      content: <p>{product.shippingNote}</p>,
    },
  ];

  return (
    <div className="w-full overflow-x-hidden bg-[#F7F5F0] text-[#141414]">
      {/* Breadcrumb */}
      <div className="border-b border-black/10 bg-[#F7F5F0]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-[10px] uppercase tracking-[0.18em] text-[#6B655E] sm:px-6 lg:px-10">
          <Link to="/" className="hover:text-[#141414]">
            Home
          </Link>
          <span>/</span>
          <Link to={collectionPath} className="hover:text-[#141414]">
            {collectionLabel}
          </Link>
          <span>/</span>
          <Link
            to={`${collectionPath}/${product.category}`}
            className="hover:text-[#141414]"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#141414]">{product.title}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10 lg:py-14">
        {/* LEFT: PRODUCT IMAGE GALLERY */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE6]">
            {product.badge && (
              <span className="absolute left-4 top-4 z-10 bg-[#141414] px-3 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0]">
                {product.badge}
              </span>
            )}
            <span className="absolute bottom-4 left-4 z-10 bg-black/75 px-3 py-1 text-[9px] uppercase tracking-[0.18em] text-[#F7F5F0] backdrop-blur-sm">
              {activeImage.label}
            </span>
            <img
              src={activeImage.src}
              alt={`${product.title} — ${activeImage.label}`}
              className="h-full w-full object-cover object-center transition-opacity duration-300"
            />
          </div>

          {/* Gallery Thumbnails */}
          <div className="mt-4 grid grid-cols-5 gap-2.5 sm:gap-3">
            {product.gallery.map((img, idx) => {
              const isSelected = idx === selectedImageIndex;
              return (
                <button
                  key={img.label}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  aria-label={`View ${img.label}`}
                  className={`group relative aspect-[4/5] overflow-hidden bg-[#EFECE6] transition-all ${
                    isSelected
                      ? 'ring-2 ring-[#141414] ring-offset-2 ring-offset-[#F7F5F0]'
                      : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-black/65 py-1 text-center text-[8px] uppercase tracking-[0.14em] text-white opacity-0 transition-opacity group-hover:opacity-100 sm:text-[9px]">
                    {img.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: PRODUCT INFORMATION & ACTIONS */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B655E]">
              <span>{product.categoryLabel}</span>
              <span>SKU: {product.sku}</span>
            </div>

            <h1 className="mt-2.5 font-serif text-3xl font-normal leading-tight text-[#141414] sm:text-4xl">
              {product.title}
            </h1>

            <p className="mt-3 font-sans text-xl font-medium tracking-wide text-[#141414]">
              {formatPrice(product.price)}
            </p>

            <p className="mt-4 text-xs leading-relaxed text-[#4A433C] sm:text-sm">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mt-7 border-t border-black/10 pt-6">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em]">
                <span className="text-[#6B655E]">Color</span>
                <span className="font-medium text-[#141414]">{selectedColor}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {product.colorOptions.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-label={`Select color ${c.name}`}
                      title={c.name}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                        active
                          ? 'border-[#141414] ring-2 ring-[#141414] ring-offset-2 ring-offset-[#F7F5F0]'
                          : 'border-black/20 hover:border-black/60'
                      }`}
                    >
                      <span
                        className="h-6 w-6 rounded-full"
                        style={{ backgroundColor: c.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection & Size Guide */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em]">
                <span className="text-[#6B655E]">Select Size</span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 font-medium text-[#141414] underline underline-offset-4 hover:text-[#6B655E]"
                >
                  <Ruler className="h-3.5 w-3.5" /> Size Guide
                </button>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {product.sizes.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? 'bg-[#141414] text-[#F7F5F0]'
                          : 'border border-black/15 bg-white text-[#141414] hover:border-black/50'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {/* Custom Size Link */}
              <div className="mt-3.5 flex items-center justify-between border border-black/10 bg-[#EFECE6] px-4 py-2.5">
                <div className="flex items-center gap-2 text-[11px] text-[#4A433C]">
                  <Sparkles className="h-3.5 w-3.5 text-[#8B5A2B]" />
                  <span>Need a Custom Size?</span>
                </div>
                <Link
                  to={`/custom-jackets?gender=${product.gender}&style=${encodeURIComponent(
                    product.categoryLabel
                  )}`}
                  className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#141414] underline underline-offset-4 hover:text-[#6B655E]"
                >
                  Custom Studio <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Quantity & Shopping Actions */}
            <div className="mt-6 space-y-3">
              <div className="flex items-stretch gap-3">
                {/* Quantity Selector */}
                <div className="flex items-center border border-black/20 bg-white">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-12 w-10 items-center justify-center text-[#141414] hover:bg-[#EFECE6]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-9 text-center text-xs font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-12 w-10 items-center justify-center text-[#141414] hover:bg-[#EFECE6]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* ADD TO BAG */}
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="flex-1 bg-[#141414] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
                >
                  Add to Bag
                </button>
              </div>

              {/* Add to Wishlist */}
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`flex w-full items-center justify-center gap-2 border py-3 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  wishlisted
                    ? 'border-[#141414] bg-[#EFECE6] text-[#141414]'
                    : 'border-black/20 bg-white text-[#141414] hover:border-[#141414]'
                }`}
              >
                <Heart
                  className="h-4 w-4"
                  strokeWidth={1.6}
                  fill={wishlisted ? 'currentColor' : 'none'}
                />
                <span>{wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Expandable Accordion Product Details */}
            <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
              {accordionItems.map((sec) => {
                const isOpen = openSection === sec.id;
                return (
                  <div key={sec.id}>
                    <button
                      type="button"
                      onClick={() => setOpenSection(isOpen ? null : sec.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left text-[11px] font-medium uppercase tracking-[0.18em] text-[#141414]"
                    >
                      <span>{sec.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#6B655E] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-4 text-xs leading-relaxed text-[#4A433C]">
                        {sec.content}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS: YOU MAY ALSO LIKE */}
      <section className="bg-[#F7F5F0] py-16 text-[#141414] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6B655E]">
                Curated Recommendations
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal uppercase tracking-wide text-[#141414] sm:text-4xl">
                You May Also Like
              </h2>
            </div>
            <Link
              to={collectionPath}
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#141414] hover:text-[#6B655E]"
            >
              View Collection <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} showAddToBag />
            ))}
          </div>
        </div>
      </section>

      {/* SIZE GUIDE MODAL */}
      {sizeGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Size Guide"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-[#F7F5F0] p-6 text-[#141414] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-black/10 pb-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#6B655E]">
                  Garment Measurements (Placeholder)
                </p>
                <h3 className="mt-1 font-serif text-2xl font-normal">
                  Leather Jacket Size Guide
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="p-1 text-[#6B655E] hover:text-[#141414]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-black/15 text-[10px] uppercase tracking-[0.16em] text-[#6B655E]">
                    <th className="py-2.5 pr-4">Size</th>
                    <th className="py-2.5 pr-4">Chest</th>
                    <th className="py-2.5 pr-4">Waist</th>
                    <th className="py-2.5 pr-4">Shoulders</th>
                    <th className="py-2.5">Sleeve</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {SIZE_CHART_ROWS.map((row) => (
                    <tr key={row.size}>
                      <td className="py-2.5 pr-4 font-medium">{row.size}</td>
                      <td className="py-2.5 pr-4 text-[#4A433C]">{row.chest}</td>
                      <td className="py-2.5 pr-4 text-[#4A433C]">{row.waist}</td>
                      <td className="py-2.5 pr-4 text-[#4A433C]">{row.shoulder}</td>
                      <td className="py-2.5 text-[#4A433C]">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-black/10 pt-4 sm:flex-row sm:items-center">
              <p className="text-[11px] text-[#6B655E]">
                Between sizes or prefer a tailored fit?
              </p>
              <Link
                to={`/custom-jackets?gender=${product.gender}`}
                onClick={() => setSizeGuideOpen(false)}
                className="bg-[#141414] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0]"
              >
                Configure Custom Size
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
