import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function Terminal() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-6 md:py-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-4 md:mb-6 flex items-center gap-2 overflow-x-auto whitespace-nowrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('posTerminalPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('posTerminalPage.breadcrumb.digital')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('posTerminalPage.title')}</span>
          </div>

          {/* Banner / Header Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center mb-10 md:mb-12 bg-gray-50 rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-10 border border-gray-100">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-4 md:mb-6">
                {t('posTerminalPage.title')}
              </h1>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                <strong>{t('posTerminalPage.posBold')}</strong> {t('posTerminalPage.bannerDesc')}
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16158085302978/780x585.jpg"
                alt={t('posTerminalPage.title')}
                className="w-full max-w-md rounded-xl md:rounded-2xl shadow-sm object-cover"
              />
            </div>
          </div>

          <div className="flex gap-8 items-start mb-12">
            {/* Սոց․ ցանցեր */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28 shrink-0">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Հիմնական բովանդակություն */}
            <div className="flex-1 w-full space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <p className="text-gray-800 leading-relaxed">
                {t('posTerminalPage.p1')}
              </p>

              <p className="text-gray-800 font-medium">
                {t('posTerminalPage.p2')}
              </p>

              <h3 className="text-sm sm:text-base font-bold text-[#6400dc] pt-2">
                {t('posTerminalPage.whyTitle')}
              </h3>

              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>
                  {t('posTerminalPage.whyBulletPrefix')}{' '}
                  <strong>{t('posTerminalPage.whyBulletBold')}</strong>{' '}
                  {t('posTerminalPage.whyBulletSuffix')}
                </li>
              </ul>

              <p className="font-bold text-gray-900 pt-2 leading-relaxed">
                {t('posTerminalPage.standardTariffsPrefix')}{' '}
                <span className="text-[#6400dc] underline cursor-pointer">
                  {t('posTerminalPage.standardTariffsLink')}
                </span>
                {t('posTerminalPage.standardTariffsSuffix')}
              </p>

              {/* Աղյուսակ 1 */}
              <div className="space-y-3 pt-2">
                <p className="font-semibold text-gray-800 leading-relaxed">
                  {t('posTerminalPage.table1.introPrefix')}{' '}
                  <span className="text-[#6400dc] font-bold underline cursor-pointer">
                    {t('posTerminalPage.cbaCodeLink')}
                  </span>{' '}
                  {t('posTerminalPage.table1.introSuffix')}
                </p>

                <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[700px]">
                    <thead>
                      <tr className="bg-purple-50/50 border-b border-gray-200 text-gray-900 font-bold">
                        <th className="p-3">{t('posTerminalPage.table1.colType')}</th>
                        <th className="p-3">{t('posTerminalPage.table1.colArca')}</th>
                        <th className="p-3">{t('posTerminalPage.table1.colArcaMcVisaUpay')}</th>
                        <th className="p-3">{t('posTerminalPage.table1.colNonArcaMcVisaUpay')}</th>
                        <th className="p-3">{t('posTerminalPage.table1.colQr')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">
                          {t('posTerminalPage.rowAmount')}
                        </td>
                        <td className="p-3">1.5 %</td>
                        <td className="p-3">1.7 %</td>
                        <td className="p-3">3.0 %</td>
                        <td className="p-3">1 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50" colSpan="2">
                          {t('posTerminalPage.table1.minMonthlyLabel')}
                        </td>
                        <td className="p-3 font-bold text-neutral-900" colSpan="3">
                          <div className="space-y-1">
                            <div>
                              {t('posTerminalPage.table1.bankPos')} <strong>10,000</strong>
                            </div>
                            <div>
                              {t('posTerminalPage.table1.bankCashPos')} <strong>7,000</strong>
                            </div>
                            <div>
                              {t('posTerminalPage.table1.merchantCashPos')} <strong>3,000</strong>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-500 italic">
                  {t('posTerminalPage.mposVendistaNote')}
                </p>
              </div>

              {/* Աղյուսակ 2 */}
              <div className="space-y-3 pt-6">
                <p className="font-semibold text-gray-800 leading-relaxed">
                  {t('posTerminalPage.table2.introPrefix')}{' '}
                  <span className="text-[#6400dc] font-bold underline cursor-pointer">
                    {t('posTerminalPage.cbaCodeLink')}
                  </span>{' '}
                  {t('posTerminalPage.table2.introSuffix')}
                </p>

                <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[700px]">
                    <thead>
                      <tr className="bg-purple-50/50 border-b border-gray-200 text-gray-900 font-bold">
                        <th className="p-3">{t('posTerminalPage.table2.colType')}</th>
                        <th className="p-3">{t('posTerminalPage.table2.colArca')}</th>
                        <th className="p-3">{t('posTerminalPage.table2.colLocalMcVisaMax')}</th>
                        <th className="p-3">{t('posTerminalPage.table2.colLocalUpay')}</th>
                        <th className="p-3">{t('posTerminalPage.table2.colForeignCards')}</th>
                        <th className="p-3">{t('posTerminalPage.table2.colQr')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">
                          {t('posTerminalPage.rowAmount')}
                        </td>
                        <td className="p-3">max 0.5 %</td>
                        <td className="p-3">max 0.9 %</td>
                        <td className="p-3">1.7 %</td>
                        <td className="p-3">3.0 %</td>
                        <td className="p-3">1 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50" colSpan="2">
                          {t('posTerminalPage.table2.maxMonthlyLabel')}
                        </td>
                        <td className="p-3 font-bold text-neutral-900" colSpan="4">
                          <div className="space-y-1">
                            <div>
                              {t('posTerminalPage.table2.yerevan')} <strong>4,600</strong>
                            </div>
                            <div>
                              {t('posTerminalPage.table2.regionalCities')} <strong>3,000</strong>
                            </div>
                            <div>
                              {t('posTerminalPage.table2.villages')} <strong>1,000</strong>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-500 italic">
                  {t('posTerminalPage.mposVendistaNote')}
                </p>
              </div>

              <ul className="list-disc pl-5 space-y-2 text-gray-700 pt-4">
                <li>{t('posTerminalPage.feat1')}</li>
                <li>{t('posTerminalPage.feat2')}</li>
                <li>{t('posTerminalPage.feat3')}</li>
              </ul>

              <p className="text-gray-800 pt-2 font-semibold">
                {t('posTerminalPage.applyStepTitle')}
              </p>

              <p className="text-gray-700 pl-4">
                {t('posTerminalPage.applyStepDesc')}
              </p>

              <p className="font-bold text-neutral-900 text-sm md:text-base pt-2">
                {t('posTerminalPage.futureLine')}
              </p>
            </div>
          </div>
        </main>

        <EvocaOnlineMobile />
      </div>

      <Footer />
    </div>
  );
}