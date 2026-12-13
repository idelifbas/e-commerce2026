import React from 'react';
import { aboutPageData } from '../data/contentData';

const AboutPage = () => {
  // About Us bölümü verileri contentData.js içindeki aboutPageData'dan okunur
  const eyebrow = aboutPageData?.eyebrow || 'ABOUT COMPANY';
  const title = aboutPageData?.title || 'ABOUT US';
  const description = aboutPageData?.description || '';
  const ctaText = aboutPageData?.ctaText || 'Get Quote Now';
  const imageUrl = aboutPageData?.imageUrl || '';

  return (
    <section className="w-full bg-white text-[#252B42] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Sol Sütun: Üst başlık, ana başlık, açıklama ve aksiyon butonu */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
          <span className="text-sm sm:text-base font-bold tracking-[0.1px] uppercase text-[#252B42] mb-5">
            {eyebrow}
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[64px] lg:leading-[80px] tracking-[0.2px] text-[#252B42] mb-5">
            {title}
          </h1>

          {description && (
            <p className="text-base sm:text-xl leading-7 tracking-[0.2px] text-[#737373] max-w-[376px] mb-8">
              {description}
            </p>
          )}

          <button
            type="button"
            className="px-8 py-3.5 bg-[#23A6F0] hover:bg-[#1b93d8] text-white text-sm font-bold tracking-[0.2px] rounded-[5px] transition-colors cursor-pointer"
          >
            {ctaText}
          </button>
        </div>

        {/* Sağ Sütun: Pembe dairesel arka plan, dekoratif noktalar ve ürün/model görseli */}
        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[360px] sm:min-h-[460px] lg:min-h-[540px]">
          {/* Ana pembe daire */}
          <div
            aria-hidden="true"
            className="w-[290px] h-[290px] sm:w-[410px] sm:h-[410px] lg:w-[470px] lg:h-[470px] rounded-full bg-[#FDE8E9] shrink-0"
          />

          {/* Dekoratif küçük noktalar */}
          <span
            aria-hidden="true"
            className="hidden sm:block w-7 h-7 rounded-full bg-[#FDE8E9] absolute top-10 left-12 lg:left-20"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block w-3.5 h-3.5 rounded-full bg-[#FDE8E9] bottom-24 left-10 lg:left-16 absolute"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block w-3 h-3 rounded-full bg-[#9B51E0] absolute top-28 right-8 lg:right-12"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block w-2.5 h-2.5 rounded-full bg-[#9B51E0] absolute bottom-20 left-24 lg:left-32"
          />

          {/* Görsel */}
          {imageUrl && (
            <img
              src={imageUrl}
              alt={title}
              className="relative z-10 -ml-[290px] sm:-ml-[410px] lg:-ml-[470px] w-[290px] sm:w-[410px] lg:w-[470px] h-[340px] sm:h-[450px] lg:h-[530px] object-contain object-bottom"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutPage;