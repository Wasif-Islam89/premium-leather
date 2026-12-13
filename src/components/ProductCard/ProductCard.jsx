import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

export default function ProductCard({ product, showAddToBag = false }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <article className="group flex flex-col bg-transparent">
      {/* Studio Product Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE6]">
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 bg-[#141414] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0]">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center bg-white/90 text-[#141414] shadow-sm transition-colors hover:bg-[#141414] hover:text-white"
        >
          <Heart
            className="h-4 w-4"
            strokeWidth={1.6}
            fill={wishlisted ? 'currentColor' : 'none'}
          />
        </button>

        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="editorial-image-zoom h-full w-full object-cover object-center"
          />
        </Link>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between pt-3.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/product/${product.id}`}
              className="font-sans text-[13px] font-medium tracking-wide text-[#141414] transition-colors hover:text-[#6B655E]"
            >
              {product.title}
            </Link>
            <span className="shrink-0 font-sans text-[13px] font-medium text-[#141414]">
              {formatPrice(product.price)}
            </span>
          </div>
          <p className="mt-1 text-[11px] tracking-wide text-[#6B655E]">
            {product.subtitle}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1 text-[11px] text-[#6B655E]">
            <Star className="h-3 w-3 fill-[#141414] text-[#141414]" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
          {product.colors && (
            <div className="flex items-center gap-1.5" aria-label="Available finishes">
              {product.colors.map((hex) => (
                <span
                  key={hex}
                  className="h-2.5 w-2.5 rounded-full border border-black/20"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          )}
        </div>

        {showAddToBag && (
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="mt-3.5 w-full bg-[#141414] py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
          >
            Add to Bag
          </button>
        )}
      </div>
    </article>
  );
}
