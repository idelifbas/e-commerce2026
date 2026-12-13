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
import mainOutfitImg from "../assets/products/product-1.jpg"; 
import detailTopImg from "../assets/products/product-2.jpg"; 
import detailPantsImg from "../assets/products/product-3.jpg"; 
import detailAccessoriesImg from "../assets/products/product-4.jpg"; 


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

// EditorsPick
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

// BestsellerProducts 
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

// ClassicCarousel 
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

// Shop Cards 
export const shopPageCardsData = [
  {
    id: "men",
    subtitle: "Ends Today",
    title: "MEN",
    ctaText: "Explore Items",
    link: "/shop/men",
    imageUrl: menImg,
  },
  {
    id: "women",
    subtitle: "Your Space",
    title: "WOMEN",
    ctaText: "Explore Items",
    link: "/shop/women",
    imageUrl: womenImg,
  },
  {
    id: "accessories",
    subtitle: "Ends Today",
    title: "ACCESSORIES",
    ctaText: "Explore Items",
    link: "/shop/accessories",
    imageUrl: accessoriesImg,
  },
  {
    id: "kids",
    subtitle: "Your Space",
    title: "KIDS",
    ctaText: "Explore Items",
    link: "/shop/kids",
    imageUrl: kidsImg,
  },
];
export const productsData = bestsellerProductsData.map((item, idx) => {
  if (item.id === 1) {
    return {
      ...item,
      category: "women",
      image: mainOutfitImg,
      images: [
        mainOutfitImg,
        detailTopImg,
        detailPantsImg,
        detailAccessoriesImg,
      ],
      colors: ["#23A6F0", "#2DC071", "#E77C40", "#252B42"],
      description:
        "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.",
    };
  }

  // Diğer ürünler için sıradaki görsellerden çoklu galeri oluşturur (en az 2-3 görsel)
  const fallbackGallery = [
    item.imageUrl,
    productImages[(idx + 1) % productImages.length],
    productImages[(idx + 2) % productImages.length],
  ].filter(Boolean);

  return {
    ...item,
    category: ["men", "women", "accessories", "kids"][idx % 4],
    image: item.imageUrl,
    images: [...new Set(fallbackGallery)],
  };
});



export const contactPageData = {
  backgroundImageUrl:
    "https://images.unsplash.com/photo-1556741533-411cf82e4e2d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D",
  offices: [
    {
      city: "Paris",
      addressLine1: "1901 Thorn ridge Cir.",
      addressLine2: "75000 Paris",
      phone: "Phone : +451 215 215",
      fax: "Fax : +451 215 215",
    },
    {
      city: "New York",
      addressLine1: "2715 Ash Dr. San Jose,",
      addressLine2: "75000 Paris",
      phone: "Phone : +451 215 215",
      fax: "Fax : +451 215 215",
    },
    {
      city: "Berlin",
      addressLine1: "4140 Parker Rd.",
      addressLine2: "75000 Paris",
      phone: "Phone : +451 215 215",
      fax: "Fax : +451 215 215",
    },
    {
      city: "London",
      addressLine1: "3517 W. Gray St. Utica,",
      addressLine2: "75000 Paris",
      phone: "Phone : +451 215 215",
      fax: "Fax : +451 215 215",
    },
  ],
};

export const teamPageData = {
  heading: "Meet Our Team",
  description:
    "Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics",
  members: [
    {
      id: 1,
      role: "Founder",
      name: "Kristin Watson",
      bio: "the quick fox jumps over the lazy dog",
      avatarUrl: "https://images.unsplash.com/photo-1758876019673-704b039d405c?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      avatarBg: "#E5E7EB",
    },
    {
      id: 2,
      role: "Founder",
      name: "Floyd Miles",
      bio: "the quick fox jumps over the lazy dog",
      avatarUrl: "https://plus.unsplash.com/premium_photo-1661541192869-f263a3d34a68?q=80&w=707&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      avatarBg: "#FACC15",
    },
    {
      id: 3,
      role: "Founder",
      name: "Eleanor Pena",
      bio: "the quick fox jumps over the lazy dog",
      avatarUrl: "https://images.unsplash.com/photo-1758691737646-79dbce8e25fb?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      avatarBg: "#7DD3FC",
    },
    {
      id: 4,
      role: "Founder",
      name: "Jane Cooper",
      bio: "the quick fox jumps over the lazy dog",
      avatarUrl: "https://images.unsplash.com/photo-1692643364123-3406d812e384?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      avatarBg: "#FBBF24",
    },
  ],
};
export const aboutPageData = {
  eyebrow: "ABOUT COMPANY",
  title: "ABOUT US",
  description:
    "We know how large objects will act, but things on a small scale",
  ctaText: "Get Quote Now",
  imageUrl: "https://plus.unsplash.com/premium_photo-1683121155720-36d1a0143217?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
};