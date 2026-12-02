import React from 'react';
import ProductCard from './ProductCard';

const imageModules = import.meta.glob('../assets/products/product-*.jpg', {
  eager: true,
  import: 'default',
});

const productImages = Object.keys(imageModules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((key) => imageModules[key]);

// Çok Satan Ürünler (Bestseller Products) bölümü: başlık ve 8'li ürün yapısı
const BestsellerProducts = () => {
  const products = productImages.map((img, index) => ({
    id: index + 1,
    title: 'Graphic Design',
    department: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
    image: img,
  }));

  return (
    <section className="w-full bg-white py-20 px-6">
      <div className="max-w-[1050px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col items-center text-center gap-2.5">
          <h4 className="text-xl font-normal tracking-[0.2px] text-[#737373]">
            Featured Products
          </h4>
          <h3 className="text-2xl font-bold tracking-[0.1px] text-[#252B42]">
            BESTSELLER PRODUCTS
          </h3>
          <p className="text-sm text-[#737373]">
            Problems trying to resolve the conflict between
          </p>
        </div>

        {/* Masaüstünde 4 sütunlu (8 ürün için 2 satırlık) ürün kartı ızgarası */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[30px] gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestsellerProducts;