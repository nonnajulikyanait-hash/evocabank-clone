import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function Lizing() {
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('leasingPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('leasingPage.breadcrumb.leasing')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('leasingPage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-8">
            {t('leasingPage.title')}
          </h1>

          <div className="flex gap-8 items-start">
            {/* Սոց․ ցանցերի կոճակներ */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 shrink-0">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Բովանդակություն */}
            <div className="flex-1 space-y-6">
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 tracking-wide mb-4">
                {t('leasingPage.necessaryInfo')}
              </h2>

              {/* Accordion 1: Evoca Leasing */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                <button
                  onClick={() => toggleSection(1)}
                  className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-sm sm:text-base gap-3"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-[#6400dc] text-xs transition-transform duration-200 shrink-0 ${
                        openSection === 1 ? 'rotate-180' : ''
                      }`}
                    >
                      ▼
                    </span>
                    {t('leasingPage.acc1.title')}
                  </span>
                </button>

                {openSection === 1 && (
                  <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                    <p>{t('leasingPage.acc1.intro')}</p>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      <li>{t('leasingPage.acc1.obj1')}</li>
                      <li>{t('leasingPage.acc1.obj2')}</li>
                      <li>{t('leasingPage.acc1.obj3')}</li>
                      <li>{t('leasingPage.acc1.obj4')}</li>
                      <li>{t('leasingPage.acc1.obj5')}</li>
                      <li>{t('leasingPage.acc1.obj6')}</li>
                      <li>{t('leasingPage.acc1.obj7')}</li>
                    </ul>

                    <h4 className="font-bold text-[#6400dc] pt-2">{t('leasingPage.acc1.advTitle')}</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      <li>{t('leasingPage.acc1.adv1')}</li>
                      <li>{t('leasingPage.acc1.adv2')}</li>
                      <li>{t('leasingPage.acc1.adv3')}</li>
                      <li>{t('leasingPage.acc1.adv4')}</li>
                      <li>{t('leasingPage.acc1.adv5')}</li>
                    </ul>

                    <h4 className="font-bold text-[#6400dc] pt-2">{t('leasingPage.acc1.termsTitle')}</h4>
                    <div className="space-y-2 border-t border-gray-200 pt-3">
                      <div>
                        <strong className="text-neutral-800">{t('leasingPage.acc1.tCurrencyLabel')}</strong>{' '}
                        {t('leasingPage.acc1.tCurrencyVal')}
                      </div>
                      <div>
                        <strong className="text-neutral-800">{t('leasingPage.acc1.tLesseesLabel')}</strong>{' '}
                        {t('leasingPage.acc1.tLesseesVal')}
                      </div>
                      <div>
                        <strong className="text-neutral-800">{t('leasingPage.acc1.tLimitsLabel')}</strong>{' '}
                        {t('leasingPage.acc1.tLimitsVal')}
                      </div>
                      <div>
                        <strong className="text-neutral-800">{t('leasingPage.acc1.tAdvanceLabel')}</strong>{' '}
                        {t('leasingPage.acc1.tAdvanceVal')}
                      </div>
                      <div>
                        <strong className="text-neutral-800">{t('leasingPage.acc1.tTermLabel')}</strong>{' '}
                        {t('leasingPage.acc1.tTermVal')}
                      </div>
                      <div>
                        <strong className="text-neutral-800">{t('leasingPage.acc1.tMethodLabel')}</strong>{' '}
                        {t('leasingPage.acc1.tMethodVal')}
                      </div>
                      <div>
                        <strong className="text-neutral-800">{t('leasingPage.acc1.tRateLabel')}</strong>{' '}
                        {t('leasingPage.acc1.tRateVal')}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Accordion 2: Տնտեսության Արդիականացման ծրագիր */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                <button
                  onClick={() => toggleSection(2)}
                  className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-sm sm:text-base gap-3"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-[#6400dc] text-xs transition-transform duration-200 shrink-0 ${
                        openSection === 2 ? 'rotate-180' : ''
                      }`}
                    >
                      ▼
                    </span>
                    {t('leasingPage.acc2.title')}
                  </span>
                </button>

                {openSection === 2 && (
                  <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                    <div>
                      <strong>{t('leasingPage.acc2.financingLabel')}</strong> {t('leasingPage.acc2.financingVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc2.currencyLabel')}</strong> {t('leasingPage.acc2.currencyVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc2.lesseeLabel')}</strong> {t('leasingPage.acc2.lesseeVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc2.purposeLabel')}</strong> {t('leasingPage.acc2.purposeVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc2.sectorsLabel')}</strong> {t('leasingPage.acc2.sectorsVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc2.maxAmountLabel')}</strong> {t('leasingPage.acc2.maxAmountVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc2.termLabel')}</strong> {t('leasingPage.acc2.termVal')}
                    </div>
                  </div>
                )}
              </div>

              {/* Accordion 3: Գյուղատնտեսական տեխնիկայի լիզինգ */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                <button
                  onClick={() => toggleSection(3)}
                  className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-sm sm:text-base gap-3"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-[#6400dc] text-xs transition-transform duration-200 shrink-0 ${
                        openSection === 3 ? 'rotate-180' : ''
                      }`}
                    >
                      ▼
                    </span>
                    {t('leasingPage.acc3.title')}
                  </span>
                </button>

                {openSection === 3 && (
                  <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                    <div>
                      <strong>{t('leasingPage.acc3.currencyLabel')}</strong> {t('leasingPage.acc3.currencyVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc3.sectorLabel')}</strong> {t('leasingPage.acc3.sectorVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc3.limitLabel')}</strong> {t('leasingPage.acc3.limitVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc3.advanceLabel')}</strong> {t('leasingPage.acc3.advanceVal')}
                    </div>
                    <div>
                      <strong>{t('leasingPage.acc3.termLabel')}</strong> {t('leasingPage.acc3.termVal')}
                    </div>
                  </div>
                )}
              </div>

              {/* Accordion 4: Տրանսպորտային միջոցի լիզինգ */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                <button
                  onClick={() => toggleSection(4)}
                  className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-sm sm:text-base gap-3"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-[#6400dc] text-xs transition-transform duration-200 shrink-0 ${
                        openSection === 4 ? 'rotate-180' : ''
                      }`}
                    >
                      ▼
                    </span>
                    {t('leasingPage.acc4.title')}
                  </span>
                </button>

                {openSection === 4 && (
                  <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                    <p>{t('leasingPage.acc4.desc')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}