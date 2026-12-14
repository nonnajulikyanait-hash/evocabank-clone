import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function Sakagner() {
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
            <span>{t('terminalTariffsPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('terminalTariffsPage.breadcrumb.digital')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('terminalTariffsPage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('terminalTariffsPage.title')}
          </h1>

          <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
            {/* Սոց․ ցանցերի կոճակներ */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28 shrink-0">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Հիմնական բովանդակություն */}
            <div className="flex-1 w-full space-y-8 md:space-y-10 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <div className="space-y-4">
                <p className="text-gray-800 leading-relaxed">
                  {t('terminalTariffsPage.intro1')}
                </p>
                <p className="text-gray-800 leading-relaxed">
                  {t('terminalTariffsPage.intro2')}
                </p>
              </div>

              {/* 1. Telcell */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                  {t('terminalTariffsPage.telcell.title')}
                </h2>
                <div className="py-2">
                  <img
                    src="https://www.evoca.am/file_manager/telcell-evoca-logo.png"
                    alt="Telcell Logo"
                    className="h-12 md:h-16 object-contain max-w-full"
                  />
                </div>
                <p className="text-gray-800 leading-relaxed">
                  {t('terminalTariffsPage.telcell.p1')}
                </p>
                <p className="text-gray-800 leading-relaxed">
                  {t('terminalTariffsPage.telcell.p2Prefix')}{' '}
                  <span className="text-[#6400dc] font-bold underline cursor-pointer">
                    {t('terminalTariffsPage.hereLink')}
                  </span>
                  :
                </p>
                <p className="text-gray-800 leading-relaxed">
                  {t('terminalTariffsPage.telcell.p3Prefix')}{' '}
                  <strong>{t('terminalTariffsPage.zeroPercent')}</strong>{' '}
                  {t('terminalTariffsPage.telcell.p3Suffix')}
                </p>

                <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[320px]">
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">
                          {t('terminalTariffsPage.accountTopup')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.upTo100kIncl')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee300Amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">
                          {t('terminalTariffsPage.cardTopup')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.upTo100kIncl')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee300Amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">
                          {t('terminalTariffsPage.loanRepayment')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.upTo100kIncl')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee300Amd')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 2. uPay */}
              <div className="space-y-4 pt-6 border-t border-gray-100">
                <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                  {t('terminalTariffsPage.upay.title')}
                </h2>
                <div className="py-2">
                  <img
                    src="https://www.evoca.am/file_manager/uPay-evoca.png"
                    alt="uPay Logo"
                    className="h-12 md:h-16 object-contain max-w-full"
                  />
                </div>
                <p className="text-gray-800 leading-relaxed">
                  {t('terminalTariffsPage.upay.p1')}
                </p>
                <p className="text-gray-800 leading-relaxed font-semibold">
                  {t('terminalTariffsPage.upay.p2')}
                </p>

                <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[320px]">
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium bg-gray-50" rowSpan="2">
                          {t('terminalTariffsPage.upay.rowLabel')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.upay.upTo35k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee200Amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3">{t('terminalTariffsPage.upay.over35k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.upay.over35kFee')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 3. ՄոբիԴրամ */}
              <div className="space-y-4 pt-6 border-t border-gray-100">
                <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                  {t('terminalTariffsPage.mobidram.title')}
                </h2>
                <div className="py-2">
                  <img
                    src="https://www.evoca.am/file_manager/mobidram-evoca.jpg"
                    alt="MobiDram Logo"
                    className="h-12 md:h-16 object-contain rounded-lg max-w-full"
                  />
                </div>
                <p className="text-gray-800 leading-relaxed">
                  {t('terminalTariffsPage.listPrefix')}{' '}
                  <span className="text-[#6400dc] font-bold underline cursor-pointer">
                    {t('terminalTariffsPage.hereLink')}
                  </span>
                  :
                </p>
                <p className="text-gray-800 leading-relaxed font-semibold">
                  {t('terminalTariffsPage.mobidram.p2')}
                </p>

                <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[320px]">
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium bg-gray-50" rowSpan="2">
                          {t('terminalTariffsPage.loanRepayment')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.upTo50k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee200Amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3">{t('terminalTariffsPage.range50to100k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee300Amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50" rowSpan="2">
                          {t('terminalTariffsPage.mobidram.accountsCardsTopup')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.upTo50k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee200Amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3">{t('terminalTariffsPage.range50to100k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee300Amd')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 4. iDram */}
              <div className="space-y-4 pt-6 border-t border-gray-100">
                <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                  {t('terminalTariffsPage.idram.title')}
                </h2>
                <div className="py-2">
                  <img
                    src="https://www.evoca.am/file_manager/idram-evoca.png"
                    alt="iDram Logo"
                    className="h-12 md:h-16 object-contain max-w-full"
                  />
                </div>
                <p className="text-gray-800 leading-relaxed font-semibold">
                  {t('terminalTariffsPage.idram.p1')}
                </p>

                <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[320px]">
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium bg-gray-50" rowSpan="3">
                          {t('terminalTariffsPage.loanRepayment')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.upTo15k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee100Amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3">{t('terminalTariffsPage.range15to50k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee200Amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3">{t('terminalTariffsPage.range50to100k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee300Amd')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 5. EasyPay */}
              <div className="space-y-4 pt-6 border-t border-gray-100">
                <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                  {t('terminalTariffsPage.easypay.title')}
                </h2>
                <div className="py-2">
                  <img
                    src="https://www.evoca.am/file_manager/easypay-evoca.png"
                    alt="EasyPay Logo"
                    className="h-12 md:h-16 object-contain max-w-full"
                  />
                </div>
                <p className="text-gray-800 leading-relaxed">
                  {t('terminalTariffsPage.easypay.p1Prefix')}{' '}
                  <span className="text-[#6400dc] font-bold underline cursor-pointer">
                    {t('terminalTariffsPage.hereLink')}
                  </span>
                  :
                </p>
                <p className="text-gray-800 leading-relaxed">
                  {t('terminalTariffsPage.easypay.p2Prefix')}{' '}
                  <strong>{t('terminalTariffsPage.zeroPercent')}</strong>{' '}
                  {t('terminalTariffsPage.easypay.p2Suffix')}
                </p>

                <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[320px]">
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">
                          {t('terminalTariffsPage.accountTopup')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.range1to100k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.easypay.feeMax1200')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">
                          {t('terminalTariffsPage.cardTopup')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.range1to100k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.easypay.feeMax1200')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">
                          {t('terminalTariffsPage.loanRepayment')}
                        </td>
                        <td className="p-3">{t('terminalTariffsPage.range1to100k')}</td>
                        <td className="p-3 font-bold text-neutral-900 whitespace-nowrap">
                          {t('terminalTariffsPage.fee300Amd')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>

        <EvocaOnlineMobile />
      </div>

      <Footer />
    </div>
  );
}