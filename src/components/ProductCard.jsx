import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({
  id = 1,
  title = 'Graphic Design',
  department = 'English Department',
  oldPrice = '$16.48',
  price = '$6.48',
  image,
  colors = ['#23A6F0', '#23856D', '#E77C40', '#252B42'],
}) => {
  return (
    <Link
      to={`/product/${id}`}
      className="w-full bg-white flex flex-col items-center group"
    >
      {/* Görsel Alanı (fixed-height) */}
      <div className="w-full h-[427px] bg-[#F6F6F6] overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm font-medium text-[#737373]">
            Ürün Görseli (239x427)
          </div>
        )}
      </div>

      {/* İçerik Alanı (Frame 3) */}
      <div className="w-full px-6 pt-6 pb-9 flex flex-col items-center text-center gap-2.5">
        <h5 className="text-base font-bold tracking-[0.1px] text-[#252B42]">
          {title}
        </h5>

        <span className="text-sm font-bold tracking-[0.2px] text-[#737373]">
          {department}
        </span>

        {/* Fiyatlar */}
        <div className="flex items-center justify-center gap-1.5 py-1 text-base font-bold tracking-[0.1px]">
          {oldPrice && (
            <span className="text-[#BDBDBD]">{oldPrice}</span>
          )}
          <span className="text-[#23856D]">{price}</span>
        </div>

        {/* Renk Seçenekleri */}
        <div className="flex items-center justify-center gap-1.5 pt-1">
          {colors.map((hex, index) => (
            <span
              key={index}
              style={{ backgroundColor: hex }}
              className="w-4 h-4 rounded-full inline-block"
            />
          ))}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;