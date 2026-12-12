import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { heroSlidesData } from '../data/contentData';


const HeroSlider = () => {
  const [slides, setSlides] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    setSlides(Array.isArray(heroSlidesData) ? heroSlidesData : []);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <section className="w-full min-h-[680px] md:min-h-[716px] bg-[#23A6F0] flex items-center justify-center text-white">
        <span>Yükleniyor...</span>
      </section>
    );
  }

  if (!slides.length) {
    return null;
  }

  return (
    <section className="w-full flex">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={slides.length > 1}
        className="w-full"
      >
        {slides.map((slide) => {
          const slideImage = slide.imageUrl ?? slide.image;

          return (
            <SwiperSlide key={slide.id}>
              <div className="w-full min-h-[680px] md:min-h-[716px] bg-[#23A6F0] flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
                {slideImage && (
                  <img
                    src={slideImage}
                    alt={slide.title}
                    className="w-full md:w-3/5 h-[420px] md:h-[716px] object-cover object-top md:ml-auto"
                  />
                )}

                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left text-white gap-6 px-6 py-12 md:py-0 md:pl-28 md:absolute md:left-0">
                  {slide.season && (
                    <span className="text-base font-bold tracking-wider">
                      {slide.season}
                    </span>
                  )}
                  <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-md">
                    {slide.title}
                  </h1>
                  {slide.description && (
                    <p className="text-lg md:text-xl font-normal max-w-sm text-white/95">
                      {slide.description}
                    </p>
                  )}
                  {slide.ctaText && slide.ctaLink && (
                    <Link
                      to={slide.ctaLink}
                      className="bg-[#2DC071] hover:bg-[#25a35f] text-white font-bold text-xl px-10 py-4 rounded transition-colors flex items-center justify-center"
                    >
                      {slide.ctaText}
                    </Link>
                  )}
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};

export default HeroSlider;