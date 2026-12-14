import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const AWARD_MEDIA = {
  page1: [
    { id: 'a1', yearKey: 'y2026', img: 'https://www.evoca.am/images-cache/awards/1/17823898849383/140x65.png' },
    { id: 'a2', yearKey: 'y2026', img: 'https://www.evoca.am/images-cache/awards/1/17793449348871/140x65.png' },
    { id: 'a3', yearKey: 'y2026', img: 'https://www.evoca.am/images-cache/awards/1/17793444931672/140x65.png' },
    { id: 'a4', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17701876298505/140x65.png' },
    { id: 'a5', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17696923392309/140x65.png' },
    { id: 'a6', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17635322442852/140x65.png' },
    { id: 'a7', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17574258664115/140x65.jpg' },
    { id: 'a8', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/1751877049822/140x65.png' },
  ],
  page2: [
    { id: 'a9', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17383050368673/140x65.png' },
    { id: 'a10', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17435922177711/140x65.png' },
    { id: 'a11', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17383046771156/140x65.png' },
    { id: 'a12', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17518766542368/140x65.jpg' },
    { id: 'a13', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17375257427062/140x65.png' },
    { id: 'a14', yearKey: 'y2024', img: 'https://www.evoca.am/images-cache/awards/1/1737525618015/140x65.png' },
    { id: 'a15', yearKey: 'y2024', img: 'https://www.evoca.am/images-cache/awards/1/17313099132025/140x65.jpg' },
    { id: 'a16', yearKey: 'y2024', img: 'https://www.evoca.am/images-cache/awards/1/17313098079024/140x65.jpg' },
  ],
  page3: [
    { id: 'a17', yearKey: 'y2025', img: 'https://www.evoca.am/images-cache/awards/1/17313900934253/140x65.png' },
    { id: 'a18', yearKey: 'y2024', img: 'https://www.evoca.am/images-cache/awards/1/17072198344896/140x65.png' },
    { id: 'a19', yearKey: 'y2024', img: 'https://www.evoca.am/images-cache/awards/1/17241397647186/140x65.png' },
    { id: 'a20', yearKey: 'y2024', img: 'https://www.evoca.am/images-cache/awards/1/17310464503321/140x65.png' },
  ],
};

export default function Mrcanakner() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);

  const mapPageAwards = (pageKey) =>
    AWARD_MEDIA[pageKey].map((item) => ({
      ...item,
      year: t(`awardsPage.years.${item.yearKey}`),
      title: t(`awardsPage.items.${item.id}`),
    }));

  const getAwardsByPage = () => {
    if (currentPage === 1) return mapPageAwards('page1');
    if (currentPage === 2) return mapPageAwards('page2');
    return mapPageAwards('page3');
  };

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
            <Link to="/mer-masin/gortsynkerner" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.partners')}
            </Link>
            <span className="border-b-2 border-white pb-1 cursor-pointer font-black">
              {t('aboutUsPage.subnav.awards')}
            </span>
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
              {t('aboutUsPage.subnav.awards')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 md:mb-8">
            {t('awardsPage.title')}
          </h1>

          {/* Awards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {getAwardsByPage().map((award) => (
              <div
                key={award.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition"
              >
                <div className="space-y-2 sm:space-y-3">
                  <span className="text-[#6400dc] font-extrabold text-base sm:text-lg block">
                    {award.year}
                  </span>
                  <h3 className="text-neutral-900 font-bold text-sm sm:text-base md:text-lg leading-snug">
                    {award.title}
                  </h3>
                </div>
                <div className="flex justify-end pt-4 sm:pt-6 mt-4 border-t border-gray-50">
                  <img
                    src={award.img}
                    alt={award.title}
                    className="h-8 sm:h-10 object-contain"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Pagination controls */}
          <div className="flex items-center gap-4 pt-6">
            <button
              type="button"
              aria-label={t('awardsPage.prevPage')}
              onClick={() => setCurrentPage((prev) => (prev > 1 ? prev - 1 : 3))}
              className="text-gray-400 hover:text-[#6400dc] cursor-pointer font-bold text-lg"
            >
              ←
            </button>
            <div className="flex items-center gap-3">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCurrentPage(num)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition cursor-pointer ${
                    currentPage === num
                      ? 'bg-[#6400dc] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={t('awardsPage.nextPage')}
              onClick={() => setCurrentPage((prev) => (prev < 3 ? prev + 1 : 1))}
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