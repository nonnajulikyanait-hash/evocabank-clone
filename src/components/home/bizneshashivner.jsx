import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function BiznesHashivner() {
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (index) => {
    setOpenSection((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-6 md:py-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('businessAccountsPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('businessAccountsPage.breadcrumb.accounts')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('businessAccountsPage.title')}</span>
          </div>

          {/* Banner Section */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 mb-10">
            <div className="lg:w-1/2 space-y-4">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
                {t('businessAccountsPage.title')}
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                {t('businessAccountsPage.bannerDesc')}
              </p>
            </div>
            <div className="lg:w-1/2 w-full flex justify-center">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16116367969264/780x585.jpg"
                alt={t('businessAccountsPage.title')}
                className="rounded-2xl sm:rounded-3xl shadow-sm object-cover w-full max-h-[350px]"
              />
            </div>
          </div>

          {/* Social Icons & Additional Text */}
          <div className="flex gap-8 items-start mb-12">
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            <div className="flex-1 space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed w-full">
              <p>
                {t('businessAccountsPage.tariffInfoBefore')}{' '}
                <span className="text-[#6400dc] font-bold underline cursor-pointer">
                  {t('businessAccountsPage.tariffLink')}
                </span>
                {t('businessAccountsPage.tariffInfoAfter')}
              </p>
              <p className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 text-gray-600">
                <strong className="text-[#6400dc]">{t('businessAccountsPage.attentionLabel')}</strong>{' '}
                <span className="text-[#6400dc] underline cursor-pointer">
                  {t('businessAccountsPage.metalLink')}
                </span>
                {t('businessAccountsPage.attentionText')}
              </p>

              <h2 className="text-base sm:text-lg font-bold text-neutral-900 tracking-wide pt-4">
                {t('businessAccountsPage.necessaryInfo')}
              </h2>

              {/* Accordions Container */}
              <div className="space-y-4 pt-2">
                {/* Accordion 1: Անվանատիրոջ հատուկ հաշիվներ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(1)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 1 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('businessAccountsPage.acc1.title')}
                    </span>
                  </button>

                  {openSection === 1 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                      <p>{t('businessAccountsPage.acc1.desc')}</p>
                      <div className="font-bold text-[#6400dc]">
                        {t('businessAccountsPage.acc1.fee')}
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 2: Անհրաժեշտ փաստաթղթեր */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(2)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 2 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('businessAccountsPage.acc2.title')}
                    </span>
                  </button>

                  {openSection === 2 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <div>
                        <h4 className="font-bold text-[#6400dc] mb-2">
                          {t('businessAccountsPage.acc2.legalTitle')}
                        </h4>
                        <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                          <li>{t('businessAccountsPage.acc2.l1')}</li>
                          <li>{t('businessAccountsPage.acc2.l2')}</li>
                          <li>{t('businessAccountsPage.acc2.l3')}</li>
                          <li>{t('businessAccountsPage.acc2.l4')}</li>
                          <li>{t('businessAccountsPage.acc2.l5')}</li>
                          <li>{t('businessAccountsPage.acc2.l6')}</li>
                          <li>{t('businessAccountsPage.acc2.l7')}</li>
                          <li>{t('businessAccountsPage.acc2.l8')}</li>
                        </ul>
                      </div>

                      <div className="pt-2">
                        <h4 className="font-bold text-[#6400dc] mb-2">
                          {t('businessAccountsPage.acc2.peTitle')}
                        </h4>
                        <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                          <li>{t('businessAccountsPage.acc2.p1')}</li>
                          <li>{t('businessAccountsPage.acc2.p2')}</li>
                          <li>{t('businessAccountsPage.acc2.p3')}</li>
                          <li>{t('businessAccountsPage.acc2.p4')}</li>
                          <li>{t('businessAccountsPage.acc2.p5')}</li>
                          <li>{t('businessAccountsPage.acc2.p6')}</li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 3: Հաշիվների սպասարկում */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(3)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 3 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('businessAccountsPage.acc3.title')}
                    </span>
                  </button>

                  {openSection === 3 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                      <p>{t('businessAccountsPage.acc3.p1')}</p>
                      <p>{t('businessAccountsPage.acc3.p2')}</p>
                      <p>{t('businessAccountsPage.acc3.p3')}</p>
                      <ul className="list-disc pl-5 space-y-1 text-gray-600">
                        <li>{t('businessAccountsPage.acc3.b1')}</li>
                        <li>{t('businessAccountsPage.acc3.b2')}</li>
                        <li>{t('businessAccountsPage.acc3.b3')}</li>
                        <li>{t('businessAccountsPage.acc3.b4')}</li>
                      </ul>
                    </div>
                  )}
                </div>

                {/* Accordion 4: Հաշիվների սպասարկմանն առնչվող այլ դրույթներ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(4)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 4 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('businessAccountsPage.acc4.title')}
                    </span>
                  </button>

                  {openSection === 4 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                      <p>{t('businessAccountsPage.acc4.p1')}</p>
                      <p>{t('businessAccountsPage.acc4.p2')}</p>
                    </div>
                  )}
                </div>

                {/* Accordion 5: Բանկային հաշվի պայմանագրի լուծման պայմաններ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(5)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 5 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('businessAccountsPage.acc5.title')}
                    </span>
                  </button>

                  {openSection === 5 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                      <p>{t('businessAccountsPage.acc5.p1')}</p>
                      <p>{t('businessAccountsPage.acc5.p2')}</p>
                    </div>
                  )}
                </div>

                {/* Accordion 6: FATCA ծանուցում */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(6)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 6 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('businessAccountsPage.acc6.title')}
                    </span>
                  </button>

                  {openSection === 6 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                      <p className="font-bold text-[#6400dc]">
                        {t('businessAccountsPage.acc6.greeting')}
                      </p>
                      <p>{t('businessAccountsPage.acc6.desc')}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Mobile & Online Section */}
        <EvocaOnlineMobile />
      </div>

      <Footer />
    </div>
  );
}