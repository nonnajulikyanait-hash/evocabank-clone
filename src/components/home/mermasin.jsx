import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const HISTORY_MEDIA = [
  { year: '2026', img: 'https://www.evoca.am/images-cache/histories/1/17823049564741/450x330.png' },
  { year: '2025', img: 'https://www.evoca.am/images-cache/histories/1/17574211752061/450x330.png' },
  { year: '2024', img: 'https://www.evoca.am/images-cache/histories/1/17240707281875/450x330.png' },
  { year: '2023', img: 'https://www.evoca.am/images-cache/histories/1/17001230844576/450x330.jpg' },
  { year: '2022', img: 'https://www.evoca.am/images-cache/histories/1/16542512333235/450x330.png' },
  { year: '2021', img: 'https://www.evoca.am/images-cache/histories/1/16448252170155/450x330.png' },
  { year: '2020', img: 'https://www.evoca.am/images-cache/histories/1/16328279547034/450x330.png' },
  { year: '2019', img: 'https://www.evoca.am/images-cache/histories/1/16099255150877/450x330.jpg' },
  { year: '2018', img: 'https://www.evoca.am/images-cache/histories/1/16099254755799/450x330.jpg' },
  { year: '2017', img: 'https://www.evoca.am/images-cache/histories/1/16099254320292/450x330.jpg' },
  { year: '2016', img: 'https://www.evoca.am/images-cache/histories/1/16099253889356/450x330.jpg' },
  { year: '2015', img: 'https://www.evoca.am/images-cache/histories/1/16099253491717/450x330.jpg' },
  { year: '2012', img: 'https://www.evoca.am/images-cache/histories/1/1609925307811/450x330.jpg' },
  { year: '2008', img: 'https://www.evoca.am/images-cache/histories/1/16099252548716/450x330.jpg' },
  { year: '2006', img: 'https://www.evoca.am/images-cache/histories/1/16099251674213/450x330.jpg' },
  { year: '2005', img: 'https://www.evoca.am/images-cache/histories/1/1609925107995/450x330.jpg' },
  { year: '2000', img: 'https://www.evoca.am/images-cache/histories/1/16099250658162/450x330.jpg' },
  { year: '1993', img: 'https://www.evoca.am/images-cache/histories/1/16099250213165/450x330.jpg' },
  { year: '1990', img: 'https://www.evoca.am/images-cache/histories/1/16099221719641/450x330.jpg' },
];

export default function MerMasin() {
  const { t } = useTranslation();
  const [activeYearIndex, setActiveYearIndex] = useState(0);

  const historyData = HISTORY_MEDIA.map((item) => ({
    ...item,
    text: t(`aboutUsPage.history.${item.year}`),
  }));

  const currentHistory = historyData[activeYearIndex];

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Sub-header navigation menu for About Us */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <span className="border-b-2 border-white pb-1 cursor-pointer font-black">
              {t('aboutUsPage.subnav.general')}
            </span>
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

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-12 md:space-y-16 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 flex items-center gap-2 flex-wrap">
            <span>{t('aboutUsPage.breadcrumb.aboutUs')}</span>
            <span>/</span>
            <span>{t('aboutUsPage.breadcrumb.aboutEvoca')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('aboutUsPage.breadcrumb.general')}</span>
          </div>

          {/* 1. Ընդհանուր տեղեկատվություն */}
          <section>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 md:mb-8">
              {t('aboutUsPage.generalTitle')}
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
              <div className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed space-y-4">
                <p>
                  <strong>{t('aboutUsPage.bankName')}</strong> {t('aboutUsPage.generalP1')}
                </p>
                <p>{t('aboutUsPage.generalP2')}</p>
                <p>{t('aboutUsPage.generalP3')}</p>
                <p>{t('aboutUsPage.generalP4')}</p>
              </div>
              <div>
                <img
                  src="https://www.evoca.am/images-cache/about_pages/1/16201288751575/780x570.png"
                  alt={t('aboutUsPage.generalImgAlt')}
                  className="rounded-2xl shadow-md w-full object-cover"
                />
              </div>
            </div>
          </section>

          {/* 2. Մեր տեսլականը */}
          <section className="bg-[#6400dc] text-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-md">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-4 md:mb-6">
              {t('aboutUsPage.visionTitle')}
            </h2>
            <ul className="space-y-4 text-xs sm:text-sm md:text-base leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="text-xl font-bold">—</span>
                <span>{t('aboutUsPage.visionText')}</span>
              </li>
            </ul>
          </section>

          {/* 3. Մեր առաքելությունը */}
          <section>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 mb-6">
              {t('aboutUsPage.missionTitle')}
            </h2>
            <div className="relative rounded-3xl overflow-hidden shadow-lg">
              <img
                src="https://www.evoca.am/images-cache/about_pages/1/160992374514/946x430.jpg"
                alt={t('aboutUsPage.missionImgAlt')}
                className="w-full h-[280px] sm:h-[350px] md:h-[420px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 bg-neutral-100/90 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-gray-200">
                <p className="text-neutral-800 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
                  {t('aboutUsPage.missionText')}
                </p>
              </div>
            </div>
          </section>

          {/* 4. Բանկի պատմությունը */}
          <section>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 mb-6 md:mb-8">
              {t('aboutUsPage.historyTitle')}
            </h2>

            {/* Years Timeline Bar */}
            <div className="relative flex items-center justify-between border-b border-gray-200 pb-4 mb-8 md:mb-10 overflow-x-auto gap-6 px-2">
              {historyData.map((item, idx) => (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setActiveYearIndex(idx)}
                  className={`flex flex-col items-center relative transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    activeYearIndex === idx
                      ? 'text-[#6400dc] font-black scale-110'
                      : 'text-gray-400 font-semibold hover:text-gray-600'
                  }`}
                >
                  <span className="text-xs sm:text-sm md:text-base mb-2">{item.year}</span>
                  <span
                    className={`w-3 h-3 rounded-full transition-all ${
                      activeYearIndex === idx ? 'bg-[#6400dc] ring-4 ring-purple-100' : 'bg-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Active Year Content Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center bg-gray-50 rounded-3xl p-5 sm:p-6 md:p-10 border border-gray-100 shadow-xs">
              <div className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed">
                <span className="text-[#6400dc] font-black text-xl md:text-2xl mb-3 block">
                  {currentHistory.year}
                </span>
                <p>{currentHistory.text}</p>
              </div>
              <div className="flex justify-center">
                <img
                  src={currentHistory.img}
                  alt={currentHistory.year}
                  className="rounded-2xl shadow-md max-h-[250px] sm:max-h-[300px] object-contain"
                />
              </div>
            </div>
          </section>

          {/* 5. Արժեքներ և առաջնայնություններ */}
          <section>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 mb-6 md:mb-8">
              {t('aboutUsPage.valuesTitle')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-3">
                <h3 className="text-base sm:text-lg font-black text-[#6400dc]">
                  {t('aboutUsPage.val1Title')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {t('aboutUsPage.val1Desc')}
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-3">
                <h3 className="text-base sm:text-lg font-black text-[#6400dc]">
                  {t('aboutUsPage.val2Title')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {t('aboutUsPage.val2Desc')}
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-3">
                <h3 className="text-base sm:text-lg font-black text-[#6400dc]">
                  {t('aboutUsPage.val3Title')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {t('aboutUsPage.val3Desc')}
                </p>
              </div>
            </div>
          </section>

          {/* 6. Կորպորատիվ սոցիալական պատասխանատվություն */}
          <section>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 mb-6">
              {t('aboutUsPage.csrTitle')}
            </h2>
            <p className="text-gray-700 text-xs sm:text-sm md:text-base mb-6 leading-relaxed">
              {t('aboutUsPage.csrIntro')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-700">
              <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="text-[#6400dc] font-bold">—</span>
                <span>{t('aboutUsPage.csr1')}</span>
              </div>
              <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="text-[#6400dc] font-bold">—</span>
                <span>{t('aboutUsPage.csr2')}</span>
              </div>
              <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="text-[#6400dc] font-bold">—</span>
                <span>{t('aboutUsPage.csr3')}</span>
              </div>
              <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="text-[#6400dc] font-bold">—</span>
                <span>{t('aboutUsPage.csr4')}</span>
              </div>
            </div>
          </section>

          {/* 7. Բանկի լոգոտիպը */}
          <section className="text-center max-w-3xl mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 mb-6">
              {t('aboutUsPage.logoTitle')}
            </h2>
            <p className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed mb-8">
              {t('aboutUsPage.logoDesc')}
            </p>
            <div className="flex justify-center">
              <img
                src="https://www.evoca.am/file_manager/icons/logo.png"
                alt={t('aboutUsPage.logoImgAlt')}
                className="h-14 sm:h-16 md:h-20 object-contain"
              />
            </div>
          </section>

          {/* 8. Բանկի բրենդբուքը */}
          <section className="text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 mb-4">
              {t('aboutUsPage.brandbookTitle')}
            </h2>
            <p className="text-gray-700 text-xs sm:text-sm md:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              {t('aboutUsPage.brandbookLine1')}
              <br />
              {t('aboutUsPage.brandbookLine2')}
            </p>
            <div className="rounded-3xl overflow-hidden shadow-lg max-w-4xl mx-auto bg-black">
              <img
                src="https://www.evoca.am/file_manager/other/52.png"
                alt={t('aboutUsPage.brandbookImgAlt')}
                className="w-full object-cover"
              />
            </div>
          </section>

          {/* 9. Բանկի կորպորատիվ գույները */}
          <section className="space-y-6 max-w-3xl mx-auto text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900">
              {t('aboutUsPage.colorsTitle')}
            </h2>
            <p className="text-gray-700 text-xs sm:text-sm md:text-base">
              {t('aboutUsPage.colorsIntro')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="font-bold text-[#6400dc] block mb-1">
                  {t('aboutUsPage.colorWhiteTitle')}
                </span>
                <p className="text-xs text-gray-600">{t('aboutUsPage.colorWhiteDesc')}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="font-bold text-[#6400dc] block mb-1">
                  {t('aboutUsPage.colorGrayTitle')}
                </span>
                <p className="text-xs text-gray-600">{t('aboutUsPage.colorGrayDesc')}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="font-bold text-[#6400dc] block mb-1">
                  {t('aboutUsPage.colorPurpleTitle')}
                </span>
                <p className="text-xs text-gray-600">{t('aboutUsPage.colorPurpleDesc')}</p>
              </div>
            </div>

            {/* Video embed */}
            <div className="rounded-3xl overflow-hidden shadow-lg aspect-video mt-8">
              <iframe
                src="https://www.youtube.com/embed/QTuqGz3USRE"
                title={t('aboutUsPage.videoTitle')}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          </section>

          {/* 10. ISO27001:2026 միջազգային հավաստագիր */}
          <section className="bg-purple-50/60 rounded-3xl p-6 sm:p-8 md:p-12 border border-purple-100">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 mb-4">
              {t('aboutUsPage.isoTitle')}
            </h2>
            <h3 className="text-base sm:text-lg font-bold text-[#6400dc] mb-4">
              {t('aboutUsPage.isoSubtitle')}
            </h3>
            <p className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed">
              {t('aboutUsPage.isoDesc')}
            </p>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}