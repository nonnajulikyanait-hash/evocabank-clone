import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const PARTNER_MEDIA = {
  page1: [
    { id: 'chipStore', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/17104032198171/348x150_grayscale.png' },
    { id: 'fabLabArmenia', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/17077436606929/348x150_grayscale.png' },
    { id: 'imr', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/17107493820339/348x150_grayscale.png' },
    { id: 'dignisi', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/17072192942611/348x150_grayscale.png' },
    { id: 'evocaHand1', type: 'hand', src: 'https://www.evoca.am/img/partners-hand.png' },
    { id: 'wizzy', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/17072192635138/348x150_grayscale.png' },
    { id: 'kaMo', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/17072192435541/348x150_grayscale.png' },
    { id: 'dalmaGardenMall', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/16104577054001/348x150_grayscale.png' },
    { id: 'norTun', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/16104583322099/348x150_grayscale.png' },
  ],
  page2: [
    { id: 'factory', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/17689930369925/348x150_grayscale.png' },
    { id: 'indigo', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/16104594273635/348x150_grayscale.png' },
    { id: 'futurisHome', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/1610459808737/348x150_grayscale.png' },
    { id: 'evocaHand2', type: 'hand', src: 'https://www.evoca.am/img/partners-hand.png' },
    { id: 'adelieAndTheStone', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/16104599802947/348x150_grayscale.png' },
    { id: 'earlyone', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/16104603665095/348x150_grayscale.png' },
    { id: 'easypay', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/16104604109064/348x150_grayscale.png' },
    { id: 'telcell', type: 'img', src: 'https://www.evoca.am/images-cache/partners/1/16104604382658/348x150_grayscale.png' },
  ],
};

export default function MermasinGortsynkerner() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);

  const mapPartners = (pageKey) =>
    PARTNER_MEDIA[pageKey].map((item) => ({
      ...item,
      alt: t(`partnersPage.items.${item.id}`),
    }));

  const currentPartners =
    currentPage === 1 ? mapPartners('page1') : mapPartners('page2');

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Sub-header navigation menu for About Us */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <Link to="/mer-masin" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.general')}
            </Link>
            <Link to="/mer-masin/karucvacq" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.structure')}
            </Link>
            <Link to="/mer-masin/bajneterer" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.shareholders')}
            </Link>
            <Link to="/mer-masin/xekavarutyun" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.management')}
            </Link>
            <span className="border-b-2 border-white pb-1 cursor-pointer font-black">
              {t('aboutUsPage.subnav.partners')}
            </span>
            <Link to="/mer-masin/mrcanakner" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.awards')}
            </Link>
            <Link to="/mer-masin/csr" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.csr')}
            </Link>
            <Link to="/mer-masin/xumb" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.group')}
            </Link>
          </div>
        </div>

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-8 md:space-y-12 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 flex items-center gap-2 flex-wrap">
            <Link to="/mer-masin" className="hover:text-[#6400dc]">
              {t('aboutUsPage.breadcrumb.aboutUs')}
            </Link>
            <span>/</span>
            <span>{t('aboutUsPage.breadcrumb.aboutEvoca')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">
              {t('aboutUsPage.subnav.partners')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 md:mb-8">
            {t('partnersPage.title')}
          </h1>

          {/* Partners Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border border-gray-200 rounded-3xl overflow-hidden bg-white shadow-xs">
            {currentPartners.map((partner) => (
              <div
                key={partner.id}
                className="h-40 sm:h-48 p-4 sm:p-6 flex items-center justify-center border-b border-r border-gray-200 bg-white hover:bg-gray-50 transition"
              >
                <img
                  src={partner.src}
                  alt={partner.alt}
                  className={`max-h-16 sm:max-h-20 max-w-[150px] sm:max-w-[180px] object-contain ${
                    partner.type === 'hand' ? 'animate-pulse' : ''
                  }`}
                />
              </div>
            ))}
            {currentPage === 2 && (
              <div className="h-40 sm:h-48 p-4 sm:p-6 flex items-center justify-center border-b border-r border-gray-200 bg-white hidden md:flex" />
            )}
          </div>

          {/* Pagination controls */}
          <div className="flex items-center gap-4 pt-4">
            <button
              type="button"
              aria-label={t('partnersPage.prevPage')}
              onClick={() => setCurrentPage((prev) => (prev > 1 ? prev - 1 : 2))}
              className="text-gray-400 hover:text-[#6400dc] cursor-pointer font-bold text-lg"
            >
              ←
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCurrentPage(1)}
                className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition cursor-pointer ${
                  currentPage === 1
                    ? 'bg-[#6400dc] text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                1
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage(2)}
                className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition cursor-pointer ${
                  currentPage === 2
                    ? 'bg-[#6400dc] text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                2
              </button>
            </div>
            <button
              type="button"
              aria-label={t('partnersPage.nextPage')}
              onClick={() => setCurrentPage((prev) => (prev < 2 ? prev + 1 : 1))}
              className="text-gray-400 hover:text-[#6400dc] cursor-pointer font-bold text-lg"
            >
              →
            </button>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}