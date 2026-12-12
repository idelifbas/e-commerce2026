// src/data/contentData.js
// Geçici (mock) sayfa içerik verileri: hero slider, editörün seçimi, çok satan ürünler,
// klasik ürün slider'ı, tanıtım bandı, öne çıkan yazılar ve shop kartları.

import menImg from "../assets/editors-men.jpg";
import womenImg from "../assets/editors-women.jpg";
import accessoriesImg from "../assets/editors-accessories.jpg";
import kidsImg from "../assets/editors-kids.jpg";
import classicProductImg from "../assets/klasik-slide.png";
import promoBannerImg from "../assets/neural.jpg";
import post1Img from "../assets/pictures/blog-1.jpg";
import post2Img from "../assets/pictures/blog-2.jpg";
import post3Img from "../assets/pictures/blog-3.jpg";

// Ürün görsellerini dosya adına göre (product-1 ... product-8) sıralı diziye çevirir
const productImageModules = import.meta.glob("../assets/products/product-*.jpg", {
  eager: true,
  import: "default",
});

const productImages = Object.keys(productImageModules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((key) => productImageModules[key]);

export const heroSlidesData = [
  {
    id: 1,
    season: "SUMMER 2020",
    title: "NEW COLLECTION",
    description:
      "We know how large objects will act, but things on a small scale.",
    ctaText: "SHOP NOW",
    ctaLink: "/shop",
    imageUrl:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 2,
    season: "SUMMER 2020",
    title: "NEW COLLECTION",
    description:
      "We know how large objects will act, but things on a small scale.",
    ctaText: "SHOP NOW",
    ctaLink: "/shop",
    imageUrl:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85",
  },
];

// EditorsPick bileşeninin beklediği isimle hizalandı
export const editorsPickData = [
  {
    id: "men",
    slot: "men",
    label: "MEN",
    path: "/shop/men",
    imageUrl: menImg,
    badgeClass: "px-12 py-3",
  },
  {
    id: "women",
    slot: "women",
    label: "WOMEN",
    path: "/shop/women",
    imageUrl: womenImg,
    badgeClass: "px-8 py-3",
  },
  {
    id: "accessories",
    slot: "accessories",
    label: "ACCESSORIES",
    path: "/shop/accessories",
    imageUrl: accessoriesImg,
    badgeClass: "px-6 py-3",
  },
  {
    id: "kids",
    slot: "kids",
    label: "KIDS",
    path: "/shop/kids",
    imageUrl: kidsImg,
    badgeClass: "px-9 py-3",
  },
];

// BestsellerProducts bileşeni için ürün listesi
export const bestsellerProductsData = productImages.map((img, index) => ({
  id: index + 1,
  title: "Graphic Design",
  department: "English Department",
  price: 6.48,
  oldPrice: 16.48,
  currency: "USD",
  imageUrl: img,
  colors: ["#23A6F0", "#23856D", "#E77C40", "#252B42"],
  stock: 15,
}));

// ClassicCarousel bileşeninin beklediği isimle hizalandı
export const classicCarouselData = [
  {
    id: 1,
    productId: 101,
    season: "SUMMER 2020",
    title: "Vita Classic Product",
    description:
      "We know how large objects will act, We know how are objects will act, We know",
    price: 16.48,
    currency: "USD",
    imageUrl: classicProductImg,
  },
  {
    id: 2,
    productId: 102,
    season: "SUMMER 2020",
    title: "Vita Classic Product",
    description:
      "We know how large objects will act, We know how are objects will act, We know",
    price: 16.48,
    currency: "USD",
    imageUrl: classicProductImg,
  },
];

export const promoBannerData = {
  id: 1,
  season: "SUMMER 2020",
  title: "Part of the Neural Universe",
  description:
    "We know how large objects will act, but things on a small scale.",
  primaryCtaText: "BUY NOW",
  secondaryCtaText: "READ MORE",
  primaryLink: "/shop",
  secondaryLink: "/about",
  imageUrl: promoBannerImg,
};

export const featuredPostsData = [
  {
    id: 1,
    badge: "NEW",
    tags: ["Google", "Trending", "New"],
    title: "Loudest à la Madison #1 (L'integral)",
    excerpt:
      "We focus on ergonomics and meeting you where you work. It’s only a keystroke away.",
    date: "22 April 2021",
    commentsCount: 10,
    imageUrl: post1Img,
  },
  {
    id: 2,
    badge: "NEW",
    tags: ["Google", "Trending", "New"],
    title: "Loudest à la Madison #1 (L'integral)",
    excerpt:
      "We focus on ergonomics and meeting you where you work. It’s only a keystroke away.",
    date: "22 April 2021",
    commentsCount: 10,
    imageUrl: post2Img,
  },
  {
    id: 3,
    badge: "NEW",
    tags: ["Google", "Trending", "New"],
    title: "Loudest à la Madison #1 (L'integral)",
    excerpt:
      "We focus on ergonomics and meeting you where you work. It’s only a keystroke away.",
    date: "22 April 2021",
    commentsCount: 10,
    imageUrl: post3Img,
  },
];

// Shop Cards (desktop-shop-cards-3) bölümü için veri setleri
export const shopCardsData = [
  {
    id: "elements-style",
    subtitle: "Ends Today",
    title: "Elements Style",
    ctaText: "Explore Items",
    link: "/shop/elements-style",
    imageUrl:
      "https://www.figma.com/api/mcp/asset/a0291812-65a9-4b89-bdc4-a94732ab8ef4?fuid=1708696620097751481",
  },
  {
    id: "unique-life",
    subtitle: "Your Space",
    title: "Unique Life",
    ctaText: "Explore Items",
    link: "/shop/unique-life",
    imageUrl:
      "https://www.figma.com/api/mcp/asset/df465a8b-6c4e-4269-8e72-7614072f820c?fuid=1708696620097751481",
  },
];