import React from 'react';
import { Link } from 'react-router-dom';
import menImg from '../assets/editors-men.jpg';
import womenImg from '../assets/editors-women.jpg';
import accessoriesImg from '../assets/editors-accessories.jpg';
import kidsImg from '../assets/editors-kids.jpg';

const EditorsPick = () => {
  return (
    <section className="w-full bg-[#FAFAFA] py-20 px-6">
      <div className="max-w-[1050px] mx-auto flex flex-col gap-12">
        {/* Başlık Alanı */}
        <div className="flex flex-col items-center text-center gap-2.5">
          <h2 className="text-2xl font-bold tracking-[0.1px] text-[#252B42]">
            EDITOR'S PICK
          </h2>
          <p className="text-sm text-[#737373]">
            Problems trying to resolve the conflict between
          </p>
        </div>

        {/* 12 Kolon Mantığı: col-md-6 (%50) + col-md-3 (%25) + col-md-3 (%25) */}
        <div className="w-full flex flex-col md:flex-row gap-[30px]">
          {/* Sol: col-md-6 (MEN) */}
          <Link
            to="/shop/men"
            className="relative w-full md:w-1/2 h-[500px] bg-[#E5E5E5] overflow-hidden group block"
          >
            
            <img src={menImg} alt="MEN" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /> 
            <div className="w-full h-full flex items-center justify-center text-sm font-medium text-[#737373]">
              MEN (510x500)
            </div>
            <span className="absolute bottom-6 left-6 bg-white text-[#252B42] text-base font-bold px-12 py-3 tracking-[0.1px]">
              MEN
            </span>
          </Link>

          {/* Orta: col-md-3 (WOMEN) */}
          <Link
            to="/shop/women"
            className="relative w-full md:w-1/4 h-[500px] bg-[#ECECEC] overflow-hidden group block"
          >
            <img src={womenImg} alt="WOMEN" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /> 
            <div className="w-full h-full flex items-center justify-center text-sm font-medium text-[#737373]">
              WOMEN (240x500)
            </div>
            <span className="absolute bottom-6 left-6 bg-white text-[#252B42] text-base font-bold px-8 py-3 tracking-[0.1px]">
              WOMEN
            </span>
          </Link>

          {/* Sağ: col-md-3 (ACCESSORIES + KIDS) */}
          <div className="w-full md:w-1/4 h-[500px] flex flex-col gap-5">
            <Link
              to="/shop/accessories"
              className="relative w-full h-[240px] bg-[#E0E0E0] overflow-hidden group block"
            >
              <img src={accessoriesImg} alt="ACCESSORIES" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /> 
              <div className="w-full h-full flex items-center justify-center text-sm font-medium text-[#737373]">
                ACCESSORIES (240x240)
              </div>
              <span className="absolute bottom-4 left-4 bg-white text-[#252B42] text-base font-bold px-6 py-3 tracking-[0.1px]">
                ACCESSORIES
              </span>
            </Link>

            <Link
              to="/shop/kids"
              className="relative w-full h-[240px] bg-[#EAEAEA] overflow-hidden group block"
            >
              <img src={kidsImg} alt="KIDS" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="w-full h-full flex items-center justify-center text-sm font-medium text-[#737373]">
                KIDS (240x240)
              </div>
              <span className="absolute bottom-4 left-4 bg-white text-[#252B42] text-base font-bold px-9 py-3 tracking-[0.1px]">
                KIDS
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorsPick;