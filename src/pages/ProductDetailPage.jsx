import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productsData } from '../data/contentData';

const ProductDetailPage = ({ products }) => {
  // URL parametresinden ürün id'sini alır
  const { id } = useParams();

  // Dışarıdan prop gelmezse veriyi doğrudan contentData'daki productsData'dan alır
  const sourceProducts = useMemo(() => {
    if (Array.isArray(products) && products.length > 0) return products;
    return Array.isArray(productsData) ? productsData : [];
  }, [products]);

  // URL'deki id ile eşleşen ürünü bulur; bulunamazsa ilk ürünü gösterir
  const product = useMemo(() => {
    if (!sourceProducts.length) return null;
    return (
      sourceProducts.find((item) => String(item.id) === String(id)) ||
      sourceProducts[0]
    );
  }, [sourceProducts, id]);

  // Ürüne ait çoklu görselleri (images / gallery) ve tekil görselleri birleştirir
  const gallery = useMemo(() => {
    if (!product) return [];

    const rawList = [
      ...(Array.isArray(product.images) ? product.images : []),
      ...(Array.isArray(product.gallery) ? product.gallery : []),
      product.imageUrl,
      product.image,
    ];

    return [...new Set(rawList.filter(Boolean))];
  }, [product]);

  // Ürün renk seçeneklerini belirler; yoksa varsayılan renk paletini kullanır
  const colors = useMemo(() => {
    if (
      product?.colors &&
      Array.isArray(product.colors) &&
      product.colors.length > 0
    ) {
      return product.colors;
    }
    return ['#23A6F0', '#2DC071', '#E77C40', '#252B42'];
  }, [product]);

  // Aktif görsel indexi, seçili renk ve açık olan detay sekmesi state'leri
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [activeTab, setActiveTab] = useState('description');

  // Ürün id'si her değiştiğinde seçimleri sıfırlar ve sayfayı en üste kaydırır
  useEffect(() => {
    setActiveImage(0);
    setSelectedColor(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  // Alt bölümdeki çok satanlar listesi için ilk 8 ürünü hazırlar
  const bestsellerProducts = useMemo(
    () => sourceProducts.slice(0, 8),
    [sourceProducts]
  );

  // Ürün verisi hiç bulunamazsa kullanıcıyı mağazaya yönlendiren ekranı döner
  if (!product) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-[#252B42] mb-4">
          Ürün bulunamadı
        </h2>
        <Link
          to="/product"
          className="inline-block px-6 py-3 bg-[#23A6F0] text-white text-sm font-bold rounded"
        >
          Mağazaya Dön
        </Link>
      </section>
    );
  }

  const activeColorValue = selectedColor ?? colors[0];
  const safeImageIndex = activeImage < gallery.length ? activeImage : 0;

  // Ana görsel galerisinde önceki/sonraki görsele geçiş fonksiyonları
  const handlePrevImage = () => {
    if (gallery.length <= 1) return;
    setActiveImage((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    if (gallery.length <= 1) return;
    setActiveImage((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full bg-white text-[#252B42]">
      {/* BÖLÜM 1 BAŞLANGICI: Breadcrumb ve Ürün Üst Detay Alanı */}
      <section className="bg-[#FAFAFA] pb-12">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center md:justify-start gap-2 text-sm font-bold"
          >
            <Link to="/" className="text-[#252B42] hover:text-[#23A6F0]">
              Home
            </Link>
            <span className="text-[#BDBDBD]">{'>'}</span>
            <Link to="/product" className="text-[#BDBDBD] hover:text-[#252B42]">
              Shop
            </Link>
          </nav>
        </div>

        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Sol Sütun Başlangıcı: Ana Ürün Görseli ve Küçük Önizleme Galeri Şeridi */}
          <div className="flex flex-col gap-4 min-w-0">
            <div className="relative w-full h-[340px] sm:h-[420px] lg:h-[460px] bg-white border border-[#ECECEC] overflow-hidden rounded-[5px] flex items-center justify-center">
              {gallery[safeImageIndex] ? (
                <img
                  src={gallery[safeImageIndex]}
                  alt={product.title || 'Product'}
                  className="max-w-full max-h-full w-full h-full object-contain object-center p-3"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-[#737373]">
                  Görsel Yok
                </div>
              )}

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Önceki görsel"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/35 text-white text-2xl flex items-center justify-center cursor-pointer hover:bg-black/50"
                  >
                    {'‹'}
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Sonraki görsel"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/35 text-white text-2xl flex items-center justify-center cursor-pointer hover:bg-black/50"
                  >
                    {'›'}
                  </button>
                </>
              )}
            </div>

            {/* Birden fazla görsel varsa altta küçük önizleme kutularını listeler */}
            {gallery.length > 0 && (
              <div className="flex items-center gap-3 overflow-x-auto py-1">
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`w-[100px] h-[75px] shrink-0 overflow-hidden bg-white border border-[#ECECEC] flex items-center justify-center cursor-pointer transition-all ${
                      safeImageIndex === idx
                        ? 'opacity-100 ring-2 ring-[#23A6F0]'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${product.title || 'Product'} ${idx + 1}`}
                      className="w-full h-full object-contain object-center p-1"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sağ Sütun Başlangıcı: Başlık, Puan, Fiyat, Stok, Renk ve Aksiyon Butonları */}
          <div className="flex flex-col gap-3 pt-2 px-1 min-w-0">
            <h4 className="text-xl font-normal tracking-[0.2px] text-[#252B42]">
              {product.title}
            </h4>

            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1 text-[#F3CD03] text-base">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>☆</span>
              </div>
              <span className="text-sm font-bold text-[#737373]">
                {product.reviewCount ?? 10} Reviews
              </span>
            </div>

            {product.price !== undefined && (
              <div className="pt-2 text-2xl font-bold tracking-[0.1px] text-[#252B42]">
                $
                {Number(product.price).toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                })}
              </div>
            )}

            <div className="text-sm font-bold tracking-[0.2px] text-[#737373]">
              Availability :{' '}
              <span className="text-[#23A6F0]">
                {product.inStock === false ? 'Out of Stock' : 'In Stock'}
              </span>
            </div>

            <p className="pt-3 pb-5 text-sm leading-5 text-[#858585] border-b border-[#BDBDBD]">
              {product.description ||
                'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.'}
            </p>

            {/* Renk seçici daireler */}
            {colors.length > 0 && (
              <div className="flex items-center gap-2.5 pt-3">
                {colors.map((hex, index) => (
                  <button
                    key={`${hex}-${index}`}
                    type="button"
                    onClick={() => setSelectedColor(hex)}
                    style={{ backgroundColor: hex }}
                    aria-label={`Renk ${hex}`}
                    className={`w-[30px] h-[30px] rounded-full cursor-pointer transition-transform ${
                      activeColorValue === hex
                        ? 'ring-2 ring-offset-2 ring-[#252B42] scale-105'
                        : ''
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Ana aksiyon ve hızlı işlem butonları */}
            <div className="flex flex-wrap items-center gap-2.5 pt-8">
              <button
                type="button"
                className="px-5 py-2.5 bg-[#23A6F0] text-white text-sm font-bold rounded-[5px] cursor-pointer hover:opacity-95"
              >
                Select Options
              </button>

              <button
                type="button"
                aria-label="Favorilere ekle"
                className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center text-[#252B42] hover:border-[#23A6F0] cursor-pointer"
              >
                ♡
              </button>

              <button
                type="button"
                aria-label="Sepete ekle"
                className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center text-[#252B42] hover:border-[#23A6F0] cursor-pointer"
              >
                🛒
              </button>

              <button
                type="button"
                aria-label="Hızlı bakış"
                className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center text-[#252B42] hover:border-[#23A6F0] cursor-pointer"
              >
                👁
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 2 BAŞLANGICI: Sekmeli Açıklama, Ek Bilgi ve Yorumlar Alanı */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 pb-6 border-b border-[#ECECEC] text-sm font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('description')}
            className={`cursor-pointer ${
              activeTab === 'description'
                ? 'text-[#252B42] underline underline-offset-8'
                : 'text-[#737373]'
            }`}
          >
            Description
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('additional')}
            className={`cursor-pointer ${
              activeTab === 'additional'
                ? 'text-[#252B42] underline underline-offset-8'
                : 'text-[#737373]'
            }`}
          >
            Additional Information
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`cursor-pointer ${
              activeTab === 'reviews'
                ? 'text-[#252B42] underline underline-offset-8'
                : 'text-[#737373]'
            }`}
          >
            Reviews{' '}
            <span className="text-[#23856D]">({product.reviewCount ?? 0})</span>
          </button>
        </div>

        {/* Description sekmesi içeriği */}
        {activeTab === 'description' && (
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="w-full h-[320px] sm:h-[372px] rounded-[5px] overflow-hidden bg-white border border-[#ECECEC] shadow-sm flex items-center justify-center">
              {gallery[0] ? (
                <img
                  src={gallery[0]}
                  alt={product.title || 'Product detail'}
                  className="max-w-full max-h-full w-full h-full object-contain object-center p-3"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-[#737373]">
                  Detay Görseli
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5">
              <h3 className="text-2xl font-bold text-[#252B42]">
                the quick fox jumps over
              </h3>
              <p className="text-sm leading-5 text-[#737373]">
                Met minim Mollie non desert Alamo est sit cliquey dolor do met
                sent. RELIT official consequent door ENIM RELIT Mollie.
                Excitation venial consequent sent nostrum met.
              </p>
              <p className="text-sm leading-5 text-[#737373]">
                Met minim Mollie non desert Alamo est sit cliquey dolor do met
                sent. RELIT official consequent door ENIM RELIT Mollie.
                Excitation venial consequent sent nostrum met.
              </p>
              <p className="text-sm leading-5 text-[#737373]">
                Met minim Mollie non desert Alamo est sit cliquey dolor do met
                sent. RELIT official consequent door ENIM RELIT Mollie.
                Excitation venial consequent sent nostrum met.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-bold text-[#252B42]">
                  the quick fox jumps over
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm font-bold text-[#737373]">
                  <li className="flex items-center gap-3">
                    <span>{'>'}</span>
                    <span>the quick fox jumps over the lazy dog</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>{'>'}</span>
                    <span>the quick fox jumps over the lazy dog</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>{'>'}</span>
                    <span>the quick fox jumps over the lazy dog</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>{'>'}</span>
                    <span>the quick fox jumps over the lazy dog</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-bold text-[#252B42]">
                  the quick fox jumps over
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm font-bold text-[#737373]">
                  <li className="flex items-center gap-3">
                    <span>{'>'}</span>
                    <span>the quick fox jumps over the lazy dog</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>{'>'}</span>
                    <span>the quick fox jumps over the lazy dog</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>{'>'}</span>
                    <span>the quick fox jumps over the lazy dog</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Additional Information sekmesi içeriği */}
        {activeTab === 'additional' && (
          <div className="pt-8 max-w-2xl mx-auto text-sm text-[#737373] space-y-3">
            <p>
              <strong className="text-[#252B42]">Department:</strong>{' '}
              {product.department || 'General'}
            </p>
            <p>
              <strong className="text-[#252B42]">Available Colors:</strong>{' '}
              {colors.length} options
            </p>
          </div>
        )}

        {/* Reviews sekmesi içeriği */}
        {activeTab === 'reviews' && (
          <div className="pt-8 max-w-2xl mx-auto text-sm text-[#737373]">
            Henüz yazılı müşteri yorumu bulunmuyor.
          </div>
        )}
      </section>

      {/* BÖLÜM 3 BAŞLANGICI: Bestseller Products Listesi */}
      {bestsellerProducts.length > 0 && (
        <section className="bg-[#FAFAFA] py-12">
          <div className="max-w-6xl mx-auto px-4">
            <h3 className="text-2xl font-bold tracking-[0.1px] text-[#252B42] pb-6 border-b border-[#ECECEC] mb-8">
              BESTSELLER PRODUCTS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {bestsellerProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetailPage;