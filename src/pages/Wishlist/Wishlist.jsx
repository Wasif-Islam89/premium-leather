import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ProductCard from '../../components/ProductCard/ProductCard';

export default function Wishlist() {
  const { wishlist } = useStore();

  return (
    <div className="min-h-screen bg-[#F7F5F0] py-12 text-[#141414] sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6B655E]">
          Saved Selection
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal">Your Wishlist</h1>

        {wishlist.length === 0 ? (
          <div className="mt-10 border border-black/10 bg-white p-12 text-center">
            <Heart className="mx-auto h-8 w-8 text-[#6B655E]" strokeWidth={1.4} />
            <h2 className="mt-4 font-serif text-2xl">Your wishlist is empty</h2>
            <p className="mt-2 text-xs text-[#6B655E]">
              Save your favorite leather jackets and goods while browsing the collection.
            </p>
            <Link
              to="/men-leather"
              className="mt-6 inline-flex items-center gap-2 bg-[#141414] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0]"
            >
              Explore Collection <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} showAddToBag />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
