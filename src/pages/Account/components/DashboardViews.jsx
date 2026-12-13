import { useState } from 'react';
import {
  User,
  MapPin,
  Settings,
  ArrowLeft,
  Plus,
  CheckCircle2,
  Package,
} from 'lucide-react';
import { formatPrice } from '../../../utils/formatters';

function getStatusClasses(status) {
  switch (status) {
    case 'DELIVERED':
      return 'bg-[#141414] text-[#F7F5F0]';
    case 'IN TRANSIT':
      return 'bg-[#E6D7C3] text-[#141414]';
    default:
      return 'border border-black/20 bg-[#F7F5F0] text-[#4A433C]';
  }
}

export function OverviewView({ profile, orders, onNavigate, onSelectOrder }) {
  const recentOrder = orders[0];
  const firstName = profile.fullName.split(' ')[0] || profile.fullName;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C857E]">
          Account Overview
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-normal text-[#141414] sm:text-4xl">
          Welcome back, {firstName}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#6B655E]">
          Manage your recent orders, saved delivery addresses, and personal account
          details.
        </p>
      </div>

      {/* Recent Order Card */}
      {recentOrder && (
        <div className="border border-black/10 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4">
            <h2 className="font-serif text-xl font-normal">Recent Order</h2>
            <button
              type="button"
              onClick={() => onNavigate('orders')}
              className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#141414] underline underline-offset-4 hover:text-[#6B655E]"
            >
              View All Orders
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <img
                src={recentOrder.items[0].image}
                alt={recentOrder.items[0].title}
                className="h-20 w-16 shrink-0 bg-[#EFECE6] object-cover"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B655E]">
                    Order #{recentOrder.id}
                  </span>
                  <span
                    className={`px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.16em] ${getStatusClasses(
                      recentOrder.status
                    )}`}
                  >
                    {recentOrder.status}
                  </span>
                </div>
                <p className="mt-1 font-sans text-sm font-medium text-[#141414]">
                  {recentOrder.items[0].title}
                </p>
                <p className="mt-0.5 text-xs text-[#6B655E]">
                  {recentOrder.date} · {formatPrice(recentOrder.total)} USD
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectOrder(recentOrder.id)}
              className="shrink-0 bg-[#141414] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
            >
              View Order Details
            </button>
          </div>
        </div>
      )}

      {/* Quick Account Links */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            id: 'profile',
            icon: User,
            title: 'My Profile',
            desc: 'Update your name, email, and contact number.',
          },
          {
            id: 'addresses',
            icon: MapPin,
            title: 'My Addresses',
            desc: 'Manage your saved delivery addresses.',
          },
          {
            id: 'settings',
            icon: Settings,
            title: 'Account Settings',
            desc: 'Update your password or sign out securely.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="border border-black/10 bg-white p-5 text-left transition-colors hover:border-[#141414]"
            >
              <Icon className="h-4 w-4 text-[#141414]" strokeWidth={1.6} />
              <h3 className="mt-3 font-serif text-lg font-normal text-[#141414]">
                {card.title}
              </h3>
              <p className="mt-1 text-[11px] leading-relaxed text-[#6B655E]">
                {card.desc}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function OrdersView({ orders, onSelectOrder }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C857E]">
          Order History (Placeholder)
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-normal text-[#141414] sm:text-4xl">
          My Orders
        </h1>
        <p className="mt-2 text-xs text-[#6B655E]">
          Sample order history for frontend preview. Live orders will sync once backend
          is connected.
        </p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          const firstItem = order.items[0];
          const totalQty = order.items.reduce((sum, i) => sum + i.quantity, 0);
          return (
            <div
              key={order.id}
              className="flex flex-col gap-5 border border-black/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={firstItem.image}
                  alt={firstItem.title}
                  className="h-20 w-16 shrink-0 bg-[#EFECE6] object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B655E]">
                      #{order.id}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.16em] ${getStatusClasses(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <h2 className="mt-1 font-sans text-sm font-medium text-[#141414]">
                    {firstItem.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#6B655E]">
                    {order.date} · Qty: {totalQty} ·{' '}
                    <span className="font-medium text-[#141414]">
                      {formatPrice(order.total)} USD
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectOrder(order.id)}
                className="shrink-0 border border-black/25 bg-white px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#141414] transition-colors hover:border-[#141414] hover:bg-[#141414] hover:text-[#F7F5F0]"
              >
                View Details
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function OrderDetailsView({ order, onBack }) {
  if (!order) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-5">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E] hover:text-[#141414]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Orders
          </button>
          <h1 className="mt-2 font-serif text-3xl font-normal text-[#141414]">
            Order #{order.id}
          </h1>
          <p className="mt-1 text-xs text-[#6B655E]">Placed on {order.date}</p>
        </div>

        <span
          className={`px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] ${getStatusClasses(
            order.status
          )}`}
        >
          {order.status}
        </span>
      </div>

      {/* Items Ordered */}
      <div className="border border-black/10 bg-white p-6">
        <h2 className="font-serif text-xl font-normal">Items Ordered</h2>
        <div className="mt-4 divide-y divide-black/10">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-24 w-20 shrink-0 bg-[#EFECE6] object-cover"
                />
                <div>
                  <h3 className="font-sans text-sm font-medium text-[#141414]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B655E]">
                    Color: {item.color} · Size: {item.size}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B655E]">
                    Quantity: {item.quantity}
                  </p>
                </div>
              </div>
              <p className="text-sm font-medium text-[#141414]">
                {formatPrice(item.price * item.quantity)} USD
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Address & Payment Summary */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="border border-black/10 bg-white p-6">
          <h2 className="font-serif text-xl font-normal">Shipping Address</h2>
          <div className="mt-4 space-y-1 text-xs leading-relaxed text-[#4A433C]">
            <p className="font-medium text-[#141414]">
              {order.shippingAddress.fullName}
            </p>
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.cityStateZip}</p>
            <p>{order.shippingAddress.country}</p>
            <p className="pt-1 text-[#6B655E]">{order.shippingAddress.phone}</p>
          </div>
        </div>

        <div className="border border-black/10 bg-white p-6">
          <h2 className="font-serif text-xl font-normal">Payment Summary</h2>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between">
              <dt className="text-[#6B655E]">Subtotal</dt>
              <dd>{formatPrice(order.subtotal)} USD</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#6B655E]">Shipping</dt>
              <dd>{order.shipping === 0 ? 'Complimentary' : formatPrice(order.shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-black/10 pt-2.5 text-sm font-medium">
              <dt>Order Total</dt>
              <dd>{formatPrice(order.total)} USD</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Dark Tracking Placeholder Bar */}
      <div className="flex items-start gap-3 bg-[#141414] p-5 text-[#F7F5F0]">
        <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#E6D7C3]" />
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D7C3]">
            Tracking Status (Placeholder)
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#C7C1B8]">
            {order.trackingPlaceholder}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ProfileView({ profile, onUpdateProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const [savedNotice, setSavedNotice] = useState('');

  function handleSave(e) {
    e.preventDefault();
    onUpdateProfile(form);
    setIsEditing(false);
    setSavedNotice('Profile details updated in this frontend session.');
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C857E]">
          Personal Information
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-normal text-[#141414] sm:text-4xl">
          My Profile
        </h1>
      </div>

      <form onSubmit={handleSave} className="border border-black/10 bg-white p-6 sm:p-8">
        <div className="space-y-5">
          <div>
            <label
              htmlFor="prof-name"
              className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
            >
              Full Name
            </label>
            <input
              id="prof-name"
              type="text"
              disabled={!isEditing}
              required
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-4 py-3 text-xs text-[#141414] disabled:opacity-75 focus:border-[#141414] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="prof-email"
              className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
            >
              Email Address
            </label>
            <input
              id="prof-email"
              type="email"
              disabled={!isEditing}
              required
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-4 py-3 text-xs text-[#141414] disabled:opacity-75 focus:border-[#141414] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="prof-phone"
              className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
            >
              Phone Number
            </label>
            <input
              id="prof-phone"
              type="tel"
              disabled={!isEditing}
              required
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-4 py-3 text-xs text-[#141414] disabled:opacity-75 focus:border-[#141414] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {!isEditing ? (
            <button
              type="button"
              onClick={() => {
                setSavedNotice('');
                setIsEditing(true);
              }}
              className="bg-[#141414] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
            >
              Edit Profile
            </button>
          ) : (
            <>
              <button
                type="submit"
                className="bg-[#141414] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm(profile);
                  setIsEditing(false);
                }}
                className="border border-black/20 px-6 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#141414]"
              >
                Cancel
              </button>
            </>
          )}
        </div>

        {savedNotice && (
          <p className="mt-4 flex items-center gap-1.5 text-xs text-[#8B5A2B]">
            <CheckCircle2 className="h-4 w-4" /> {savedNotice}
          </p>
        )}
      </form>
    </div>
  );
}

const EMPTY_ADDRESS = {
  fullName: '',
  phone: '',
  street: '',
  apartment: '',
  city: '',
  state: '',
  zip: '',
  country: 'United States (USA)',
  isDefault: false,
};

export function AddressesView({
  addresses,
  onAddAddress,
  onUpdateAddress,
  onDeleteAddress,
  onSetDefault,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_ADDRESS);

  function openNewForm() {
    setEditingId(null);
    setForm(EMPTY_ADDRESS);
    setShowForm(true);
  }

  function openEditForm(addr) {
    setEditingId(addr.id);
    setForm({ ...addr });
    setShowForm(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (editingId) {
      onUpdateAddress(editingId, form);
    } else {
      onAddAddress(form);
    }
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_ADDRESS);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C857E]">
            Delivery Book
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-normal text-[#141414] sm:text-4xl">
            My Addresses
          </h1>
        </div>
        <button
          type="button"
          onClick={openNewForm}
          className="inline-flex items-center gap-1.5 bg-[#141414] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
        >
          <Plus className="h-3.5 w-3.5" /> Add New Address
        </button>
      </div>

      {/* Saved Addresses Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="flex flex-col justify-between border border-black/10 bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-sans text-sm font-medium text-[#141414]">
                  {addr.fullName}
                </p>
                {addr.isDefault && (
                  <span className="bg-[#141414] px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.16em] text-[#E6D7C3]">
                    Default
                  </span>
                )}
              </div>
              <div className="mt-2.5 space-y-0.5 text-xs leading-relaxed text-[#4A433C]">
                <p>
                  {addr.street}
                  {addr.apartment ? `, ${addr.apartment}` : ''}
                </p>
                <p>
                  {addr.city}, {addr.state} {addr.zip}
                </p>
                <p>{addr.country}</p>
                <p className="pt-1 text-[#6B655E]">{addr.phone}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-black/10 pt-3.5 text-[10px] font-medium uppercase tracking-[0.16em]">
              <button
                type="button"
                onClick={() => openEditForm(addr)}
                className="text-[#141414] underline underline-offset-4"
              >
                Edit Address
              </button>
              {!addr.isDefault && (
                <button
                  type="button"
                  onClick={() => onSetDefault(addr.id)}
                  className="text-[#6B655E] hover:text-[#141414]"
                >
                  Set as Default
                </button>
              )}
              <button
                type="button"
                onClick={() => onDeleteAddress(addr.id)}
                className="text-[#8C857E] hover:text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Address Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border border-black/15 bg-white p-6 sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-black/10 pb-4">
            <h2 className="font-serif text-2xl font-normal">
              {editingId ? 'Edit Delivery Address' : 'Add New Delivery Address'}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs text-[#6B655E] underline"
            >
              Cancel
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                placeholder="Full Name"
                className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+1 (212) 555-0148"
                className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                Street Address
              </label>
              <input
                type="text"
                required
                value={form.street}
                onChange={(e) => setForm((p) => ({ ...p, street: e.target.value }))}
                placeholder="Street number and name"
                className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                Apartment / Suite (Optional)
              </label>
              <input
                type="text"
                value={form.apartment}
                onChange={(e) => setForm((p) => ({ ...p, apartment: e.target.value }))}
                placeholder="Apt, Suite, Floor"
                className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                City
              </label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                placeholder="City"
                className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                State
              </label>
              <input
                type="text"
                required
                value={form.state}
                onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                placeholder="State (e.g. NY)"
                className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                ZIP Code
              </label>
              <input
                type="text"
                required
                value={form.zip}
                onChange={(e) => setForm((p) => ({ ...p, zip: e.target.value }))}
                placeholder="10013"
                className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                Country
              </label>
              <select
                value={form.country}
                onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
              >
                <option value="United States (USA)">United States (USA)</option>
                <option value="Canada">Canada</option>
                <option value="United Kingdom">United Kingdom</option>
              </select>
            </div>
          </div>

          <label className="mt-4 flex items-center gap-2.5 text-xs text-[#4A433C]">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) => setForm((p) => ({ ...p, isDefault: e.target.checked }))}
              className="h-4 w-4 accent-[#141414]"
            />
            Set as default delivery address
          </label>

          <button
            type="submit"
            className="mt-6 bg-[#141414] px-7 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
          >
            Save Address
          </button>
        </form>
      )}
    </div>
  );
}

export function SettingsView({ onSignOut }) {
  const [passwords, setPasswords] = useState({
    current: '',
    next: '',
    confirm: '',
  });
  const [notice, setNotice] = useState('');

  function handlePasswordSubmit(e) {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) {
      setNotice('New passwords do not match.');
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    setNotice('Preview only: Password update will connect to backend authentication.');
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C857E]">
          Security &amp; Preferences
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-normal text-[#141414] sm:text-4xl">
          Account Settings
        </h1>
      </div>

      {/* Change Password */}
      <form
        onSubmit={handlePasswordSubmit}
        className="border border-black/10 bg-white p-6 sm:p-8"
      >
        <h2 className="font-serif text-xl font-normal">Change Password</h2>
        <div className="mt-5 max-w-md space-y-4">
          <div>
            <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
              Current Password
            </label>
            <input
              type="password"
              required
              value={passwords.current}
              onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))}
              className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
              New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={passwords.next}
              onChange={(e) => setPasswords((p) => ({ ...p, next: e.target.value }))}
              className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={passwords.confirm}
              onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
              className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-3.5 py-2.5 text-xs focus:border-[#141414] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 bg-[#141414] px-6 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
        >
          Update Password
        </button>

        {notice && <p className="mt-3 text-xs text-[#8B5A2B]">{notice}</p>}
      </form>

      {/* Sign Out Card */}
      <div className="flex flex-col items-start justify-between gap-4 border border-black/10 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-xl font-normal">Sign Out</h2>
          <p className="mt-1 text-xs text-[#6B655E]">
            End your current session and return to the Sign In screen.
          </p>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="border border-black/25 px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F7F5F0]"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
