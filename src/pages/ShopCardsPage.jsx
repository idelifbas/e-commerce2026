import React from "react";
import { shopPageCardsData } from "../data/contentData";

const ShopCardsPage = ({ cards, onSelectCard }) => {
  const items = (
    Array.isArray(cards) && cards.length > 0
      ? cards
      : Array.isArray(shopPageCardsData)
      ? shopPageCardsData
      : []
  ).slice(0, 4);

  const handleCardClick = (card) => {
    if (typeof onSelectCard === "function") {
      onSelectCard(card);
    }
  };

  return (
    <section className="w-full bg-[#FAFAFA] py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((card, index) => {
            const title = card.title || card.label || "SHOP";
            const imgSrc = card.imageUrl || card.image;

            return (
              <button
                key={card.id ?? index}
                type="button"
                onClick={() => handleCardClick(card)}
                className="relative h-[260px] sm:h-[300px] lg:h-[330px] w-full overflow-hidden bg-[#E5E5E5] text-white group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#23A6F0]"
              >
                {imgSrc ? (
                  <img
                    src={imgSrc}
                    alt={title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-[#737373]" />
                )}

                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex flex-col items-center justify-center gap-2 px-4 text-center">
                  {card.subtitle && (
                    <span className="text-xs font-bold uppercase tracking-[0.2px] text-white/90">
                      {card.subtitle}
                    </span>
                  )}

                  <span className="text-2xl font-bold uppercase tracking-[0.1px] drop-shadow-sm">
                    {title}
                  </span>

                  {card.ctaText && (
                    <span className="mt-1 inline-block border border-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2px] text-white group-hover:bg-white group-hover:text-[#252B42] transition-colors">
                      {card.ctaText}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ShopCardsPage;