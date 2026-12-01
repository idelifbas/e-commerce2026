import React from 'react';
// Görselini eklediğinde import satırını açabilirsin:
// import promoBannerImg from '../assets/neural-universe.png';

// Kampanya / tanıtım bandı bileşeni (sol görsel, sağ başlık ve aksiyon butonları)
const PromoBanner = ({ onBuyNow, onReadMore }) => {
  return (
    <section className="w-full bg-white overflow-hidden">
      {/* Ana içerik konteyneri */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-10 md:pt-0 grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-10">
        {/* Sol kolon: görsel alanı */}
        <div className="md:col-span-6 flex justify-center md:justify-start items-end self-end">
          {/* Görsel hazır olduğunda src alanına bağlayabilirsin */}
          <div className="w-full max-w-[630px] h-[440px] md:h-[620px] flex items-center justify-center text-sm text-[#737373] bg-[#FAFAFA] border border-gray-100">
            Tanıtım Görseli
          </div>
        </div>

        {/* Sağ kolon: sezon etiketi, başlık, açıklama ve aksiyon butonları */}
        <div className="md:col-span-6 flex flex-col items-start gap-5 pb-14 md:pb-0 md:pl-6 max-w-[460px]">
          <span className="text-sm font-bold tracking-[0.2px] text-[#BDBDBD] uppercase">
            SUMMER 2020
          </span>

          <h2 className="text-3xl md:text-[40px] font-bold leading-[1.25] tracking-[0.2px] text-[#252B42]">
            Part of the Neural Universe
          </h2>

          <p className="text-sm leading-5 tracking-[0.2px] text-[#737373] max-w-[380px]">
            We know how large objects will act, but things on a small scale.
          </p>

          {/* Aksiyon butonları: BUY NOW ve READ MORE */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={onBuyNow}
              className="bg-[#2DC071] hover:bg-[#25a860] text-white text-sm font-bold tracking-[0.2px] uppercase px-8 py-3.5 rounded-[5px] transition-colors cursor-pointer"
            >
              BUY NOW
            </button>

            <button
              type="button"
              onClick={onReadMore}
              className="bg-white hover:bg-[#2DC071]/5 text-[#2DC071] border border-[#2DC071] text-sm font-bold tracking-[0.2px] uppercase px-8 py-3.5 rounded-[5px] transition-colors cursor-pointer"
            >
              READ MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;