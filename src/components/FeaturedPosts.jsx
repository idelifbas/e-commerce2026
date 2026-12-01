import React from 'react';
import { AlarmClock, AreaChart, ChevronRight } from 'lucide-react';
// Görsellerini eklediğinde import satırlarını açabilirsin:
// import post1Img from '../assets/blog-1.jpg';
// import post2Img from '../assets/blog-2.jpg';
// import post3Img from '../assets/blog-3.jpg';

// Öne çıkan blog/yazı kartları bölümü (desktop-blog-3)
const FeaturedPosts = ({ onSelectPost }) => {
  // Blog kartı verileri
  const posts = [
    {
      id: 1,
      badge: 'NEW',
      tags: ['Google', 'Trending', 'New'],
      title: "Loudest à la Madison #1 (L'integral)",
      excerpt:
        'We focus on ergonomics and meeting you where you work. It’s only a keystroke away.',
      date: '22 April 2021',
      commentsCount: 10,
      image: '',
    },
    {
      id: 2,
      badge: 'NEW',
      tags: ['Google', 'Trending', 'New'],
      title: "Loudest à la Madison #1 (L'integral)",
      excerpt:
        'We focus on ergonomics and meeting you where you work. It’s only a keystroke away.',
      date: '22 April 2021',
      commentsCount: 10,
      image: '',
    },
    {
      id: 3,
      badge: 'NEW',
      tags: ['Google', 'Trending', 'New'],
      title: "Loudest à la Madison #1 (L'integral)",
      excerpt:
        'We focus on ergonomics and meeting you where you work. It’s only a keystroke away.',
      date: '22 April 2021',
      commentsCount: 10,
      image: '',
    },
  ];

  return (
    <section className="w-full bg-white py-20 md:py-28 px-6">
      <div className="max-w-[1050px] mx-auto flex flex-col gap-20">
        {/* Bölüm üst başlığı */}
        <div className="flex flex-col items-center text-center gap-2.5">
          <h6 className="text-sm font-bold tracking-[0.2px] text-[#23A6F0]">
            Practice Advice
          </h6>
          <h3 className="text-3xl md:text-[40px] font-bold leading-[1.25] tracking-[0.2px] text-[#252B42]">
            Featured Posts
          </h3>
          <p className="text-sm leading-5 tracking-[0.2px] text-[#737373] max-w-[460px]">
            Problems trying to resolve the conflict between the two major realms
            of Classical physics: Newtonian mechanics
          </p>
        </div>

        {/* 3 sütunlu yazı kartları */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-[30px]">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col bg-white shadow-[0px_2px_4px_rgba(0,0,0,0.1)]"
            >
              {/* Kart görseli ve sol üst NEW etiketi */}
              <div className="relative w-full h-[300px] bg-[#F3F3F3] overflow-hidden">
                {post.badge && (
                  <span className="absolute top-5 left-5 bg-[#E74040] text-white text-sm font-bold tracking-[0.2px] uppercase px-2.5 py-0.5 rounded-[3px] shadow-sm z-10">
                    {post.badge}
                  </span>
                )}

                {post.image ? (
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-[#737373]">
                    Yazı Görseli
                  </div>
                )}
              </div>

              {/* Kart metin içeriği */}
              <div className="flex flex-col gap-2.5 p-6">
                {/* Etiketler */}
                <div className="flex items-center gap-3.5 text-xs tracking-[0.2px]">
                  {post.tags.map((tag, index) => (
                    <span
                      key={tag}
                      className={
                        index === 0 ? 'text-[#8EC2F2]' : 'text-[#737373]'
                      }
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Başlık */}
                <h4 className="text-xl font-normal leading-[30px] tracking-[0.2px] text-[#252B42]">
                  {post.title}
                </h4>

                {/* Özet */}
                <p className="text-sm leading-5 tracking-[0.2px] text-[#737373]">
                  {post.excerpt}
                </p>

                {/* Tarih ve yorum bilgisi */}
                <div className="flex items-center justify-between py-3.5 text-xs tracking-[0.2px] text-[#737373]">
                  <div className="flex items-center gap-1.5">
                    <AlarmClock className="w-4 h-4 text-[#23A6F0] shrink-0" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <AreaChart className="w-4 h-4 text-[#23856D] shrink-0" />
                    <span>{post.commentsCount} comments</span>
                  </div>
                </div>

                {/* Learn More bağlantısı */}
                <button
                  type="button"
                  onClick={() => onSelectPost?.(post)}
                  className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.2px] text-[#737373] hover:text-[#252B42] transition-colors w-fit cursor-pointer"
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-4 h-4 text-[#23A6F0]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;