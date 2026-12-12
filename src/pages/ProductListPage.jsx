import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productsData, shopPageCardsData } from '../data/contentData';

const PAGE_SIZE = 12;

const ProductListPage = ({ products, categories }) => {
  const { category } = useParams();

  const sourceProducts = useMemo(() => {
    if (Array.isArray(products) && products.length > 0) return products;
    return Array.isArray(productsData) ? productsData : [];
  }, [products]);

  const sourceCategories = useMemo(() => {
    if (Array.isArray(categories) && categories.length > 0) return categories;
    return Array.isArray(shopPageCardsData) ? shopPageCardsData : [];
  }, [categories]);

  const [selectedCategory, setSelectedCategory] = useState(category || null);
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setSelectedCategory(category || null);
    setCurrentPage(1);
  }, [category]);

  const filteredProducts = useMemo(() => {
    let list = [...sourceProducts];

    if (selectedCategory) {
      const target = String(selectedCategory).toLowerCase();
      list = list.filter((item) => {
        const valuesToCheck = [
          item.categoryId,
          item.category,
          item.categorySlug,
          item.slug,
          item.gender,
        ]
          .filter(Boolean)
          .map((v) => String(v).toLowerCase());

        return valuesToCheck.includes(target);
      });
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => Number(a.price ?? 0) - Number(b.price ?? 0));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => Number(b.price ?? 0) - Number(a.price ?? 0));
    }

    return list;
  }, [sourceProducts, selectedCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  const handleCategoryClick = (catKey) => {
    setSelectedCategory((prev) => (prev === catKey ? null : catKey));
    setCurrentPage(1);
  };

  return (
    <div className="w-full bg-white text-[#252B42]">
      {/* Shop Başlık ve Breadcrumb */}
      <section className="bg-[#FAFAFA] py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-[0.1px] text-[#252B42]">
            Shop
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-sm font-bold"
          >
            <Link to="/" className="text-[#252B42] hover:text-[#23A6F0]">
              Home
            </Link>
            <span className="text-[#BDBDBD]">{'>'}</span>
            <span className="text-[#BDBDBD]">Shop</span>
          </nav>
        </div>
      </section>

      {/* Kategori Kartları */}
      {sourceCategories.length > 0 && (
        <section className="bg-[#FAFAFA] pb-12">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sourceCategories.slice(0, 4).map((cat, idx) => {
                const key = cat.id ?? cat.slug ?? cat.title ?? cat.label ?? idx;
                const isActive = selectedCategory === key;
                const imgSrc = cat.imageUrl ?? cat.image;
                const catTitle = cat.title || cat.label || 'CLOTHS';

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleCategoryClick(key)}
                    className={`relative h-[220px] sm:h-[240px] w-full overflow-hidden text-white bg-[#E5E5E5] group cursor-pointer ${
                      isActive ? 'ring-2 ring-[#23A6F0]' : ''
                    }`}
                  >
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={catTitle}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#737373]" />
                    )}
                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center gap-1.5 px-2 text-center">
                      <span className="text-base font-bold uppercase tracking-[0.1px] drop-shadow-sm">
                        {catTitle}
                      </span>
                      {cat.itemCount !== undefined && (
                        <span className="text-sm font-medium drop-shadow-sm">
                          {cat.itemCount} Items
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Filtre ve Görünüm Çubuğu */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm font-bold text-[#737373]">
            Showing all {filteredProducts.length} results
          </p>

          <div className="flex items-center gap-3 text-sm font-bold text-[#737373]">
            <span>Views:</span>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid görünümü"
              className={`p-2 border rounded cursor-pointer ${
                viewMode === 'grid'
                  ? 'border-[#252B42] text-[#252B42]'
                  : 'border-[#ECECEC] text-[#737373]'
              }`}
            >
              ▦
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="Liste görünümü"
              className={`p-2 border rounded cursor-pointer ${
                viewMode === 'list'
                  ? 'border-[#252B42] text-[#252B42]'
                  : 'border-[#ECECEC] text-[#737373]'
              }`}
            >
              ☰
            </button>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Sıralama"
              className="h-11 px-3 bg-[#F9F9F9] border border-[#DDDDDD] rounded text-sm text-[#737373]"
            >
              <option value="default">Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory(null);
                setSortBy('default');
                setCurrentPage(1);
              }}
              className="h-11 px-5 bg-[#23A6F0] text-white text-sm font-bold rounded cursor-pointer hover:opacity-95"
            >
              Filter
            </button>
          </div>
        </div>
      </section>

      {/* Ürün Listesi ve Sayfalama */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        {paginatedProducts.length > 0 ? (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'
                : 'grid grid-cols-1 md:grid-cols-2 gap-6'
            }
          >
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-sm font-bold text-[#737373]">
            Gösterilecek ürün bulunamadı.
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center">
            <div className="inline-flex border border-[#BDBDBD] rounded overflow-hidden text-sm font-bold">
              <button
                type="button"
                onClick={() => setCurrentPage(1)}
                disabled={safePage === 1}
                className="px-4 py-3 text-[#BDBDBD] bg-[#F3F3F3] border-r border-[#BDBDBD] disabled:opacity-60 cursor-pointer"
              >
                First
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-3 border-r border-[#BDBDBD] cursor-pointer ${
                    safePage === page
                      ? 'bg-[#23A6F0] text-white'
                      : 'bg-white text-[#23A6F0] hover:bg-[#F9F9F9]'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={safePage === totalPages}
                className="px-4 py-3 text-[#23A6F0] bg-white hover:bg-[#F9F9F9] disabled:opacity-60 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductListPage;