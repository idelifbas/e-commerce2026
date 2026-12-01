import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import facebookIcon from '../assets/icons/facebook.svg';
import instagramIcon from '../assets/icons/instagram.svg';
import twitterIcon from '../assets/icons/twitter.svg';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const footerColumns = [
    {
      title: 'Company Info',
      links: [
        { label: 'About Us', to: '/about' },
        { label: 'Carrier', to: '/carrier' },
        { label: 'We are hiring', to: '/hiring' },
        { label: 'Blog', to: '/blog' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'About Us', to: '/legal/about' },
        { label: 'Carrier', to: '/legal/carrier' },
        { label: 'We are hiring', to: '/legal/hiring' },
        { label: 'Blog', to: '/legal/blog' },
      ],
    },
    {
      title: 'Features',
      links: [
        { label: 'Business Marketing', to: '/features/marketing' },
        { label: 'User Analytic', to: '/features/analytics' },
        { label: 'Live Chat', to: '/features/live-chat' },
        { label: 'Unlimited Support', to: '/features/support' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'IOS & Android', to: '/resources/mobile' },
        { label: 'Watch a Demo', to: '/resources/demo' },
        { label: 'Customers', to: '/resources/customers' },
        { label: 'API', to: '/resources/api' },
      ],
    },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full flex flex-col bg-white">
      {/* 1. Üst Logo ve Sosyal Medya Bandı */}
      <div className="w-full bg-[#FAFAFA] px-6">
        <div className="max-w-6xl mx-auto py-10 border-b border-[#E6E6E6] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-[#252B42]"
          >
            Bandage
          </Link>

          <div className="flex items-center gap-5">
            <a
              href="#facebook"
              aria-label="Facebook"
              className="hover:opacity-80 transition-opacity"
            >
              <img src={facebookIcon} alt="Facebook" className="w-5 h-5" />
            </a>
            <a
              href="#instagram"
              aria-label="Instagram"
              className="hover:opacity-80 transition-opacity"
            >
              <img src={instagramIcon} alt="Instagram" className="w-5 h-5" />
            </a>
            <a
              href="#twitter"
              aria-label="Twitter"
              className="hover:opacity-80 transition-opacity"
            >
              <img src={twitterIcon} alt="Twitter" className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. Orta Sütunlar ve Bülten Formu */}
      <div className="w-full bg-white px-6 py-12">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between gap-10">
          <div className="flex flex-col sm:flex-row flex-wrap gap-8 lg:gap-12 flex-1">
            {footerColumns.map((col) => (
              <div
                key={col.title}
                className="flex flex-col gap-4 min-w-[130px]"
              >
                <h3 className="text-base font-bold text-[#252B42]">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm font-bold text-[#737373]">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className="hover:text-[#252B42] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Get In Touch */}
          <div className="w-full lg:w-80 flex flex-col gap-4">
            <h3 className="text-base font-bold text-[#252B42]">
              Get In Touch
            </h3>

            <form
              onSubmit={handleSubscribe}
              className="w-full flex items-stretch"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Your Email"
                required
                className="flex-1 min-w-0 px-4 py-3 text-sm bg-[#F9F9F9] text-[#737373] border border-[#E6E6E6] rounded-l-md focus:outline-none focus:border-[#23A6F0]"
              />
              <button
                type="submit"
                className="px-5 py-3 text-sm font-normal bg-[#23A6F0] text-white border border-[#23A6F0] rounded-r-md hover:opacity-90 transition-opacity cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>

            <p className="text-xs text-[#737373]">
              {subscribed
                ? 'Abonelik kaydın alındı.'
                : 'Lore imp sum dolor Amit'}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Alt Telif Şeridi */}
      <div className="w-full bg-[#FAFAFA] px-6 py-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm font-bold text-[#737373]">
          <span>Made With Love By Finland All Right Reserved</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;