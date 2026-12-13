import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import ProductCard from '../../components/ProductCard/ProductCard';
import { mockStoreService } from '../../services/mockStoreService';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [genderFilter, setGenderFilter] = useState('all');

  const results = useMemo(() => {
    const matched = mockStoreService.searchCatalog(query);
    if (genderFilter === 'all') return matched;
    return matched.filter((item) => item.gender === genderFilter);
  }, [query, genderFilter]);

  function handleQueryChange(value) {
    setQuery(value);
    setSearchParams(value.trim() ? { q: value } : {});
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] py-12 text-[#141414] sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6B655E]">
          Catalog Search
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal">Search Collection</h1>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-xl">
            <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B655E]" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search by silhouette, leather type, or colorway..."
              className="w-full border border-black/15 bg-white py-3 pl-10 pr-4 text-xs text-[#141414] placeholder-[#8C857E] focus:border-[#141414] focus:outline-none"
            />
          </div>

          <div className="flex gap-2">
            {['all', 'men', 'women'].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenderFilter(g)}
                className={`px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  genderFilter === g
                    ? 'bg-[#141414] text-[#F7F5F0]'
                    : 'border border-black/15 bg-white text-[#141414]'
                }`}
              >
                {g === 'all' ? 'All' : `${g}'s`}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs text-[#6B655E]">
          Showing {results.length} {results.length === 1 ? 'piece' : 'pieces'}
        </p>

        {results.length === 0 ? (
          <div className="mt-12 border border-black/10 bg-white p-10 text-center">
            <p className="font-serif text-2xl">No matching pieces found</p>
            <p className="mt-2 text-xs text-[#6B655E]">
              Try searching for &ldquo;Biker&rdquo;, &ldquo;Cafe Racer&rdquo;,
              &ldquo;Lambskin&rdquo;, or &ldquo;Trench&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} showAddToBag />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
