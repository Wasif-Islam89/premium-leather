import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Info } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

export default function Cart() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, clearCart } =
    useStore();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F5F0] py-12 text-[#141414] sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6B655E]">
          Shopping Bag
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal">Your Bag</h1>

        {cart.length === 0 ? (
          <div className="mt-10 border border-black/10 bg-white p-12 text-center">
            <ShoppingBag className="mx-auto h-8 w-8 text-[#6B655E]" strokeWidth={1.4} />
            <h2 className="mt-4 font-serif text-2xl">Your shopping bag is empty</h2>
            <p className="mt-2 text-xs text-[#6B655E]">
              Explore our Men&apos;s and Women&apos;s collections or commission a custom
              jacket.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/men-leather"
                className="inline-flex items-center gap-2 bg-[#141414] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0]"
              >
                Shop Men <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/women-leather"
                className="inline-flex items-center gap-2 border border-black/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#141414]"
              >
                Shop Women
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex flex-col gap-4 border border-black/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-24 w-20 bg-[#EFECE6] object-cover"
                    />
                    <div>
                      <h3 className="font-sans text-sm font-medium">{item.title}</h3>
                      <p className="mt-0.5 text-xs text-[#6B655E]">{item.subtitle}</p>
                      <p className="mt-1 text-[11px] uppercase tracking-wider text-[#6B655E]">
                        Size: {item.size}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <div className="flex items-center border border-black/15">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateCartQuantity(item.id, item.size, -1)}
                        className="p-2 hover:bg-[#EFECE6]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateCartQuantity(item.id, item.size, 1)}
                        className="p-2 hover:bg-[#EFECE6]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="w-20 text-right text-sm font-medium">
                      {formatPrice(item.price * item.quantity)}
                    </span>

                    <button
                      type="button"
                      aria-label={`Remove ${item.title}`}
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-[#6B655E] hover:text-[#141414]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={clearCart}
                className="text-xs uppercase tracking-[0.16em] text-[#6B655E] underline hover:text-[#141414]"
              >
                Clear Shopping Bag
              </button>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-black/10 bg-white p-6">
                <h2 className="font-serif text-2xl font-normal">Order Summary</h2>
                <div className="mt-5 space-y-3 border-t border-black/10 pt-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#6B655E]">Subtotal</span>
                    <span className="font-medium">{formatPrice(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B655E]">Complimentary US Shipping</span>
                    <span>$0</span>
                  </div>
                  <div className="flex justify-between border-t border-black/10 pt-3 text-sm font-medium">
                    <span>Estimated Total</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCheckoutNotice(true)}
                  className="mt-6 w-full bg-[#141414] py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
                >
                  Proceed to Checkout
                </button>

                {checkoutNotice && (
                  <div className="mt-4 flex items-start gap-2 border border-[#8B5A2B]/30 bg-[#EFECE6] p-3 text-[11px] text-[#4A433C]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B5A2B]" />
                    <span>
                      Frontend preview only: Payment processing and order submission will
                      be connected during the backend phase.
                    </span>
                  </div>
                )}
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
