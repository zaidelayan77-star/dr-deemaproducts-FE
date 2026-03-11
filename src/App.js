import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";

// Start Main
import Header from "./components/main/Header";
import Footer from "./components/main/Footer";

// Auth Pages

// Start Pages
import Home from "./components/pages/Home";
import Category from "./components/pages/Category";
import Products from "./components/pages/Products";
import AboutUs from "./components/pages/AboutUs";
import ProdectDetails from "./components/pages/ProdectDetails";
import ContactUs from "./components/pages/ContactUs";
import Cart from "./components/pages/Cart";
import CheckOut from "./components/pages/CheckOut";
import ProductByCategory from "./components/pages/ProductByCategory";

// Start Admin
import AdminPortal from "./components/admin/AdminPortal";
import MainCategories from "./components/admin/MainCategories";
import SubCategories from "./components/admin/SubCategories";
import Inbox from "./components/admin/Inbox";
import Reviews from "./components/admin/Reviews";
import ProductsAdmin from "./components/admin/Products";
import Orders from "./components/admin/Orders";

// Start Ui
import CookieConsentBanner from "./components/ui/CookieConsentBanner";

// Start Hooks
import Top from './components/Top';
import ScrollToTop from './components/ScrollToTop';
import UseScrollAnimation from './hooks/UseScrollAnimation';

const App = () => {
  const location = useLocation();

  const isAuthRoute = location.pathname.startsWith("/admin/portal");


  return (
    <>
      {!isAuthRoute && <Header />}
      <Top />
      {!isAuthRoute && <CookieConsentBanner />}

      <Routes>

        {/* Admin Pages */}
        <Route path="/admin/portal" element={<AdminPortal />} />
        <Route path="/admin/portal/categories/main" element={<MainCategories />} />
        <Route path="/admin/portal/categories/sub" element={<SubCategories />} />
        <Route path="/admin/portal/inbox" element={<Inbox />} />
        <Route path="/admin/portal/reviews" element={<Reviews />} />
        <Route path="/admin/portal/products" element={<ProductsAdmin />} />
        <Route path="/admin/portal/orders" element={<Orders />} />

        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/categories" element={<Category />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products-details/:id" element={<ProdectDetails />} />
        <Route path="/products/category/:id" element={<ProductByCategory />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/check-out" element={<CheckOut />} />

        {/* Admin Pages */}


      </Routes>

      {!isAuthRoute && <Footer />}
      <ScrollToTop />
      <UseScrollAnimation />
    </>
  );
};

export default App;