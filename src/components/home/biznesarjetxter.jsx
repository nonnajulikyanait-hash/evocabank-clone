import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function BiznesArjetxter() {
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
            <span>{t('businessSecuritiesPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('businessSecuritiesPage.breadcrumb.securitiesMarket')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('businessSecuritiesPage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('businessSecuritiesPage.title')}
          </h1>

          <div className="flex gap-8 items-start mb-12">
            {/* Սոց․ ցանցերի կոճակներ */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Հիմնական տեքստեր */}
            <div className="flex-1 space-y-6 text-xs md:text-sm text-gray-700 leading-relaxed w-full">
              <p className="text-sm sm:text-base text-gray-800 font-medium">
                {t('businessSecuritiesPage.intro')}
              </p>

              <div className="space-y-2 pt-2">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('businessSecuritiesPage.howToBecomeClientTitle')}
                </h3>
                <p>
                  {t('businessSecuritiesPage.howToBecomeClientBefore')}{' '}
                  <span className="text-[#6400dc] font-bold underline cursor-pointer">
                    {t('businessSecuritiesPage.hereLink')}
                  </span>
                  {t('businessSecuritiesPage.howToBecomeClientAfter')}
                </p>
                <p>{t('businessSecuritiesPage.brokerAccountNote')}</p>
              </div>

              <div className="space-y-1 bg-gray-50 p-4 sm:p-5 rounded-2xl border border-gray-100">
                <p className="font-bold text-gray-900">{t('businessSecuritiesPage.addressLabel')}</p>
                <p>{t('businessSecuritiesPage.addressValue')}</p>
                <p className="font-bold text-gray-900 pt-2">
                  {t('businessSecuritiesPage.contactLabel')}
                </p>
                <p>{t('businessSecuritiesPage.phoneValue')}</p>
                <p>
                  {t('businessSecuritiesPage.emailLabel')}{' '}
                  <a
                    href="mailto:invest@evoca.am"
                    className="text-[#6400dc] font-bold underline"
                  >
                    invest@evoca.am
                  </a>
                </p>
              </div>

              <div className="bg-purple-50/70 p-4 rounded-2xl border border-purple-100 text-gray-800 text-xs leading-relaxed">
                <strong className="text-[#6400dc] font-bold">
                  {t('businessSecuritiesPage.riskWarningLabel')}
                </strong>{' '}
                {t('businessSecuritiesPage.riskWarningBefore')}{' '}
                <strong>{t('businessSecuritiesPage.riskWarningBold1')}</strong>{' '}
                {t('businessSecuritiesPage.riskWarningMid')}{' '}
                <strong>{t('businessSecuritiesPage.riskWarningBold2')}</strong>{' '}
                {t('businessSecuritiesPage.riskWarningAfter')}
              </div>

              {/* Accordion Section */}
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-wide pt-6 mb-4">
                {t('businessSecuritiesPage.necessaryInfo')}
              </h2>

              <div className="space-y-4">
                {/* Accordion 1 */}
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
                      {t('businessSecuritiesPage.acc1.title')}
                    </span>
                  </button>

                  {openSection === 1 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <div>
                        <h4 className="font-bold text-[#6400dc] mb-1">
                          {t('businessSecuritiesPage.acc1.brokerageTitle')}
                        </h4>
                        <p className="leading-relaxed text-gray-600">
                          {t('businessSecuritiesPage.acc1.brokerageDesc')}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-bold text-[#6400dc] mb-1">
                          {t('businessSecuritiesPage.acc1.custodyTitle')}
                        </h4>
                        <p className="leading-relaxed text-gray-600">
                          {t('businessSecuritiesPage.acc1.custodyDesc')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 2 */}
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
                      {t('businessSecuritiesPage.acc2.title')}
                    </span>
                  </button>

                  {openSection === 2 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-2 bg-gray-50/50">
                      <p className="text-[#6400dc] font-bold cursor-pointer hover:underline">
                        - {t('businessSecuritiesPage.acc2.item1')}
                      </p>
                      <p className="text-[#6400dc] font-bold cursor-pointer hover:underline">
                        - {t('businessSecuritiesPage.acc2.item2')}
                      </p>
                    </div>
                  )}
                </div>

                {/* Accordion 3 */}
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
                      {t('businessSecuritiesPage.acc3.title')}
                    </span>
                  </button>

                  {openSection === 3 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-2 bg-gray-50/50">
                      <p className="text-[#6400dc] font-bold cursor-pointer hover:underline">
                        - {t('businessSecuritiesPage.acc3.item1')}
                      </p>
                      <p className="text-[#6400dc] font-bold cursor-pointer hover:underline">
                        - {t('businessSecuritiesPage.acc3.item2')}
                      </p>
                      <p className="text-[#6400dc] font-bold cursor-pointer hover:underline">
                        - {t('businessSecuritiesPage.acc3.item3')}
                      </p>
                      <p className="text-[#6400dc] font-bold cursor-pointer hover:underline">
                        - {t('businessSecuritiesPage.acc3.item4')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}