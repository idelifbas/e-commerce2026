import React from 'react';
import { teamPageData } from '../data/contentData';

const TeamPage = () => {
  // Ekip sayfa başlığı, açıklaması ve üye listesi contentData.js'den alınır
  const heading = teamPageData?.heading || 'Meet Our Team';
  const description = teamPageData?.description || '';
  const members = Array.isArray(teamPageData?.members)
    ? teamPageData.members
    : [];

  return (
    <section className="w-full bg-white text-[#252B42] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Üst Başlık ve Açıklama Alanı */}
        <div className="text-center max-w-md mx-auto mb-14 lg:mb-20">
          <h2 className="text-3xl sm:text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42] mb-3">
            {heading}
          </h2>
          {description && (
            <p className="text-sm leading-5 tracking-[0.2px] text-[#737373]">
              {description}
            </p>
          )}
        </div>

        {/* 4 Sütunlu Ekip Kartları Grid Yapısı */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member) => (
            <article
              key={member.id || member.name}
              className="flex flex-col items-center text-center bg-white py-6 px-4 transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Dairesel Avatar Kutusu */}
              <div
                style={{ backgroundColor: member.avatarBg || '#F3F4F6' }}
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden mb-6 flex items-center justify-center shrink-0"
              >
                {member.avatarUrl ? (
                  <img
                    src={member.avatarUrl}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span className="text-xl font-bold text-[#252B42]">
                    {member.name
                      ?.split(' ')
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join('')}
                  </span>
                )}
              </div>

              {/* Unvan, İsim ve Kısa Metin */}
              <span className="text-sm font-bold leading-6 tracking-[0.2px] text-[#23A6F0] mb-1.5">
                {member.role}
              </span>

              <h3 className="text-base font-bold leading-6 tracking-[0.1px] text-[#252B42] mb-2">
                {member.name}
              </h3>

              <p className="text-sm leading-5 tracking-[0.2px] text-[#737373] max-w-[200px]">
                {member.bio}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamPage;