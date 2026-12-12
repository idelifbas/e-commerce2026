import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  User,
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
} from 'lucide-react';
import facebookIcon from '../assets/icons/facebook.svg';
import instagramIcon from '../assets/icons/instagram.svg';
import twitterIcon from '../assets/icons/twitter.svg';
import youtubeIcon from '../assets/icons/youtube.svg';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full flex flex-col bg-white">
      {/* 1. Üst Bilgi Şeridi (Sadece Desktop) */}
      <div className="hidden md:flex w-full bg-[#252B42] text-white px-8 py-3 justify-between items-center text-sm font-bold">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 shrink-0" />
            <span>(225) 555-0118</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 shrink-0" />
            <span>michelle.rivera@example.com</span>
          </div>
        </div>

        <div className="flex items-center">
          <span>Follow Us and get a chance to win 80% off</span>
        </div>

        <div className="flex items-center gap-3">
          <span>Follow Us :</span>
          <a
            href="#instagram"
            aria-label="Instagram"
            className="hover:opacity-80 transition-opacity"
          >
            <img src={instagramIcon} alt="Instagram" className="w-4 h-4 brightness-0 invert"/>
            
          </a>
          <a
            href="#youtube"
            aria-label="Youtube"
            className="w-4 h-4 brightness-0 invert"
          >
            <img src={youtubeIcon} alt="Youtube" className="w-4 h-4 brightness-0 invert" />
          </a>
          <a
            href="#facebook"
            aria-label="Facebook"
            className="hover:opacity-80 transition-opacity"
          >
            <img src={facebookIcon} alt="Facebook" className="w-4 h-4 brightness-0 invert"/>
          </a>
          <a
            href="#twitter"
            aria-label="Twitter"
            className="hover:opacity-80 transition-opacity"
          >
            <img src={twitterIcon} alt="Twitter" className="w-4 h-4 brightness-0 invert" />
          </a>
        </div>
      </div>

      {/* 2. Tek Ana Menü / Navbar */}
      <div className="w-full bg-white text-[#252B42] px-6 md:px-8 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Logo + Mobil Sağ İkonlar */}
        <div className="w-full md:w-auto flex items-center justify-between">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold tracking-tight text-[#252B42]"
          >
            Bandage
          </Link>

          <div className="flex md:hidden items-center gap-5 text-[#252B42]">
            <Link to="/search" aria-label="Search" className="hover:opacity-80">
              <Search className="w-5 h-5" />
            </Link>
            <Link to="/cart" aria-label="Cart" className="hover:opacity-80">
              <ShoppingCart className="w-5 h-5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="flex items-center justify-center"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Tek Navigasyon Listesi */}
        <nav
          className={`${
            mobileMenuOpen ? 'flex' : 'hidden'
          } md:flex flex-col md:flex-row items-center gap-6 md:gap-5 py-8 md:py-0 text-2xl md:text-sm font-normal md:font-bold text-[#737373]`}
        >
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-[#252B42] transition-colors"
          >
            Home
          </Link>
          <Link
            to="/shop-card"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-[#252B42] transition-colors"
          >
            Shop
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-[#252B42] transition-colors"
          >
            About
          </Link>
          <Link
            to="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-[#252B42] transition-colors"
          >
            Blog
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-[#252B42] transition-colors"
          >
            Contact
          </Link>
          <Link
            to="/pages"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-[#252B42] transition-colors"
          >
            Pages
          </Link>
        </nav>

        {/* Masaüstü Sağ Aksiyonlar */}
        <div className="hidden md:flex items-center gap-6 text-sm font-bold text-[#23A6F0]">
          <Link to="/login" className="flex items-center gap-1 hover:opacity-80">
            <User className="w-4 h-4 shrink-0" />
            <span>Login / Register</span>
          </Link>
          <Link to="/search" aria-label="Search" className="hover:opacity-80">
            <Search className="w-4 h-4" />
          </Link>
          <Link to="/cart" className="flex items-center gap-1 hover:opacity-80">
            <ShoppingCart className="w-4 h-4" />
            <span className="text-xs font-normal">1</span>
          </Link>
          <Link to="/wishlist" className="flex items-center gap-1 hover:opacity-80">
            <Heart className="w-4 h-4" />
            <span className="text-xs font-normal">1</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;