import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from '../pages/Home/Home';
import MenLeather from '../pages/MenLeather/MenLeather';
import WomenLeather from '../pages/WomenLeather/WomenLeather';
import LeatherGoods from '../pages/LeatherGoods/LeatherGoods';
import CustomJackets from '../pages/CustomJackets/CustomJackets';
import ProductDetails from '../pages/ProductDetails/ProductDetails';
import Search from '../pages/Search/Search';
import Account from '../pages/Account/Account';
import Wishlist from '../pages/Wishlist/Wishlist';
import Cart from '../pages/Cart/Cart';

export default function AppRoutes() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/men-leather" element={<MenLeather />} />
      <Route path="/men-leather/:category" element={<MenLeather />} />
      <Route path="/women-leather" element={<WomenLeather />} />
      <Route path="/women-leather/:category" element={<WomenLeather />} />
      <Route path="/leather-goods" element={<LeatherGoods />} />
      <Route path="/leather-goods/:category" element={<LeatherGoods />} />
      <Route path="/custom-jackets" element={<CustomJackets />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/search" element={<Search />} />
      <Route path="/account" element={<Account />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
