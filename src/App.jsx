import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Header from './layout/Header';
import PageContent from './layout/PageContent';
import Footer from './layout/Footer';
import HomePage from './pages/HomePage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen w-full flex flex-col">
        <Header />
        <PageContent>
          <HomePage />
        </PageContent>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;