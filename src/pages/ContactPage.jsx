import React from 'react';
import { contactPageData } from '../data/contentData';

const ContactPage = () => {
  // Arka plan görseli ve ofis listesi contentData.js içindeki contactPageData'dan alınır
  const bgUrl = contactPageData?.backgroundImageUrl || '';
  const offices = Array.isArray(contactPageData?.offices)
    ? contactPageData.offices
    : [];

  return (
    <section className="relative w-full min-h-[580px] lg:min-h-[757px] overflow-hidden bg-[#0A4D68] text-white flex items-center">
      {/* Arka plan görseli */}
      {bgUrl && (
        <img
          src={bgUrl}
          alt="Contact us background"
          className="absolute inset-0 w-full h-full object-cover object-right"
        />
      )}

      {/* Görseldeki mavi/turkuaz tonlu degrade katman */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#063A52]/95 via-[#0B668A]/80 to-[#0EA5E9]/45"
      />

      {/* İçerik konteyneri */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 sm:px-10 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Sol alan: CONTACT US başlığı, açıklama ve buton */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <h2 className="text-4xl sm:text-[44px] font-bold leading-[54px] tracking-[0.2px] mb-4">
            CONTACT US
          </h2>

          <p className="text-sm leading-5 tracking-[0.2px] text-white/90 max-w-[270px] mb-7">
            Problems trying to resolve the conflict between the two major realms
            of Classical physics: Newtonian mechanics
          </p>

          <button
            type="button"
            className="px-8 py-3.5 bg-[#23A6F0] hover:bg-[#1b93d8] text-white text-sm font-bold tracking-[0.2px] rounded-[5px] transition-colors cursor-pointer"
          >
            CONTACT US
          </button>
        </div>

        {/* Sağ alan: 2x2 ofis listesi */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12 max-w-[540px] lg:ml-auto">
          {offices.map((office) => (
            <div key={office.city} className="flex flex-col gap-2 text-left">
              <h3 className="text-2xl font-bold leading-8 tracking-[0.1px] mb-1">
                {office.city}
              </h3>
              <p className="text-sm font-bold leading-5 tracking-[0.2px] text-white/95">
                {office.addressLine1}
              </p>
              <p className="text-sm font-bold leading-5 tracking-[0.2px] text-white/95">
                {office.addressLine2}
              </p>
              <p className="text-sm font-bold leading-5 tracking-[0.2px] text-white/95">
                {office.phone}
              </p>
              <p className="text-sm font-bold leading-5 tracking-[0.2px] text-white/95">
                {office.fax}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactPage;