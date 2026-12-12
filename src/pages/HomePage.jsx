import React, { useEffect, useState } from 'react';
import HeroSlider from '../components/HeroSlider';
import EditorsPick from '../components/EditorsPick';
import BestsellerProducts from '../components/BestsellerProducts';
import ClassicCarousel from '../components/ClassicCarousel';
import PromoBanner from '../components/PromoBanner';
import FeaturedPosts from '../components/FeaturedPosts';
import {
  heroSlidesData,
  editorsPickData,
  bestsellerProductsData,
  classicCarouselData,
  promoBannerData,
  featuredPostsData,
} from '../data/contentData';

// Ana sayfa bileşeni: verileri contentData üzerinden useEffect ile okuyup alt bileşenlere aktarır
const HomePage = () => {
  const [slides, setSlides] = useState([]); // Hero slider verisi
  const [picks, setPicks] = useState([]); // Editor's Pick kategori kartları
  const [classicSlides, setClassicSlides] = useState([]); // Klasik ürün slider verisi
  const [promoBanner, setPromoBanner] = useState(null); // Kampanya / tanıtım bandı verisi
  const [posts, setPosts] = useState([]); // Öne çıkan blog yazıları
  const [products, setProducts] = useState([]); // Çok satan ürünler listesi
  const [isLoading, setIsLoading] = useState(true); // Veri yüklenme durumu
  const [error, setError] = useState(null); // Veri çekme hatası

  useEffect(() => {
    try {
      setIsLoading(true);
      setError(null);

      setSlides(Array.isArray(heroSlidesData) ? heroSlidesData : []);
      setPicks(Array.isArray(editorsPickData) ? editorsPickData : []);
      setClassicSlides(
        Array.isArray(classicCarouselData) ? classicCarouselData : []
      );
      setPromoBanner(promoBannerData ?? null);
      setPosts(Array.isArray(featuredPostsData) ? featuredPostsData : []);
      setProducts(
        Array.isArray(bestsellerProductsData) ? bestsellerProductsData : []
      );
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="w-full flex flex-col">
      {/* 1. Hero Slider */}
      <HeroSlider slides={slides} isLoading={isLoading} />

      {/* 2. Editor's Pick */}
      <EditorsPick picks={picks} isLoading={isLoading} />

      {/* 3. Bestseller Products */}
      <BestsellerProducts
        products={products}
        isLoading={isLoading}
        error={error}
      />

      {/* 4. Klasik Ürün Slider alanı */}
      <ClassicCarousel slides={classicSlides} isLoading={isLoading} />

      {/* 5. Kampanya / Tanıtım Bandı */}
      <PromoBanner banner={promoBanner} isLoading={isLoading} />

      {/* 6. Öne Çıkan Blog Yazıları (Featured Posts) bölümü */}
      <FeaturedPosts posts={posts} isLoading={isLoading} />
      
    </div>
  );
};

export default HomePage;