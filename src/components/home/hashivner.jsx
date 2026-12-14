import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function Hashivner() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('metal'); // 'saving', 'opening', 'metal'
  const [openAccordions, setOpenAccordions] = useState({});

  const toggleAccordion = (index) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Purple Sub-bar #6400dc */}
        <div className="bg-[#6400dc] text-white py-3 px-4 shadow-inner">
          <div className="max-w-7xl mx-auto flex items-center space-x-6 sm:space-x-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <span
              onClick={() => setActiveTab('saving')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'saving'
                  ? 'border-b-2 border-white text-white font-black'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('accountsPage.tabs.saving')}
            </span>
            <span
              onClick={() => setActiveTab('opening')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'opening'
                  ? 'border-b-2 border-white text-white font-black'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('accountsPage.tabs.opening')}
            </span>
            <span
              onClick={() => setActiveTab('metal')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'metal'
                  ? 'border-b-2 border-white text-white font-black'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('accountsPage.tabs.metal')}
            </span>
          </div>
        </div>

        {activeTab === 'metal' ? (
          /* ================= ԱՌԱՐԿԱՅԱԶՈՒՐԿ ՄԵՏԱՂԱԿԱՆ ՀԱՇԻՎՆԵՐ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            {/* Breadcrumbs */}
            <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
              <span>🏠</span> {'>'} <span>{t('accountsPage.breadcrumb.individual')}</span> {'>'}{' '}
              <span>{t('accountsPage.breadcrumb.accounts')}</span> {'>'}{' '}
              <span className="text-gray-700 font-medium">{t('accountsPage.tabs.metal')}</span>
            </div>

            {/* Banner Section */}
            <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-10 md:mb-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight">
                  {t('accountsPage.metal.title')}
                </h1>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t('accountsPage.metal.bannerDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/17092121924185/780x585.png"
                  alt={t('accountsPage.metal.title')}
                  className="rounded-xl md:rounded-2xl max-h-64 md:max-h-80 object-cover shadow-md w-full max-w-md"
                />
              </div>
            </div>

            {/* Main Conditions Section */}
            <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed mb-16">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900">
                {t('accountsPage.metal.conditionsTitle')}
              </h2>

              <ul className="space-y-4 pl-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#6400dc] font-bold">•</span>
                  <span>{t('accountsPage.metal.c1')}</span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="text-[#6400dc] font-bold">•</span>
                  <span>{t('accountsPage.metal.c2')}</span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="text-[#6400dc] font-bold">•</span>
                  <span>{t('accountsPage.metal.c3')}</span>
                </li>

                <li className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="text-[#6400dc] font-bold">•</span>
                    <span className="font-bold text-[#6400dc]">{t('accountsPage.metal.opsTitle')}</span>
                  </div>
                  <ul className="space-y-2 pl-6">
                    <li className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">-</span>
                      <span>{t('accountsPage.metal.opsTopUp')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">-</span>
                      <span>{t('accountsPage.metal.opsWithdraw')}</span>
                    </li>
                  </ul>
                </li>

                <li className="flex items-start gap-2">
                  <span className="text-[#6400dc] font-bold">•</span>
                  <span>{t('accountsPage.metal.c5')}</span>
                </li>

                <li className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="text-[#6400dc] font-bold">•</span>
                    <span className="font-bold text-[#6400dc]">{t('accountsPage.metal.docsTitle')}</span>
                  </div>
                  <ul className="space-y-1 pl-6">
                    <li className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">-</span>
                      <span>{t('accountsPage.metal.doc1')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">-</span>
                      <span>{t('accountsPage.metal.doc2')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">-</span>
                      <span>{t('accountsPage.metal.doc3')}</span>
                    </li>
                  </ul>
                </li>

                <li className="flex items-start gap-2">
                  <span className="text-[#6400dc] font-bold">•</span>
                  <span>
                    {t('accountsPage.metal.c7BeforeLink')}{' '}
                    <a href="#" className="text-[#6400dc] underline font-medium">
                      {t('accountsPage.here')}
                    </a>
                    {t('accountsPage.metal.c7AfterLink')}
                  </span>
                </li>
              </ul>

              {/* Extra Loans Note */}
              <div className="bg-purple-50 p-5 rounded-2xl border border-purple-100 my-6">
                <p>
                  {t('accountsPage.metal.goldLoanBeforeLink')}{' '}
                  <a href="#" className="text-[#6400dc] font-bold underline">
                    {t('accountsPage.metal.goldLoanLinkText')}
                  </a>{' '}
                  {t('accountsPage.metal.goldLoanAfterLink')}
                </p>
              </div>

              {/* Warning Notice */}
              <div className="bg-red-50 p-4 rounded-xl border-l-4 border-red-500 text-red-700 font-semibold text-xs md:text-sm">
                {t('accountsPage.metal.warning')}
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        ) : activeTab === 'opening' ? (
          /* ================= ՀԱՇԻՎՆԵՐԻ ԲԱՑՈՒՄ ԵՎ ՍՊԱՍԱՐԿՈՒՄ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
              <span>🏠</span> {'>'} <span>{t('accountsPage.breadcrumb.individual')}</span> {'>'}{' '}
              <span>{t('accountsPage.breadcrumb.accounts')}</span> {'>'}{' '}
              <span className="text-gray-700 font-medium">{t('accountsPage.tabs.opening')}</span>
            </div>

            <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-10 md:mb-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight">
                  {t('accountsPage.opening.title')}
                </h1>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t('accountsPage.opening.bannerDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16111691720299/780x585.jpg"
                  alt={t('accountsPage.opening.title')}
                  className="rounded-xl md:rounded-2xl max-h-64 md:max-h-80 object-cover shadow-md w-full max-w-md"
                />
              </div>
            </div>

            <div className="bg-purple-50 p-5 sm:p-6 rounded-2xl border border-purple-100 text-xs sm:text-sm text-gray-700 leading-relaxed mb-10">
              <p>
                {t('accountsPage.opening.offerBeforeBold')}{' '}
                <strong>{t('accountsPage.opening.offerBold')}</strong>
                {t('accountsPage.opening.offerAfterBold')}{' '}
                <a href="#" className="text-[#6400dc] underline font-medium">
                  {t('accountsPage.here')}
                </a>
                {t('accountsPage.opening.offerEnd')}
              </p>
            </div>

            <div className="relative rounded-2xl md:rounded-[32px] overflow-hidden mb-12 shadow-md">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16111710051163/1920x530.jpg"
                alt={t('accountsPage.opening.branchBanner')}
                className="w-full h-56 sm:h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-4 sm:p-6 text-center">
                <h2 className="text-lg sm:text-xl md:text-3xl font-extrabold text-white max-w-3xl leading-snug">
                  {t('accountsPage.opening.branchBanner')}
                </h2>
              </div>
            </div>

            <div className="space-y-6 mb-16">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900">
                {t('accountsPage.opening.necessaryInfo')}
              </h2>

              <div className="space-y-4">
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleAccordion(0)}
                    className="w-full flex justify-between items-center p-4 text-left font-bold text-neutral-800 hover:bg-purple-50 transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#6400dc]">⌄</span> {t('accountsPage.opening.acc1Title')}
                    </span>
                    <span className="text-xs text-gray-400 font-normal shrink-0 ml-2">
                      {openAccordions[0] ? t('accountsPage.close') : t('accountsPage.open')}
                    </span>
                  </button>
                  {openAccordions[0] && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-2 text-xs md:text-sm text-gray-700">
                      <p>• {t('accountsPage.opening.acc1Item1')}</p>
                      <p>• {t('accountsPage.opening.acc1Item2')}</p>
                      <p>• {t('accountsPage.opening.acc1Item3')}</p>
                    </div>
                  )}
                </div>

                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleAccordion(1)}
                    className="w-full flex justify-between items-center p-4 text-left font-bold text-neutral-800 hover:bg-purple-50 transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#6400dc]">⌄</span> {t('accountsPage.opening.acc2Title')}
                    </span>
                    <span className="text-xs text-gray-400 font-normal shrink-0 ml-2">
                      {openAccordions[1] ? t('accountsPage.close') : t('accountsPage.open')}
                    </span>
                  </button>
                  {openAccordions[1] && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-2 text-xs md:text-sm text-gray-700 leading-relaxed">
                      <p>• {t('accountsPage.opening.acc2Item1')}</p>
                      <p>• {t('accountsPage.opening.acc2Item2')}</p>
                      <p>• {t('accountsPage.opening.acc2Item3')}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        ) : (
          /* ================= EVOCA ԽՆԱՅՈՂԱԿԱՆ ՀԱՇԻՎ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
              <span>🏠</span> {'>'} <span>{t('accountsPage.breadcrumb.individual')}</span> {'>'}{' '}
              <span>{t('accountsPage.breadcrumb.accounts')}</span> {'>'}{' '}
              <span className="text-gray-700 font-medium">{t('accountsPage.tabs.saving')}</span>
            </div>

            <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-10 md:mb-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight">
                  {t('accountsPage.saving.title')}
                </h1>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t('accountsPage.saving.bannerDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/17906902726456/780x585.png"
                  alt={t('accountsPage.saving.title')}
                  className="rounded-xl md:rounded-2xl max-h-64 md:max-h-80 object-cover shadow-md w-full max-w-md"
                />
              </div>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed mb-12">
              <p>{t('accountsPage.saving.desc')}</p>
            </div>

            <EvocaOnlineMobile />
          </main>
        )}
      </div>

      <Footer />
    </div>
  );
}