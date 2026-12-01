import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    id: 1,
    season: 'SUMMER 2020',
    title: 'NEW COLLECTION',
    description:
      'We know how large objects will act, but things on a small scale.',
    ctaText: 'SHOP NOW',
    ctaLink: '/shop',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 2,
    season: 'SUMMER 2020',
    title: 'NEW COLLECTION',
    description:
      'We know how large objects will act, but things on a small scale.',
    ctaText: 'SHOP NOW',
    ctaLink: '/shop',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
  },
];

const HeroSlider = () => {
  return (
    <section className="w-full flex">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop
        className="w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="w-full min-h-[680px] md:min-h-[716px] bg-[#23A6F0] flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
              {/* Arka plan görseli (masaüstünde sağa yaslı, mobilde yumuşak katman) */}
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full md:w-3/5 h-[420px] md:h-[716px] object-cover object-top md:ml-auto"
              />

              {/* Sol Metin Katmanı */}
              <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left text-white gap-6 px-6 py-12 md:py-0 md:pl-28 md:absolute md:left-0">
                <span className="text-base font-bold tracking-wider">
                  {slide.season}
                </span>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-md">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl font-normal max-w-sm text-white/95">
                  {slide.description}
                </p>
                <Link
                  to={slide.ctaLink}
                  className="bg-[#2DC071] hover:bg-[#25a35f] text-white font-bold text-xl px-10 py-4 rounded transition-colors flex items-center justify-center"
                >
                  {slide.ctaText}
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSlider;