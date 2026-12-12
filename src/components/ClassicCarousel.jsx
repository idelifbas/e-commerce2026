import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { classicCarouselData } from '../data/contentData';

// Fiyatı sayısal geldiğinde "$16.48" formatına çeviren yardımcı fonksiyon
const formatPrice = (price) => {
  if (typeof price === 'number' && !Number.isNaN(price)) {
    return `$${price.toFixed(2)}`;
  }
  return price ?? '';
};

// Klasik ürün tanıtım slider bileşeni (yeşil alan)
const ClassicCarousel = ({
  slides: initialSlides,
  isLoading: externalLoading,
  onAddToCart,
}) => {
  const [slides, setSlides] = useState(
    Array.isArray(initialSlides) ? initialSlides : []
  );
  const [isLoading, setIsLoading] = useState(
    externalLoading ?? !initialSlides?.length
  );
  // Aktif slayt indeksi
  const [activeSlide, setActiveSlide] = useState(0);
 // Slayt verileri 
  useEffect(() => {
    setIsLoading(true);

    const sourceSlides =
      Array.isArray(initialSlides) && initialSlides.length > 0
        ? initialSlides
        : classicCarouselData;

    setSlides(Array.isArray(sourceSlides) ? sourceSlides : []);
    setIsLoading(false);
  }, [initialSlides]);

  useEffect(() => {
    if (slides.length === 0) {
      setActiveSlide(0);
    } else if (activeSlide >= slides.length) {
      setActiveSlide(0);
    }
  }, [slides, activeSlide]);

  if (isLoading) {
    return (
      <section className="relative w-full min-h-[560px] md:min-h-[620px] bg-[#23856D] text-white flex items-center justify-center py-12">
        <span className="text-sm font-medium tracking-[0.2px]">
          Yükleniyor...
        </span>
      </section>
    );
  }

  if (!slides.length) {
    return null;
  }
  // Önceki slayta geçer
  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Sonraki slayta geçer
  const handleNext = () => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const currentSlide = slides[activeSlide] ?? slides[0];
  const imageSrc = currentSlide.imageUrl ?? currentSlide.image;

  return (
    <section className="relative w-full min-h-[560px] md:min-h-[620px] bg-[#23856D] text-white overflow-hidden flex items-center py-12">
       {/* Ana içerik*/}
       <div className="w-full max-w-[1050px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          {/* Sol kolon: metinler, fiyat ve ADD TO CART butonu */}
          <div className="md:col-span-6 flex flex-col items-start gap-6 pb-8 md:pb-12 z-10">
            <span className="text-sm font-bold tracking-[0.2px] uppercase">
              {currentSlide.season}
            </span>

            <h2 className="text-4xl md:text-[58px] font-bold leading-[1.2] tracking-[0.2px]">
              {currentSlide.title}
            </h2>

          <p className="text-sm leading-5 tracking-[0.2px] text-white/90 max-w-[340px]">
            {currentSlide.description}
          </p>
          
          {/* Fiyat ve sepete ekle aksiyonu */}
          <div className="flex flex-wrap items-center gap-8 pt-1">
            <span className="text-2xl font-bold tracking-[0.1px]">
              {formatPrice(currentSlide.price)}
            </span>

            <button
              type="button"
              onClick={() => onAddToCart?.(currentSlide)}
              className="bg-[#2DC071] hover:bg-[#25a860] text-white text-sm font-bold tracking-[0.2px] uppercase px-10 py-4 rounded-[5px] transition-colors cursor-pointer"
            >
              ADD TO CART
            </button>
          </div>
        </div>
        
        {/* Sağ kolon: ürün görseli */}
        <div className="md:col-span-6 flex justify-center md:justify-end items-center">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={currentSlide.title}
              className="w-auto max-w-[340px] sm:max-w-[380px] md:max-w-[410px] max-h-[430px] md:max-h-[480px] object-contain"
            />
          ) : (
            <div className="w-full max-w-[380px] h-[420px] flex items-center justify-center text-sm text-white/75 border border-white/20">
              Ürün Görseli
            </div>
          )}
        </div>
      </div>
      
      {/* Sol ok butonu */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/90 hover:text-white transition-colors p-2 z-20 cursor-pointer"
      >
        <ChevronLeft className="w-9 h-9 stroke-[1.5]" />
      </button>
      
      {/* Sağ ok butonu */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/90 hover:text-white transition-colors p-2 z-20 cursor-pointer"
      >
        <ChevronRight className="w-9 h-9 stroke-[1.5]" />
      </button>
      
      {/* Alt yatay çizgi göstergeleri */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1 z-20">
        {slides.map((slide, index) => (
          <button
            key={slide.id ?? index}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Slide ${index + 1}`}
            className={`h-[5px] transition-all cursor-pointer ${
              activeSlide === index
                ? 'w-16 bg-white'
                : 'w-14 bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default ClassicCarousel;