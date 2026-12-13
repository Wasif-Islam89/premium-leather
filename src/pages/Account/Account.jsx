import { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  User,
  MapPin,
  Settings,
  LogOut,
} from 'lucide-react';
import {
  DEFAULT_PROFILE,
  INITIAL_ADDRESSES,
  MOCK_ORDERS,
} from '../../data/mockAccountData';
import {
  SignInView,
  OtpVerificationView,
  CreateAccountView,
} from './components/AuthViews';
import {
  OverviewView,
  OrdersView,
  OrderDetailsView,
  ProfileView,
  AddressesView,
  SettingsView,
} from './components/DashboardViews';

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'My Orders', icon: ShoppingBag },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'addresses', label: 'My Addresses', icon: MapPin },
  { id: 'settings', label: 'Account Settings', icon: Settings },
];

export default function Account() {
  // 'signin' | 'otp' | 'create' | 'dashboard'
  const [authStep, setAuthStep] = useState('signin');
  const [pendingIdentifier, setPendingIdentifier] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [orders] = useState(MOCK_ORDERS);

  function handleSignInContinue(identifier) {
    setPendingIdentifier(identifier);
    setAuthStep('otp');
  }

  function handleOtpVerify() {
    if (pendingIdentifier.includes('@')) {
      setProfile((p) => ({ ...p, email: pendingIdentifier }));
    } else if (pendingIdentifier) {
      setProfile((p) => ({ ...p, phone: pendingIdentifier }));
    }
    setActiveTab('overview');
    setAuthStep('dashboard');
  }

  function handleCreateAccount(newUser) {
    setProfile(newUser);
    setActiveTab('overview');
    setAuthStep('dashboard');
  }

  function handleSignOut() {
    setSelectedOrderId(null);
    setActiveTab('overview');
    setAuthStep('signin');
  }

  function handleSelectOrder(orderId) {
    setSelectedOrderId(orderId);
    setActiveTab('order-details');
  }

  function handleAddAddress(newAddr) {
    const id = `addr-${Date.now()}`;
    setAddresses((prev) => {
      const base = newAddr.isDefault
        ? prev.map((a) => ({ ...a, isDefault: false }))
        : prev;
      return [...base, { ...newAddr, id }];
    });
  }

  function handleUpdateAddress(id, updatedAddr) {
    setAddresses((prev) =>
      prev.map((a) => {
        if (a.id === id) return { ...updatedAddr, id };
        return updatedAddr.isDefault ? { ...a, isDefault: false } : a;
      })
    );
  }

  function handleDeleteAddress(id) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }

  function handleSetDefaultAddress(id) {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  }

  // Unauthenticated Auth Screens (Sign In, OTP, Create Account)
  if (authStep !== 'dashboard') {
    return (
      <div className="flex min-h-[78vh] w-full items-center justify-center bg-[#F7F5F0] px-4 py-14 sm:px-6 sm:py-20">
        {authStep === 'signin' && (
          <SignInView
            initialIdentifier={pendingIdentifier}
            onContinue={handleSignInContinue}
            onGoToCreate={() => setAuthStep('create')}
          />
        )}
        {authStep === 'otp' && (
          <OtpVerificationView
            contact={pendingIdentifier}
            onVerify={handleOtpVerify}
            onChangeContact={() => setAuthStep('signin')}
          />
        )}
        {authStep === 'create' && (
          <CreateAccountView
            onCreateAccount={handleCreateAccount}
            onGoToSignIn={() => setAuthStep('signin')}
          />
        )}
      </div>
    );
  }

  const selectedOrder =
    orders.find((o) => o.id === selectedOrderId) || orders[0];

  // Authenticated My Account Dashboard
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F7F5F0] py-10 text-[#141414] sm:py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Desktop Sidebar / Mobile Nav */}
        <aside className="lg:col-span-3">
          {/* Dark Account Header Card */}
          <div className="bg-[#141414] p-5 text-[#F7F5F0]">
            <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#E6D7C3]">
              My Account
            </p>
            <p className="mt-1 font-serif text-xl font-normal">
              {profile.fullName}
            </p>
          </div>

          {/* Mobile Horizontal Tab Navigation */}
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {SIDEBAR_ITEMS.map((item) => {
              const isActive =
                activeTab === item.id ||
                (activeTab === 'order-details' && item.id === 'orders');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedOrderId(null);
                    setActiveTab(item.id);
                  }}
                  className={`shrink-0 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'bg-[#141414] text-[#F7F5F0]'
                      : 'border border-black/15 bg-white text-[#141414]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleSignOut}
              className="shrink-0 border border-black/15 bg-white px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B655E]"
            >
              Sign Out
            </button>
          </div>

          {/* Desktop Vertical Sidebar */}
          <nav
            aria-label="Account navigation"
            className="hidden flex-col border border-black/10 bg-white lg:flex"
          >
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeTab === item.id ||
                (activeTab === 'order-details' && item.id === 'orders');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedOrderId(null);
                    setActiveTab(item.id);
                  }}
                  className={`flex items-center gap-3 border-b border-black/10 px-5 py-3.5 text-left text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'bg-[#141414] text-[#F7F5F0]'
                      : 'text-[#141414] hover:bg-[#EFECE6]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center gap-3 px-5 py-3.5 text-left text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B655E] transition-colors hover:bg-[#EFECE6] hover:text-[#141414]"
            >
              <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span>Sign Out</span>
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <div className="lg:col-span-9">
          {activeTab === 'overview' && (
            <OverviewView
              profile={profile}
              orders={orders}
              onNavigate={setActiveTab}
              onSelectOrder={handleSelectOrder}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersView orders={orders} onSelectOrder={handleSelectOrder} />
          )}

          {activeTab === 'order-details' && (
            <OrderDetailsView
              order={selectedOrder}
              onBack={() => setActiveTab('orders')}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView profile={profile} onUpdateProfile={setProfile} />
          )}

          {activeTab === 'addresses' && (
            <AddressesView
              addresses={addresses}
              onAddAddress={handleAddAddress}
              onUpdateAddress={handleUpdateAddress}
              onDeleteAddress={handleDeleteAddress}
              onSetDefault={handleSetDefaultAddress}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView onSignOut={handleSignOut} />
          )}
        </div>
      </div>
    </div>
  );
}
