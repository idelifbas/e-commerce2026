import React from 'react';
import HeroSlider from '../components/HeroSlider';
import EditorsPick from '../components/EditorsPick';
import BestsellerProducts from '../components/BestsellerProducts';
import ClassicCarousel from '../components/ClassicCarousel';
import PromoBanner from '../components/PromoBanner';
import FeaturedPosts from '../components/FeaturedPosts';

// Ana sayfa bileşeni: bölümleri sırayla bir araya getirir
const HomePage = () => {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Üst Hero Slider alanı */}
      <HeroSlider />

      {/* 2. Editörün Seçimi (Men, Women, Accessories, Kids) kategori alanı */}
      <EditorsPick />

      {/* 3. Çok Satan Ürünler (Bestseller Products) bölümü */}
      <BestsellerProducts />

      {/* 4. Klasik Ürün Slider alanı */}
      <ClassicCarousel />

      { /* 5. Kampanya / Tanıtım Bandı */ }
      <PromoBanner />

      { /* 6. Öne Çıkan Blog Yazıları (Featured Posts) bölümü */ }
      <FeaturedPosts />
      
    </div>
  );
};

export default HomePage;