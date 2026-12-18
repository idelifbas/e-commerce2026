import React from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import Header from './layout/Header';
import PageContent from './layout/PageContent';
import Footer from './layout/Footer';
import HomePage from './pages/HomePage';
import ShopCardsPage from './pages/ShopCardsPage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import {
  bestsellerProductsData,
  editorsPickData as categories,
  productsData,
} from './data/contentData';

import ContactPage from './pages/ContactPage';
import TeamPage from './pages/TeamPage';
import AboutPage from './pages/AboutPage';
import SignUpPage from './pages/SignUpPage';

// useNavigate hook'u BrowserRouter içinde çalıştığı için rotaları ayrı bileşende tutuyoruz
const AppRoutes = () => {
  const navigate = useNavigate();

  const handleSelectCard = (card) => {
    if (card?.link) {
      navigate(card.link);
    }
  };

  // productsData'da kategori alanı bulunduğu için liste sayfasında onu kullanıyoruz
  const shopProducts =
    Array.isArray(productsData) && productsData.length > 0
      ? productsData
      : bestsellerProductsData;

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/shop-card"
        element={<ShopCardsPage onSelectCard={handleSelectCard} />}
      />
      <Route
        path="/shop/:category"
        element={
          <ProductListPage products={shopProducts} categories={categories} />
        }
      />
      <Route
        path="/product/:id"
        element={<ProductDetailPage products={productsData} />}
      />

      <Route 
        path="/contact" 
        element={<ContactPage />} 
      />
      <Route 
        path="/team" 
        element={<TeamPage />} 
      />
      <Route 
        path="/about" 
        element={<AboutPage />} 
      />

      <Route path="/signup" element={<SignUpPage/>} />
      
    </Routes>



  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen w-full flex flex-col">
        <Header />
        <PageContent>
          <AppRoutes />
        </PageContent>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;