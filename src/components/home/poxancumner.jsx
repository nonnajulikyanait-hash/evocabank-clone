import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function Poxancumner() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('systems'); // 'transfers', 'systems'

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Purple Sub-bar #6400dc */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="max-w-7xl mx-auto flex items-center space-x-6 sm:space-x-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <span
              onClick={() => setActiveTab('transfers')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'transfers'
                  ? 'border-b-2 border-white text-white font-black'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('transfersPage.tabs.transfers')}
            </span>
            <span
              onClick={() => setActiveTab('systems')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'systems'
                  ? 'border-b-2 border-white text-white font-black'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('transfersPage.tabs.systems')}
            </span>
          </div>
        </div>

        {activeTab === 'systems' ? (
          /* ================= ՎՃԱՐԱՅԻՆ ՀԱՄԱԿԱՐԳԵՐ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 text-left">
            {/* Breadcrumbs */}
            <div className="text-xs text-gray-400 mb-4 flex items-center gap-2 flex-wrap">
              <span>🏠</span>
              <span>/</span>
              <span>{t('transfersPage.breadcrumb.individual')}</span>
              <span>/</span>
              <span>{t('transfersPage.breadcrumb.transfers')}</span>
              <span>/</span>
              <span className="text-gray-700 font-medium">{t('transfersPage.tabs.systems')}</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-8 md:mb-10 tracking-tight">
              {t('transfersPage.tabs.systems')}
            </h1>

            {/* Payment Systems 3-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
              {/* 1. MoneyTun */}
              <div className="bg-white border border-gray-100 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between text-center space-y-6">
                <div className="space-y-6">
                  <div className="h-16 flex items-center justify-center">
                    <img
                      src="https://www.evoca.am/images-cache/payment_systems/1/1738743146575/200x100.png"
                      alt="MoneyTun"
                      className="h-10 object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-left">
                    {t('transfersPage.systems.moneytun.desc')}
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-6 space-y-2 text-xs sm:text-sm text-gray-700 text-center">
                  <p className="font-bold text-[#6400dc]">{t('transfersPage.systems.moneytun.phoneLabel')}</p>
                  <p className="font-semibold">{t('transfersPage.systems.moneytun.phone')}</p>
                  <p className="font-bold text-[#6400dc] pt-2">{t('transfersPage.scheduleLabel')}</p>
                  <p>
                    {t('transfersPage.systems.moneytun.s1')}
                    <br />
                    {t('transfersPage.systems.moneytun.s2')}
                    <br />
                    {t('transfersPage.systems.moneytun.s3')}
                  </p>
                </div>
              </div>

              {/* 2. Ria */}
              <div className="bg-white border border-gray-100 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between text-center space-y-6">
                <div className="space-y-6">
                  <div className="h-16 flex items-center justify-center">
                    <img
                      src="https://www.evoca.am/images-cache/payment_systems/1/16510581265332/200x100.png"
                      alt="Ria"
                      className="h-10 object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-left">
                    {t('transfersPage.systems.ria.desc')}
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-6 space-y-2 text-xs sm:text-sm text-gray-700 text-center">
                  <p className="font-bold text-[#6400dc]">{t('transfersPage.systems.ria.phoneLabel')}</p>
                  <p className="font-semibold">{t('transfersPage.systems.ria.phone')}</p>
                  <p className="font-bold text-[#6400dc] pt-2">{t('transfersPage.scheduleLabel')}</p>
                  <p>{t('transfersPage.systems.ria.schedule')}</p>
                  <p className="font-bold text-[#6400dc] pt-2">{t('transfersPage.systems.ria.langsLabel')}</p>
                  <p>{t('transfersPage.systems.ria.langs')}</p>
                </div>
              </div>

              {/* 3. UBPay */}
              <div className="bg-white border border-gray-100 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between text-center space-y-6">
                <div className="space-y-6">
                  <div className="h-16 flex items-center justify-center">
                    <img
                      src="https://www.evoca.am/images-cache/payment_systems/1/17304660969195/200x100.png"
                      alt="UBPay"
                      className="h-10 object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-left">
                    {t('transfersPage.systems.ubpay.desc')}
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-6 space-y-2 text-xs sm:text-sm text-gray-700 text-center">
                  <p className="font-bold text-[#6400dc]">{t('transfersPage.systems.ubpay.phoneLabel')}</p>
                  <p className="font-semibold">{t('transfersPage.systems.ubpay.phone')}</p>
                </div>
              </div>

              {/* 4. IntelExpress */}
              <div className="bg-white border border-gray-100 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between text-center space-y-6">
                <div className="space-y-6">
                  <div className="h-16 flex items-center justify-center">
                    <img
                      src="https://www.evoca.am/images-cache/payment_systems/1/16133289933621/200x100.png"
                      alt="IntelExpress"
                      className="h-10 object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-left">
                    {t('transfersPage.systems.intelexpress.desc')}
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-6 space-y-2 text-xs sm:text-sm text-gray-700 text-center">
                  <p className="font-bold text-[#6400dc]">{t('transfersPage.systems.intelexpress.phoneLabel')}</p>
                  <p className="font-semibold">{t('transfersPage.systems.intelexpress.phone')}</p>
                </div>
              </div>

              {/* 5. Stak */}
              <div className="bg-white border border-gray-100 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between text-center space-y-6">
                <div className="space-y-6">
                  <div className="h-16 flex items-center justify-center">
                    <img
                      src="https://www.evoca.am/images-cache/payment_systems/1/17651707946608/200x100.png"
                      alt="Stak"
                      className="h-10 object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-left">
                    {t('transfersPage.systems.stak.desc')}
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-6 space-y-2 text-xs sm:text-sm text-gray-700 text-center">
                  <p className="font-bold text-[#6400dc]">{t('transfersPage.systems.stak.title')}</p>
                </div>
              </div>

              {/* 6. MoneyGram */}
              <div className="bg-white border border-gray-100 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:shadow-md transition flex flex-col justify-between text-center space-y-6">
                <div className="space-y-6">
                  <div className="h-16 flex items-center justify-center">
                    <img
                      src="https://www.evoca.am/images-cache/payment_systems/1/17651703221475/200x100.png"
                      alt="MoneyGram"
                      className="h-10 object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-left">
                    {t('transfersPage.systems.moneygram.desc')}
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-6 space-y-2 text-xs sm:text-sm text-gray-700 text-center">
                  <p className="font-bold text-[#6400dc]">{t('transfersPage.systems.moneygram.phoneLabel')}</p>
                  <p className="font-semibold">{t('transfersPage.systems.moneygram.phone')}</p>
                </div>
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        ) : (
          /* ================= ԴՐԱՄԱԿԱՆ ՓՈԽԱՆՑՈՒՄՆԵՐ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 text-left">
            <div className="text-xs text-gray-400 mb-4 flex items-center gap-2 flex-wrap">
              <span>🏠</span>
              <span>/</span>
              <span>{t('transfersPage.breadcrumb.individual')}</span>
              <span>/</span>
              <span>{t('transfersPage.breadcrumb.transfers')}</span>
              <span>/</span>
              <span className="text-gray-700 font-medium">{t('transfersPage.tabs.transfers')}</span>
            </div>

            <div className="bg-[#f5efff] rounded-[28px] sm:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 leading-tight tracking-tight">
                  {t('transfersPage.tabs.transfers')}
                </h1>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t('transfersPage.transfersDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16115828343472/780x585.jpg"
                  alt={t('transfersPage.tabs.transfers')}
                  className="rounded-2xl max-h-80 w-full object-cover shadow-md"
                />
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        )}
      </div>

      <Footer />
    </div>
  );
}