import React from 'react';
import { Link } from 'react-router-dom';

const formatPrice = (value, currency = 'USD') => {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return value ?? '';
  }

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(value);
  } catch {
    return `$${value.toFixed(2)}`;
  }
};

const ProductCard = ({ product }) => {
  if (!product) return null;

  const {
    id,
    title = '',
    department = '',
    description = '',
    price,
    oldPrice,
    currency = 'USD',
    image,
    imageUrl,
    colors = [],
  } = product;

  const resolvedImage = imageUrl ?? image;
  const formattedPrice =
    price !== null && price !== undefined ? formatPrice(price, currency) : '';
  const formattedOldPrice =
    oldPrice !== null && oldPrice !== undefined
      ? formatPrice(oldPrice, currency)
      : null;

  return (
    <Link
      to={`/product/${id}`}
      className="w-full bg-white flex flex-col items-center group"
    >
      {/* Görsel Alanı */}
      <div className="w-full h-[427px] bg-[#F6F6F6] overflow-hidden">
        {resolvedImage ? (
          <img
            src={resolvedImage}
            alt={title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm font-medium text-[#737373]">
            Görsel Yok
          </div>
        )}
      </div>

      {/* İçerik Alanı */}
      <div className="w-full px-6 pt-6 pb-9 flex flex-col items-center text-center gap-2">
        {title && (
          <h5 className="text-base font-bold tracking-[0.1px] text-[#252B42]">
            {title}
          </h5>
        )}

        {department && (
          <span className="text-sm font-bold tracking-[0.2px] text-[#737373]">
            {department}
          </span>
        )}

        {description && (
          <p className="text-sm text-[#737373] line-clamp-2 max-w-[240px]">
            {description}
          </p>
        )}

        {(formattedOldPrice || formattedPrice) && (
          <div className="flex items-center justify-center gap-1.5 pt-1 text-base font-bold tracking-[0.1px]">
            {formattedOldPrice && (
              <span className="text-[#BDBDBD] line-through">
                {formattedOldPrice}
              </span>
            )}
            {formattedPrice && (
              <span className="text-[#23856D]">{formattedPrice}</span>
            )}
          </div>
        )}

        {colors.length > 0 && (
          <div className="flex items-center justify-center gap-1.5 pt-1">
            {colors.map((hex, index) => (
              <span
                key={`${hex}-${index}`}
                style={{ backgroundColor: hex }}
                className="w-4 h-4 rounded-full inline-block"
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;