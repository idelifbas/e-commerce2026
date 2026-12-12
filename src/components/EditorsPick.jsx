import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { editorsPickData } from '../data/contentData';

// Tek bir kategori kartını (MEN, WOMEN, ACCESSORIES, KIDS) render eden yardımcı bileşen
const CategoryTile = ({ item, className = '', isCompact = false }) => {
  if (!item) return null;

  const imageSrc = item.imageUrl ?? item.image;
  const label = item.label ?? item.title ?? '';
  const targetPath = item.path ?? item.link ?? '/shop';
  const badgePadding =
    item.badgeClass ?? (isCompact ? 'px-6 py-3' : 'px-10 py-3');

  return (
    <Link
      to={targetPath}
      className={`relative bg-[#E5E5E5] overflow-hidden group block ${className}`}
    >
      {/* Kategori görseli varsa gösterilir, yoksa sade arka plan/etiket fallback'i çalışır */}
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={label}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-sm font-medium text-[#737373]">
          {label}
        </div>
      )}

      {/* Sol alt köşedeki beyaz kategori etiketi */}
      <span
        className={`absolute ${
          isCompact ? 'bottom-4 left-4' : 'bottom-6 left-6'
        } bg-white text-[#252B42] text-base font-bold ${badgePadding} tracking-[0.1px]`}
      >
        {label}
      </span>
    </Link>
  );
};

// Editörün Seçimi bölümü: veriyi contentData'dan useEffect ile alır (veya prop geçilirse onu kullanır)
const EditorsPick = ({ picks: initialPicks, isLoading: externalLoading }) => {
  const [picks, setPicks] = useState(
    Array.isArray(initialPicks) ? initialPicks : []
  );
  const [isLoading, setIsLoading] = useState(
    externalLoading ?? !initialPicks?.length
  );

  useEffect(() => {
    setIsLoading(true);

    const sourcePicks =
      Array.isArray(initialPicks) && initialPicks.length > 0
        ? initialPicks
        : editorsPickData;

    setPicks(Array.isArray(sourcePicks) ? sourcePicks : []);
    setIsLoading(false);
  }, [initialPicks]);

  // Yükleme sırasında mevcut kolon düzenini koruyan iskelet görünüm
  if (isLoading) {
    return (
      <section className="w-full bg-[#FAFAFA] py-20 px-6">
        <div className="max-w-[1050px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col items-center text-center gap-2.5">
            <h2 className="text-2xl font-bold tracking-[0.1px] text-[#252B42]">
              EDITOR'S PICK
            </h2>
            <p className="text-sm text-[#737373]">
              Problems trying to resolve the conflict between
            </p>
          </div>
          <div className="w-full h-[500px] bg-[#EAEAEA] animate-pulse" />
        </div>
      </section>
    );
  }

  // Gelen listeyi slot adına veya sıraya göre eşleştirir
  const findBySlot = (slotName, fallbackIndex) =>
    picks.find((item) => item.slot === slotName) ?? picks[fallbackIndex];

  const menItem = findBySlot('men', 0);
  const womenItem = findBySlot('women', 1);
  const accessoriesItem = findBySlot('accessories', 2);
  const kidsItem = findBySlot('kids', 3);

  return (
    <section className="w-full bg-[#FAFAFA] py-20 px-6">
      <div className="max-w-[1050px] mx-auto flex flex-col gap-12">
        {/* Başlık Alanı */}
        <div className="flex flex-col items-center text-center gap-2.5">
          <h2 className="text-2xl font-bold tracking-[0.1px] text-[#252B42]">
            EDITOR'S PICK
          </h2>
          <p className="text-sm text-[#737373]">
            Problems trying to resolve the conflict between
          </p>
        </div>

        {/* 12 Kolon Mantığı: Sol %50 (MEN) + Orta %25 (WOMEN) + Sağ %25 (ACCESSORIES & KIDS) */}
        <div className="w-full flex flex-col md:flex-row gap-[30px]">
          <CategoryTile
            item={menItem}
            className="w-full md:w-1/2 h-[500px]"
          />

          <CategoryTile
            item={womenItem}
            className="w-full md:w-1/4 h-[500px] bg-[#ECECEC]"
          />

          <div className="w-full md:w-1/4 h-[500px] flex flex-col gap-5">
            <CategoryTile
              item={accessoriesItem}
              className="w-full h-[240px] bg-[#E0E0E0]"
              isCompact
            />
            <CategoryTile
              item={kidsItem}
              className="w-full h-[240px] bg-[#EAEAEA]"
              isCompact
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorsPick;