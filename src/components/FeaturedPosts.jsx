import React, { useEffect, useState } from 'react';
import { AlarmClock, AreaChart, ChevronRight } from 'lucide-react';
import { featuredPostsData } from '../data/contentData';

// Öne çıkan blog/yazı kartları bölümü (desktop-blog-3)
// Yazı verisini contentData'dan useEffect ile alır (veya dışarıdan prop geçilirse onu kullanır).
const FeaturedPosts = ({
  posts: initialPosts,
  isLoading: externalLoading,
  onSelectPost,
}) => {
  const [posts, setPosts] = useState(
    Array.isArray(initialPosts) ? initialPosts : []
  );
  const [isLoading, setIsLoading] = useState(
    externalLoading ?? !initialPosts?.length
  );

  useEffect(() => {
    setIsLoading(true);

    const sourcePosts =
      Array.isArray(initialPosts) && initialPosts.length > 0
        ? initialPosts
        : featuredPostsData;

    setPosts(Array.isArray(sourcePosts) ? sourcePosts : []);
    setIsLoading(false);
  }, [initialPosts]);

  // Veri yüklenirken 3 sütunlu iskelet görünüm
  if (isLoading) {
    return (
      <section className="w-full bg-white py-20 md:py-28 px-6">
        <div className="max-w-[1050px] mx-auto flex flex-col gap-20">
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

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-[30px]">
            {[0, 1, 2].map((skeletonIdx) => (
              <div
                key={skeletonIdx}
                className="h-[520px] bg-[#F5F5F5] animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Boş liste gelirse kırılmadan güvenli çıkış sağlar
  if (!posts.length) {
    return null;
  }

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
          {posts.map((post) => {
            const imageSrc = post.imageUrl ?? post.image;
            const postTags = Array.isArray(post.tags) ? post.tags : [];
            const commentsCount = post.commentsCount ?? post.comments ?? 0;

            return (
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

                  {imageSrc ? (
                    <img
                      src={imageSrc}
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
                    {postTags.map((tag, index) => (
                      <span
                        key={`${post.id}-${tag}-${index}`}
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
                      <span>{commentsCount} comments</span>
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
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;