import React from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import Header from './layout/Header';
import PageContent from './layout/PageContent';
import Footer from './layout/Footer';
import HomePage from './pages/HomePage';
import ShopCardsPage from './pages/ShopCardsPage';

// useNavigate hook'u BrowserRouter içinde çalıştığı için rotaları ayrı bileşende tutuyoruz
const AppRoutes = () => {
  const navigate = useNavigate();

  const handleSelectCard = (card) => {
    if (card?.link) {
      navigate(card.link);
    }
  };

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/shop-card"
        element={<ShopCardsPage onSelectCard={handleSelectCard} />}
      />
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