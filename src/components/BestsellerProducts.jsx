// components/BestsellerProducts.jsx
import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { bestsellerProductsData } from '../data/contentData';

const BestsellerProducts = ({ products: initialProducts }) => {
  const [products, setProducts] = useState(
    Array.isArray(initialProducts) ? initialProducts : []
  );
  const [isLoading, setIsLoading] = useState(!initialProducts?.length);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    try {
      const sourceData =
        Array.isArray(initialProducts) && initialProducts.length > 0
          ? initialProducts
          : bestsellerProductsData;

      setProducts(Array.isArray(sourceData) ? sourceData : []);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, [initialProducts]);

  if (isLoading) {
    return (
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-[1050px] mx-auto text-center text-sm text-[#737373]">
          Ürünler yükleniyor...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-[1050px] mx-auto text-center text-sm text-red-600">
          Ürünler yüklenirken bir hata oluştu.
        </div>
      </section>
    );
  }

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

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[30px] gap-y-12">
          {products.map((product, index) => (
            <ProductCard
              key={product.id ?? index}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestsellerProducts;