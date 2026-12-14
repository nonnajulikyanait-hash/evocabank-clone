import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function Finansavorum() {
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
            <span>{t('tradeFinanceGuaranteePage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('tradeFinanceGuaranteePage.breadcrumb.tradeFinance')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('tradeFinanceGuaranteePage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('tradeFinanceGuaranteePage.title')}
          </h1>

          <div className="flex gap-8 items-start mb-12">
            {/* Սոց․ ցանցերի կոճակներ */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Հիմնական տեքստ */}
            <div className="flex-1 space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed w-full">
              <p className="text-gray-800 leading-relaxed">
                {t('tradeFinanceGuaranteePage.p1')}
              </p>
              <p className="text-gray-800 leading-relaxed">
                {t('tradeFinanceGuaranteePage.p2')}
              </p>

              {/* Հիմնական տեսակները */}
              <div className="space-y-4 pt-2">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('tradeFinanceGuaranteePage.typesTitle')}
                </h3>

                <ul className="space-y-4 text-gray-700">
                  <li>
                    <strong className="text-neutral-900">
                      • {t('tradeFinanceGuaranteePage.typeAdvanceBold')}
                    </strong>
                    <br />
                    {t('tradeFinanceGuaranteePage.typeAdvanceText')}
                  </li>
                  <li>
                    <strong className="text-neutral-900">
                      • {t('tradeFinanceGuaranteePage.typePerformanceBold')}
                    </strong>
                    <br />
                    {t('tradeFinanceGuaranteePage.typePerformanceText')}
                  </li>
                  <li>
                    <strong className="text-neutral-900">
                      • {t('tradeFinanceGuaranteePage.typeTenderBold')}
                    </strong>
                    <br />
                    {t('tradeFinanceGuaranteePage.typeTenderText')}
                  </li>
                  <li>
                    <strong className="text-neutral-900">
                      • {t('tradeFinanceGuaranteePage.typePaymentBold')}
                    </strong>
                    <br />
                    {t('tradeFinanceGuaranteePage.typePaymentText')}
                  </li>
                  <li>
                    <strong className="text-neutral-900">
                      • {t('tradeFinanceGuaranteePage.typeCustomsBold')}
                    </strong>
                    <br />
                    {t('tradeFinanceGuaranteePage.typeCustomsText')}
                  </li>
                  <li>
                    <strong className="text-neutral-900">
                      • {t('tradeFinanceGuaranteePage.typeStandbyBold')}
                    </strong>
                    <br />
                    {t('tradeFinanceGuaranteePage.typeStandbyText')}
                  </li>
                </ul>
              </div>

              {/* Առավելությունները */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('tradeFinanceGuaranteePage.advantagesTitle')}
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
                  <li>{t('tradeFinanceGuaranteePage.adv1')}</li>
                  <li>{t('tradeFinanceGuaranteePage.adv2')}</li>
                  <li>{t('tradeFinanceGuaranteePage.adv3')}</li>
                  <li>{t('tradeFinanceGuaranteePage.adv4')}</li>
                  <li>{t('tradeFinanceGuaranteePage.adv5')}</li>
                </ul>
              </div>

              {/* Accordion Header */}
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 tracking-wide pt-6 mb-4">
                {t('tradeFinanceGuaranteePage.necessaryInfo')}
              </h2>

              <div className="space-y-4">
                {/* 1. Միջազգային Բանկային Երաշխիքներ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(1)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-xs sm:text-sm">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 1 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('tradeFinanceGuaranteePage.intlTitle')}
                    </span>
                  </button>

                  {openSection === 1 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                        <table className="w-full text-left border-collapse text-xs min-w-[500px]">
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50 w-1/3">
                                {t('tradeFinanceGuaranteePage.intl.r1Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.intl.r1Val')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.intl.r2Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.contractual')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.intl.r3Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.contractual')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.intl.r4Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.contractual')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.intl.r5Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.intl.r5Val')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.intl.r6Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.intl.r6Val')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.intl.r7Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.intl.r7Val')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.intl.r8Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.intl.r8Val')}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Տեղական Բանկային Երաշխիքներ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(2)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-xs sm:text-sm">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 2 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('tradeFinanceGuaranteePage.localTitle')}
                    </span>
                  </button>

                  {openSection === 2 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                        <table className="w-full text-left border-collapse text-xs min-w-[500px]">
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50 w-1/3">
                                {t('tradeFinanceGuaranteePage.local.r1Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.amdOrForeign')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.local.r2Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.contractual')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.local.r3Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.upTo60Months')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.local.r4Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.minFeeNote')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.local.r5Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.fee15k')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.local.r6Label')}
                              </td>
                              <td className="p-3">1-3%</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.local.r7Label')}
                              </td>
                              <td className="p-3">2-6%</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.local.r8Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.fee25k')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.local.r9Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.payOnDemandVal')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.local.r10Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.loanRateCap')}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Առաջնակարգ ապահովվածությամբ առանց վարկունակության գնահատման Բանկային երաշխիքներ */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(3)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-xs sm:text-sm">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 3 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('tradeFinanceGuaranteePage.primeTitle')}
                    </span>
                  </button>

                  {openSection === 3 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-4 bg-gray-50/50">
                      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                        <table className="w-full text-left border-collapse text-xs min-w-[500px]">
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50 w-1/3">
                                {t('tradeFinanceGuaranteePage.prime.r1Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.amdOrForeign')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.prime.r2Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.contractual')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.prime.r3Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.upTo60Months')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.prime.r4Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.prime.r4Val')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.prime.r5Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.minFeeNote')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.prime.r6Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.fee15k')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.prime.r7Label')}
                              </td>
                              <td className="p-3">1-3%</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.prime.r8Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.fee25k')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.prime.r9Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.payOnDemandVal')}</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-bold bg-purple-50/50">
                                {t('tradeFinanceGuaranteePage.prime.r10Label')}
                              </td>
                              <td className="p-3">{t('tradeFinanceGuaranteePage.loanRateCap')}</td>
                            </tr>
                          </tbody>
                        </table>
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