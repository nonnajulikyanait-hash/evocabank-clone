import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function Partatomser() {
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (index) => {
    setOpenSection((prev) => (prev === index ? null : index));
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
            <span>{t('bondsPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('bondsPage.breadcrumb.securitiesMarket')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('bondsPage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('bondsPage.title')}
          </h1>

          <div className="flex gap-8 items-start mb-12">
            {/* Սոց․ ցանցերի կոճակներ */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28 shrink-0">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Հիմնական տեքստեր */}
            <div className="flex-1 space-y-6 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed">
              <p className="text-sm sm:text-base text-gray-800 font-medium">
                {t('bondsPage.intro')}
              </p>

              <div className="space-y-3">
                <p>{t('bondsPage.advantagesIntro')}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-600 text-xs sm:text-sm md:text-base">
                  <li>{t('bondsPage.adv1')}</li>
                  <li>{t('bondsPage.adv2')}</li>
                </ul>
              </div>

              {/* Accordion Header */}
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-wide pt-6 mb-4">
                {t('bondsPage.necessaryInfo')}
              </h2>

              <div className="space-y-4">
                {/* 1. ՏԱՍՆՉՈՐՍԵՐՈՐԴ ԵՎ ՏԱՍՆՀԻՆԳԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(1)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer uppercase text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 1 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('bondsPage.tranche14_15.title')}
                    </span>
                  </button>

                  {openSection === 1 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <h4 className="font-bold text-[#6400dc] uppercase">
                        {t('bondsPage.termsHeader')}
                      </h4>
                      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                        <table className="w-full text-left border-collapse text-xs">
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowClass')}</td>
                              <td className="p-3" colSpan="2">{t('bondsPage.valNominalCoupon')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFaceValue')}</td>
                              <td className="p-3">{t('bondsPage.val10kAmd')}</td>
                              <td className="p-3">{t('bondsPage.val100Usd')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTotalVolume')}</td>
                              <td className="p-3">{t('bondsPage.val3bAmd')}</td>
                              <td className="p-3">{t('bondsPage.val15mUsd')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowQty')}</td>
                              <td className="p-3">{t('bondsPage.val300k')}</td>
                              <td className="p-3">{t('bondsPage.val150k')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTerm')}</td>
                              <td className="p-3">{t('bondsPage.val36Months')}</td>
                              <td className="p-3">{t('bondsPage.val36Months')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowCouponRate')}</td>
                              <td className="p-3 font-bold text-[#6400dc]">10%</td>
                              <td className="p-3 font-bold text-[#6400dc]">5%</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFrequency')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowUnderwriter')}</td>
                              <td className="p-3" colSpan="2">{t('bondsPage.valBankName')}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="text-gray-500 italic text-xs">
                        {t('bondsPage.tranche14_15.prospectus')}
                      </p>
                    </div>
                  )}
                </div>

                {/* 2. ՏԱՍՆԵՐԿՈՒԵՐՈՐԴ ԵՎ ՏԱՍՆԵՐԵՔԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(2)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer uppercase text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 2 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('bondsPage.tranche12_13.title')}
                    </span>
                  </button>

                  {openSection === 2 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <h4 className="font-bold text-[#6400dc] uppercase">
                        {t('bondsPage.termsHeader')}
                      </h4>
                      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                        <table className="w-full text-left border-collapse text-xs">
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowClass')}</td>
                              <td className="p-3" colSpan="2">{t('bondsPage.valNominalCoupon')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFaceValue')}</td>
                              <td className="p-3">{t('bondsPage.val10kAmd')}</td>
                              <td className="p-3">{t('bondsPage.val100Usd')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTotalVolume')}</td>
                              <td className="p-3">{t('bondsPage.val3bAmd')}</td>
                              <td className="p-3">{t('bondsPage.val15mUsd')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowQty')}</td>
                              <td className="p-3">{t('bondsPage.val300k')}</td>
                              <td className="p-3">{t('bondsPage.val150k')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTerm')}</td>
                              <td className="p-3">{t('bondsPage.val36Months')}</td>
                              <td className="p-3">{t('bondsPage.val36Months')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowCouponRate')}</td>
                              <td className="p-3 font-bold text-[#6400dc]">10.25%</td>
                              <td className="p-3 font-bold text-[#6400dc]">5.25%</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFrequency')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowUnderwriter')}</td>
                              <td className="p-3" colSpan="2">{t('bondsPage.valBankName')}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="text-gray-500 italic text-xs">
                        {t('bondsPage.tranche12_13.prospectus')}
                      </p>
                    </div>
                  )}
                </div>

                {/* 3. ՏԱՍԵՐՈՐԴ ԵՎ ՏԱՍՆՄԵԿԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(3)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer uppercase text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 3 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('bondsPage.tranche10_11.title')}
                    </span>
                  </button>

                  {openSection === 3 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <h4 className="font-bold text-[#6400dc] uppercase">
                        {t('bondsPage.termsHeader')}
                      </h4>
                      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                        <table className="w-full text-left border-collapse text-xs">
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowClass')}</td>
                              <td className="p-3" colSpan="2">{t('bondsPage.valNominalCoupon')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFaceValue')}</td>
                              <td className="p-3">{t('bondsPage.val10kAmd')}</td>
                              <td className="p-3">{t('bondsPage.val100Usd')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTotalVolume')}</td>
                              <td className="p-3">{t('bondsPage.val2bAmd')}</td>
                              <td className="p-3">{t('bondsPage.val10mUsd')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowQty')}</td>
                              <td className="p-3">{t('bondsPage.val200k')}</td>
                              <td className="p-3">{t('bondsPage.val100k')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTerm')}</td>
                              <td className="p-3">{t('bondsPage.val30Months')}</td>
                              <td className="p-3">{t('bondsPage.val30Months')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowCouponRate')}</td>
                              <td className="p-3 font-bold text-[#6400dc]">11%</td>
                              <td className="p-3 font-bold text-[#6400dc]">5%</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFrequency')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowUnderwriter')}</td>
                              <td className="p-3" colSpan="2">{t('bondsPage.valBankName')}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="text-gray-500 italic text-xs">
                        {t('bondsPage.tranche10_11.prospectus')}
                      </p>
                    </div>
                  )}
                </div>

                {/* 4. ՅՈԹԵՐՈՐԴ, ՈՒԹԵՐՈՐԴ ԵՎ ԻՆՆԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(4)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer uppercase text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 4 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('bondsPage.tranche7_8_9.title')}
                    </span>
                  </button>

                  {openSection === 4 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <h4 className="font-bold text-[#6400dc] uppercase">
                        {t('bondsPage.termsHeader')}
                      </h4>
                      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                        <table className="w-full text-left border-collapse text-xs">
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowClass')}</td>
                              <td className="p-3" colSpan="3">{t('bondsPage.valNominalCoupon')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFaceValue')}</td>
                              <td className="p-3">{t('bondsPage.val10kAmd')}</td>
                              <td className="p-3">{t('bondsPage.val100Usd')}</td>
                              <td className="p-3">{t('bondsPage.val100Eur')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTotalVolume')}</td>
                              <td className="p-3">{t('bondsPage.val2bAmd')}</td>
                              <td className="p-3">{t('bondsPage.val10mUsd')}</td>
                              <td className="p-3">{t('bondsPage.val7mEur')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowQty')}</td>
                              <td className="p-3">{t('bondsPage.val200k')}</td>
                              <td className="p-3">{t('bondsPage.val100k')}</td>
                              <td className="p-3">{t('bondsPage.val70k')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTerm')}</td>
                              <td className="p-3">{t('bondsPage.val30Months')}</td>
                              <td className="p-3">{t('bondsPage.val39Months')}</td>
                              <td className="p-3">{t('bondsPage.val39Months')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowCouponRate')}</td>
                              <td className="p-3 font-bold text-[#6400dc]">11%</td>
                              <td className="p-3 font-bold text-[#6400dc]">5.25%</td>
                              <td className="p-3 font-bold text-[#6400dc]">4%</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFrequency')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowUnderwriter')}</td>
                              <td className="p-3" colSpan="3">{t('bondsPage.valBankName')}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="text-gray-500 italic text-xs">
                        {t('bondsPage.tranche7_8_9.prospectus')}
                      </p>
                    </div>
                  )}
                </div>

                {/* 5. ՀԻՆԳԵՐՈՐԴ ԵՎ ՎԵՑԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(5)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer uppercase text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 5 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('bondsPage.tranche5_6.title')}
                    </span>
                  </button>

                  {openSection === 5 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <h4 className="font-bold text-[#6400dc] uppercase">
                        {t('bondsPage.termsHeader')}
                      </h4>
                      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                        <table className="w-full text-left border-collapse text-xs">
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowClass')}</td>
                              <td className="p-3" colSpan="2">{t('bondsPage.valNominalCoupon')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFaceValue')}</td>
                              <td className="p-3">{t('bondsPage.val10kAmd')}</td>
                              <td className="p-3">{t('bondsPage.val100Usd')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTotalVolume')}</td>
                              <td className="p-3">{t('bondsPage.val2bAmd')}</td>
                              <td className="p-3">{t('bondsPage.val10mUsd')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowQty')}</td>
                              <td className="p-3">{t('bondsPage.val200k')}</td>
                              <td className="p-3">{t('bondsPage.val100k')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowTerm')}</td>
                              <td className="p-3">{t('bondsPage.val30Months')}</td>
                              <td className="p-3">{t('bondsPage.val30Months')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowCouponRate')}</td>
                              <td className="p-3 font-bold text-[#6400dc]">11%</td>
                              <td className="p-3 font-bold text-[#6400dc]">5%</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowFrequency')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                              <td className="p-3">{t('bondsPage.valQuarterly')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">{t('bondsPage.rowUnderwriter')}</td>
                              <td className="p-3" colSpan="2">{t('bondsPage.valBankName')}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="text-gray-500 italic text-xs">
                        {t('bondsPage.tranche5_6.prospectus')}
                      </p>
                    </div>
                  )}
                </div>

                {/* 6. ԵՐՐՈՐԴ ԵՎ ՉՈՐՐՈՐԴ ԹՈՂԱՐԿՈՒՄ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(6)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer uppercase text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 6 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('bondsPage.tranche3_4.title')}
                    </span>
                  </button>

                  {openSection === 6 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                      <p>{t('bondsPage.tranche3_4.p1')}</p>
                      <p>{t('bondsPage.tranche3_4.p2')}</p>
                      <p>{t('bondsPage.tranche3_4.p3')}</p>
                      <p>{t('bondsPage.tranche3_4.p4')}</p>
                      <p>{t('bondsPage.tranche3_4.p5')}</p>
                    </div>
                  )}
                </div>

                {/* 7. ԱՌԱՋԻՆ ԵՎ ԵՐԿՐՈՐԴ ԹՈՂԱՐԿՈՒՄ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(7)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer uppercase text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 7 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('bondsPage.tranche1_2.title')}
                    </span>
                  </button>

                  {openSection === 7 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-3 bg-gray-50/50">
                      <p>{t('bondsPage.tranche1_2.p1')}</p>
                      <p>{t('bondsPage.tranche1_2.p2')}</p>
                      <p>{t('bondsPage.tranche1_2.p3')}</p>
                    </div>
                  )}
                </div>

                {/* 8. ՀԱՃԱԽ ՏՐՎՈՂ ՀԱՐՑԵՐ ՊԱՐՏԱՏՈՄՍԵՐԻ ՄԱՍԻՆ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(8)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 8 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('bondsPage.faq.title')}
                    </span>
                  </button>

                  {openSection === 8 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs sm:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <div>
                        <p className="font-bold text-[#6400dc] mb-1">? {t('bondsPage.faq.q1')}</p>
                        <p className="text-gray-600">{t('bondsPage.faq.a1')}</p>
                      </div>

                      <div>
                        <p className="font-bold text-[#6400dc] mb-1">? {t('bondsPage.faq.q2')}</p>
                        <p className="text-gray-600">{t('bondsPage.faq.a2')}</p>
                      </div>

                      <div>
                        <p className="font-bold text-[#6400dc] mb-1">? {t('bondsPage.faq.q3')}</p>
                        <p className="text-gray-600">
                          {t('bondsPage.faq.a3Intro')}
                          <br />
                          - {t('bondsPage.faq.a3b1')}
                          <br />
                          - {t('bondsPage.faq.a3b2')}
                        </p>
                      </div>

                      <div>
                        <p className="font-bold text-[#6400dc] mb-1">? {t('bondsPage.faq.q4')}</p>
                        <p className="text-gray-600">{t('bondsPage.faq.a4')}</p>
                      </div>

                      <div>
                        <p className="font-bold text-[#6400dc] mb-1">? {t('bondsPage.faq.q5')}</p>
                        <p className="text-gray-600">{t('bondsPage.faq.a5')}</p>
                      </div>

                      <div>
                        <p className="font-bold text-[#6400dc] mb-1">? {t('bondsPage.faq.q6')}</p>
                        <p className="text-gray-600">{t('bondsPage.faq.a6')}</p>
                      </div>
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