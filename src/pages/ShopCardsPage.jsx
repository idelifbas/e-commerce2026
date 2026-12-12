import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
//Verileri doğrudan contentData dosyasından alıyoruz
import { shopCardsData } from '../data/contentData';

// Dışarıdan isteğe bağlı `cards` ve `isLoading` prop'ları alabilen Shop Cards bölümü
const ShopCardsPage = ({ cards: initialCards, isLoading: externalLoading }) => {
  // Ekranda render edilecek kart listesi state'i
  const [cards, setCards] = useState(
    Array.isArray(initialCards) ? initialCards : []
  );

  // Dışarıdan isLoading gelirse onu kullan; gelmezse başlangıç verisi var mı diye bak
  const [isLoading, setIsLoading] = useState(
    externalLoading ?? !initialCards?.length
  );

  useEffect(() => {
    setIsLoading(true);

    // Dışarıdan dolu bir `cards` dizisi gönderildiyse onu önceliklendir, yoksa `shopCardsData` kullan
    const sourceCards =
      Array.isArray(initialCards) && initialCards.length > 0
        ? initialCards
        : shopCardsData;

    setCards(Array.isArray(sourceCards) ? sourceCards : []);
    setIsLoading(false);
  }, [initialCards]);

  // Veri yüklenirken iki sütunlu iskelet alanı gösterilir
  if (isLoading) {
    return (
      <section className="w-full max-w-[1440px] mx-auto bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="h-[300px] bg-[#EAEAEA] animate-pulse"
            />
          ))}
        </div>
      </section>
    );
  }

  // Gösterilecek kart yoksa bileşen boş döner
  if (!cards.length) {
    return null;
  }

  return (
    <section className="w-full max-w-[1440px] mx-auto bg-white">
      {/* Masaüstünde yan yana iki eşit sütun (1440x300 bandına uygun) */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {cards.map((card, index) => {
          // Farklı veri şekillerine karşı güvenli alan okuma
          const imageSrc = card.imageUrl ?? card.image;
          const targetLink = card.link ?? '/shop';

          // Yalnızca "Elements Style" başlığını iki satıra (Elements / Style) ayırıyoruz
          const isElementsStyle = card.title === 'Elements Style';
          const [firstWord, ...restWords] = (card.title ?? '').split(' ');

          return (
            <article
              key={card.id ?? index}
              className="relative w-full h-[300px] overflow-hidden bg-[#F5F5F5] group"
            >
              {/* Arka plan / kart görseli */}
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={card.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-[#737373]">
                  Kart Görseli
                </div>
              )}

              {/* Görselin üzerine binen, sağa dayalı metin ve bağlantı bloğu */}
              <div className="relative z-10 h-full -mt-[300px] flex flex-col justify-center items-end pr-6 md:pr-10 pl-[45%] text-right text-[#252B42] gap-2">
                {/* Üst alt-başlık  h6: ör. "Ends Today", "Your Space") */}
                {card.subtitle && (
                  <h6 className="text-xs font-bold leading-4 tracking-[0.2px] text-[#737373]">
                    {card.subtitle}
                  </h6>
                )}

                {/* Ana başlık  "Elements Style" alt alta iki satır, diğerleri tek satır */}
                <h2 className="whitespace-normal text-3xl md:text-4xl lg:text-[42px] font-bold leading-tight tracking-[0.2px] text-[#252B42]">
                  {isElementsStyle && restWords.length > 0 ? (
                    <>
                      {firstWord}
                      <br />
                      {restWords.join(' ')}
                    </>
                  ) : (
                    card.title
                  )}
                </h2>

                <Link
                  to={targetLink}
                  className="mt-1 text-xs font-bold leading-4 tracking-[0.2px] text-[#252B42] hover:text-[#23A6F0] transition-colors"
                >
                  {card.ctaText ?? 'Explore Items'}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ShopCardsPage;