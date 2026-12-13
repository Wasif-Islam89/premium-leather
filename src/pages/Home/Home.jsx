import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../../components/ProductCard/ProductCard';
import {
  HOMEPAGE_JACKETS,
  LEATHER_GOODS_CATEGORIES,
  NEW_ARRIVALS,
} from '../../data/products';

export default function Home() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('');

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus(
      'Preview only: Newsletter sign-up will connect to our mailing service in the backend phase.'
    );
    setNewsletterEmail('');
  }

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-[#0B0B0B] sm:min-h-[84vh]">
        <img
          src="/images/hero-editorial.jpg"
          alt="Luxury men's and women's tailored leather jackets"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/35 to-[#0A0A0A]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/85 via-[#0A0A0A]/30 to-transparent" />

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-24 sm:min-h-[84vh] sm:px-6 sm:pb-20 lg:px-10">
          <div className="max-w-xl">
            <h1 className="font-serif text-4xl font-normal leading-[1.06] tracking-tight text-[#F7F5F0] sm:text-5xl lg:text-[62px]">
              Leather That
              <br />
              Defines Your Style.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D6D1C9] sm:text-[15px]">
              Full-grain hides, architectural tailoring, and heritage tannery craft
              designed for timeless everyday wear.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/men-leather"
                className="inline-flex items-center justify-center bg-[#F7F5F0] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#0A0A0A] transition-colors hover:bg-[#E6D7C3]"
              >
                Shop Now
              </Link>
              <Link
                to="/custom-jackets"
                className="inline-flex items-center justify-center border border-white/40 bg-black/30 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
              >
                Custom Jackets
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LEATHER JACKETS SECTION (Light Ivory #F7F5F0) */}
      <section className="bg-[#F7F5F0] py-16 text-[#141414] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6B655E]">
                Signature Outerwear
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#141414] sm:text-4xl">
                Leather Jackets
              </h2>
            </div>
            <Link
              to="/men-leather"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#141414] transition-colors hover:text-[#6B655E]"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOMEPAGE_JACKETS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. MEN'S & WOMEN'S CURATED EDITORIAL GRID SECTION (Warm Sand #E6D7C3) */}
      <section className="bg-[#E6D7C3] py-16 text-[#141414] sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          {/* Left: Men & Women Collection Details */}
          <div className="lg:col-span-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#5C534A]">
              Curated For Him &amp; Her
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#141414] sm:text-4xl lg:text-[42px]">
              Men&apos;s &amp; Women&apos;s
              <br />
              Collections
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4A433C]">
              From structured men&apos;s moto bikers, cafe racers, and shearling aviators
              to sculpted women&apos;s cropped motos and belted aniline trenches—each piece
              is cut from select full-grain hides for effortless poise.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/men-leather"
                className="inline-flex items-center justify-center bg-[#141414] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
              >
                Shop Men
              </Link>
              <Link
                to="/women-leather"
                className="inline-flex items-center justify-center border border-[#141414] bg-transparent px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F7F5F0]"
              >
                Shop Women
              </Link>
            </div>
          </div>

          {/* Right: 5-Image Asymmetric Lookbook Grid (2 Top, 2 Bottom, 1 Tall Side) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:h-[430px] sm:grid-cols-3 sm:grid-rows-2 sm:gap-3.5 lg:h-[470px]">
              {/* Top-Left */}
              <Link
                to="/men-leather"
                className="group relative aspect-square overflow-hidden bg-[#D9C7B0] sm:aspect-auto"
              >
                <img
                  src="/images/mens-collection.jpg"
                  alt="Men's leather jacket editorial"
                  loading="lazy"
                  className="editorial-image-zoom h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-3.5 pb-3 pt-8">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0]">
                    Men&apos;s Edit
                  </span>
                </div>
              </Link>

              {/* Top-Middle */}
              <Link
                to="/women-leather"
                className="group relative aspect-square overflow-hidden bg-[#D9C7B0] sm:aspect-auto"
              >
                <img
                  src="/images/womens-collection.jpg"
                  alt="Women's leather jacket editorial"
                  loading="lazy"
                  className="editorial-image-zoom h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-3.5 pb-3 pt-8">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0]">
                    Women&apos;s Edit
                  </span>
                </div>
              </Link>

              {/* Tall Right-Side Tile (spans 2 rows on sm+) */}
              <Link
                to="/leather-goods"
                className="group relative col-span-2 aspect-[16/10] overflow-hidden bg-[#D9C7B0] sm:col-span-1 sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:aspect-auto"
              >
                <img
                  src="/images/goods-handbag.jpg"
                  alt="Structured black leather handbag on travertine stone"
                  loading="lazy"
                  className="editorial-image-zoom h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent px-4 pb-3.5 pt-10">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0]">
                    Leather Goods
                  </span>
                </div>
              </Link>

              {/* Bottom-Left */}
              <Link
                to="/men-leather/biker-jackets"
                className="group relative aspect-square overflow-hidden bg-[#EFECE6] sm:aspect-auto"
              >
                <img
                  src="/images/jacket-black-biker.jpg"
                  alt="Black leather biker jacket"
                  loading="lazy"
                  className="editorial-image-zoom h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-3.5 pb-3 pt-8">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0]">
                    Biker Jackets
                  </span>
                </div>
              </Link>

              {/* Bottom-Middle */}
              <Link
                to="/women-leather/cropped-leather-jackets"
                className="group relative aspect-square overflow-hidden bg-[#EFECE6] sm:aspect-auto"
              >
                <img
                  src="/images/jacket-cropped-women.jpg"
                  alt="Cropped women's leather jacket"
                  loading="lazy"
                  className="editorial-image-zoom h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-3.5 pb-3 pt-8">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0]">
                    Cropped Moto
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEATHER GOODS SECTION (Dark Charcoal #181818) */}
      <section className="bg-[#181818] py-16 text-[#F7F5F0] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
                Artisan Accessories
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#F7F5F0] sm:text-4xl">
                Leather Goods
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end sm:text-right">
              <p className="max-w-xs text-xs leading-relaxed text-[#A8A29E]">
                Small-batch travel duffles, structured handbags, and vegetable-tanned
                everyday essentials.
              </p>
              <Link
                to="/leather-goods"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E6D7C3] transition-colors hover:text-[#F7F5F0]"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {LEATHER_GOODS_CATEGORIES.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="group block overflow-hidden bg-[#111111]"
              >
                <div className="aspect-[4/3.6] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="editorial-image-zoom h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
                  <div>
                    <h3 className="font-sans text-sm font-medium tracking-wide text-[#F7F5F0]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-[#8C857E]">{item.subtitle}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#E6D7C3] transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEW ARRIVALS SECTION (Light Ivory #F7F5F0) */}
      <section
        id="new-arrivals"
        className="bg-[#F7F5F0] py-16 text-[#141414] sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6B655E]">
                Seasonal Edit
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#141414] sm:text-4xl">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/search"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#141414] transition-colors hover:text-[#6B655E]"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {NEW_ARRIVALS.map((product) => (
              <ProductCard key={product.id} product={product} showAddToBag />
            ))}
          </div>
        </div>
      </section>

      {/* 7. CRAFTSMANSHIP SECTION (Dark Charcoal #111111) */}
      <section
        id="craftsmanship"
        className="bg-[#111111] py-16 text-[#F7F5F0] sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-6">
            <div className="aspect-[16/11] w-full overflow-hidden bg-[#1D1D1D]">
              <img
                src="/images/craft-macro.jpg"
                alt="Macro detail of full-grain pebbled leather and heavy-gauge stitching"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
              Craftsmanship
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#F7F5F0] sm:text-4xl lg:text-[44px]">
              Made to Be Worn.
              <br />
              Built to Last.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A8A29E]">
              Every jacket is cut from ethically sourced top-grade hides, reinforced with
              high-tensile bonded nylon thread, and fitted with solid YKK Excella metal
              zippers designed to endure decades of wear.
            </p>
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER SECTION (Dark Charcoal #1D1D1D) */}
      <section className="bg-[#1D1D1D] py-16 text-[#F7F5F0] sm:py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
            Newsletter
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-[#F7F5F0] sm:text-4xl">
            Stay in the Loop.
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#A8A29E] sm:text-sm">
            Receive early access to limited-edition hide drops, bespoke commissions, and
            private seasonal releases.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row sm:gap-0"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="w-full border border-white/15 bg-[#121212] px-4 py-3 text-xs text-[#F7F5F0] placeholder-[#78716C] focus:border-[#E6D7C3] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 bg-[#F7F5F0] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#0A0A0A] transition-colors hover:bg-[#E6D7C3]"
            >
              Subscribe
            </button>
          </form>

          {newsletterStatus && (
            <p className="mt-3 text-xs text-[#E6D7C3]">{newsletterStatus}</p>
          )}
        </div>
      </section>
    </div>
  );
}
