import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { NAVBAR_ITEMS } from '../../data/navigation';
import { useStore } from '../../context/StoreContext';

export default function Navbar() {
  const { cartCount, wishlist } = useStore();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const q = searchInput.trim();
    setSearchOpen(false);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  }

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0B]/95 text-[#F7F5F0] backdrop-blur-md"
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:gap-8 lg:px-10">
        {/* Mobile menu button */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center text-[#F7F5F0] transition-colors hover:text-[#E6D7C3]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Brand Wordmark */}
        <Link
          to="/"
          className="shrink-0 whitespace-nowrap font-serif text-base font-medium uppercase tracking-[0.18em] text-[#F7F5F0] sm:text-lg xl:text-xl xl:tracking-[0.22em]"
        >
          PREMIUM LEATHER
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 lg:mx-6 lg:flex xl:mx-10 xl:gap-8"
        >
          {NAVBAR_ITEMS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.id}
                onMouseEnter={() => setActiveDropdown(item.id)}
                className="relative flex shrink-0 items-center gap-1 py-5"
              >
                <Link
                  to={item.to}
                  onClick={() => setActiveDropdown(null)}
                  className={`whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.12em] transition-colors xl:text-[11px] xl:tracking-[0.16em] ${
                    activeDropdown === item.id || location.pathname.startsWith(item.basePath)
                      ? 'text-[#E6D7C3]'
                      : 'text-[#E5E2DC] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    setActiveDropdown((prev) => (prev === item.id ? null : item.id))
                  }
                  aria-label={`Toggle ${item.label} categories`}
                  aria-expanded={activeDropdown === item.id}
                  className={`inline-flex items-center justify-center p-0.5 transition-colors ${
                    activeDropdown === item.id || location.pathname.startsWith(item.basePath)
                      ? 'text-[#E6D7C3]'
                      : 'text-[#E5E2DC] hover:text-white'
                  }`}
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      activeDropdown === item.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Simple Vertical Dropdown */}
                {activeDropdown === item.id && (
                  <div
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="absolute left-0 top-full z-50 min-w-[220px] border border-white/10 bg-[#0B0B0B] py-2 shadow-2xl"
                  >
                    {item.categories.slice(0, 6).map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`${item.basePath}/${cat.slug}`}
                        onClick={() => setActiveDropdown(null)}
                        className="block whitespace-nowrap px-5 py-2.5 text-xs tracking-wide text-[#E5E2DC] transition-colors hover:bg-[#161616] hover:text-[#E6D7C3]"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={item.id}
                to={item.to}
                onMouseEnter={() => setActiveDropdown(null)}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.12em] transition-colors xl:text-[11px] xl:tracking-[0.16em] ${
                    isActive ? 'text-[#E6D7C3]' : 'text-[#E5E2DC] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Functional Utility Icons */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search catalog"
            className="inline-flex h-10 w-10 items-center justify-center text-[#E5E2DC] transition-colors hover:text-[#E6D7C3]"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>

          <Link
            to="/account"
            aria-label="Account profile"
            className="inline-flex h-10 w-10 items-center justify-center text-[#E5E2DC] transition-colors hover:text-[#E6D7C3]"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </Link>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center text-[#E5E2DC] transition-colors hover:text-[#E6D7C3]"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
            {wishlist.length > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E6D7C3] px-1 text-[9px] font-semibold text-[#0A0A0A]">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center text-[#E5E2DC] transition-colors hover:text-[#E6D7C3]"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E6D7C3] px-1 text-[9px] font-semibold text-[#0A0A0A]">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Search Bar Drawer */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-[#111111] px-4 py-4 sm:px-6 lg:px-10">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-3xl items-center gap-3"
          >
            <Search className="h-4 w-4 text-[#A8A29E]" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search biker jackets, cafe racers, shearling, trench coats..."
              autoFocus
              className="w-full bg-transparent py-1.5 text-sm text-[#F7F5F0] placeholder-[#78716C] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#F7F5F0] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#E6D7C3]"
            >
              Search <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-[#0D0D0D] px-5 py-6 lg:hidden">
          <nav className="flex flex-col space-y-2">
            {NAVBAR_ITEMS.map((item) => {
              if (!item.hasDropdown) {
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-white/10 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F5F0]"
                  >
                    {item.label}
                  </Link>
                );
              }

              const isExpanded = mobileExpanded === item.id;
              return (
                <div key={item.id} className="border-b border-white/10">
                  <div className="flex w-full items-center justify-between py-3.5">
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="text-xs font-medium uppercase tracking-[0.2em] text-[#F7F5F0]"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(isExpanded ? null : item.id)}
                      aria-label={`Expand ${item.label} categories`}
                      aria-expanded={isExpanded}
                      className="inline-flex h-8 w-8 items-center justify-center text-[#E6D7C3]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="pb-4 pl-3">
                      <Link
                        to={item.basePath}
                        onClick={() => setMobileOpen(false)}
                        className="mb-2 block py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6D7C3]"
                      >
                        All {item.label}
                      </Link>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                        {item.categories.slice(0, 6).map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`${item.basePath}/${cat.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="py-1.5 text-xs text-[#C7C1B8] hover:text-white"
                          >
                            {cat.label}
                          </Link>
                        ))}
                      </div>
                      <Link
                        to={`/custom-jackets?gender=${
                          item.id === 'men-leather' ? 'men' : 'women'
                        }`}
                        onClick={() => setMobileOpen(false)}
                        className="mt-3 inline-flex items-center gap-2 border border-[#E6D7C3]/40 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#E6D7C3]"
                      >
                        Custom Leather Jackets <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to="/custom-jackets"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 bg-[#E6D7C3] px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#0A0A0A]"
            >
              Custom Leather Jackets <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
