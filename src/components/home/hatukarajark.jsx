import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function HatukArajark() {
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
            <span>{t('specialOfferPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('specialOfferPage.breadcrumb.leasing')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('specialOfferPage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('specialOfferPage.title')}
          </h1>

          <div className="flex gap-8 items-start">
            {/* Social media icons */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Content Area */}
            <div className="flex-1 space-y-6 w-full">
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 tracking-wide mb-4">
                {t('specialOfferPage.necessaryInfo')}
              </h2>

              {/* Accordion 1: Լոջիք Գրուպ ՍՊԸ */}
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
                    {t('specialOfferPage.acc1.title')}
                  </span>
                </button>

                {openSection === 1 && (
                  <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                    <p className="leading-relaxed">{t('specialOfferPage.acc1.intro')}</p>

                    {/* Rates Table */}
                    <div className="overflow-x-auto my-4 bg-white rounded-xl border border-gray-200">
                      <table className="w-full text-center border-collapse text-xs md:text-sm min-w-[450px]">
                        <thead>
                          <tr className="bg-purple-50 text-[#6400dc] font-bold">
                            <th className="border border-gray-200 p-3">{t('specialOfferPage.acc1.colTerm')}</th>
                            <th className="border border-gray-200 p-3">AMD</th>
                            <th className="border border-gray-200 p-3">USD</th>
                            <th className="border border-gray-200 p-3">EUR</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 text-gray-700">
                          <tr>
                            <td className="border border-gray-200 p-2.5 font-bold bg-gray-50">12</td>
                            <td className="border border-gray-200 p-2.5">5.0%</td>
                            <td className="border border-gray-200 p-2.5">0.0%</td>
                            <td className="border border-gray-200 p-2.5">0.0%</td>
                          </tr>
                          <tr>
                            <td className="border border-gray-200 p-2.5 font-bold bg-gray-50">24</td>
                            <td className="border border-gray-200 p-2.5">8.5%</td>
                            <td className="border border-gray-200 p-2.5">5.0%</td>
                            <td className="border border-gray-200 p-2.5">4.0%</td>
                          </tr>
                          <tr>
                            <td className="border border-gray-200 p-2.5 font-bold bg-gray-50">36</td>
                            <td className="border border-gray-200 p-2.5">10.0%</td>
                            <td className="border border-gray-200 p-2.5">6.0%</td>
                            <td className="border border-gray-200 p-2.5">5.0%</td>
                          </tr>
                          <tr>
                            <td className="border border-gray-200 p-2.5 font-bold bg-gray-50">48</td>
                            <td className="border border-gray-200 p-2.5">10.75%</td>
                            <td className="border border-gray-200 p-2.5">7.00%</td>
                            <td className="border border-gray-200 p-2.5">6.0%</td>
                          </tr>
                          <tr>
                            <td className="border border-gray-200 p-2.5 font-bold bg-gray-50">60</td>
                            <td className="border border-gray-200 p-2.5">11.50%</td>
                            <td className="border border-gray-200 p-2.5">7.50%</td>
                            <td className="border border-gray-200 p-2.5">7.0%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* Accordion 2: Ավտո Գելլրի ՓԲԸ */}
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
                    {t('specialOfferPage.acc2.title')}
                  </span>
                </button>

                {openSection === 2 && (
                  <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                    <p className="leading-relaxed">{t('specialOfferPage.acc2.intro')}</p>

                    <ul className="list-disc pl-5 space-y-1.5 font-semibold text-[#6400dc]">
                      <li>{t('specialOfferPage.acc2.b1')}</li>
                      <li>{t('specialOfferPage.acc2.b2')}</li>
                      <li>{t('specialOfferPage.acc2.b3')}</li>
                    </ul>

                    <p className="text-gray-600 italic">{t('specialOfferPage.acc2.note')}</p>
                    <p className="font-bold text-neutral-800">{t('specialOfferPage.acc2.cta')}</p>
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