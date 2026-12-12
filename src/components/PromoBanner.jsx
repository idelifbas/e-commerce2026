import React, { useEffect, useState } from 'react';
import { promoBannerData } from '../data/contentData';

// Kampanya / tanıtım bandı bileşeni (sol görsel, sağ başlık ve aksiyon butonları)
// Veriyi contentData'dan useEffect ile alır (veya dışarıdan prop geçilirse onu kullanır).
const PromoBanner = ({
  banner: initialBanner = null,
  isLoading: externalLoading,
  onBuyNow,
  onReadMore,
}) => {
  const [banner, setBanner] = useState(initialBanner ?? null);
  const [isLoading, setIsLoading] = useState(
    externalLoading ?? !initialBanner
  );

  useEffect(() => {
    setIsLoading(true);

    const sourceBanner = initialBanner ?? promoBannerData ?? null;
    setBanner(sourceBanner);
    setIsLoading(false);
  }, [initialBanner]);

  // Veri yüklenirken mevcut layout yüksekliğine yakın sade iskelet görünüm
  if (isLoading) {
    return (
      <section className="w-full bg-white py-12">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="w-full h-[440px] md:h-[620px] bg-[#F5F5F5] animate-pulse" />
        </div>
      </section>
    );
  }

  // Banner verisi boşsa sayfanın kırılmaması için güvenli çıkış
  if (!banner) {
    return null;
  }

  const imageSrc = banner.imageUrl ?? banner.image;
  const primaryLabel = banner.primaryCtaText ?? 'BUY NOW';
  const secondaryLabel = banner.secondaryCtaText ?? 'READ MORE';

  return (
    <section className="w-full bg-white overflow-hidden">
      {/* Ana içerik konteyneri */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-10 md:pt-0 grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-10">
        {/* Sol kolon: görsel alanı */}
        <div className="md:col-span-6 flex justify-center md:justify-start items-end self-end">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={banner.title || 'Tanıtım Görseli'}
              className="w-full max-w-[630px] h-[440px] md:h-[620px] object-cover"
            />
          ) : (
            <div className="w-full max-w-[630px] h-[440px] md:h-[620px] bg-[#F5F5F5] flex items-center justify-center text-sm text-[#737373]">
              Tanıtım Görseli
            </div>
          )}
        </div>

        {/* Sağ kolon: sezon etiketi, başlık, açıklama ve aksiyon butonları */}
        <div className="md:col-span-6 flex flex-col items-start gap-5 pb-14 md:pb-0 md:pl-6 max-w-[460px]">
          {banner.season && (
            <span className="text-sm font-bold tracking-[0.2px] text-[#BDBDBD] uppercase">
              {banner.season}
            </span>
          )}

          <h2 className="text-3xl md:text-[40px] font-bold leading-[1.25] tracking-[0.2px] text-[#252B42]">
            {banner.title}
          </h2>

          {banner.description && (
            <p className="text-sm leading-5 tracking-[0.2px] text-[#737373] max-w-[380px]">
              {banner.description}
            </p>
          )}

          {/* Aksiyon butonları: BUY NOW ve READ MORE */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onBuyNow?.(banner)}
              className="bg-[#2DC071] hover:bg-[#25a860] text-white text-sm font-bold tracking-[0.2px] uppercase px-8 py-3.5 rounded-[5px] transition-colors cursor-pointer"
            >
              {primaryLabel}
            </button>

            <button
              type="button"
              onClick={() => onReadMore?.(banner)}
              className="bg-white hover:bg-[#2DC071]/5 text-[#2DC071] border border-[#2DC071] text-sm font-bold tracking-[0.2px] uppercase px-8 py-3.5 rounded-[5px] transition-colors cursor-pointer"
            >
              {secondaryLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;