import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function Dijital() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-6 md:py-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('vposPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('vposPage.breadcrumb.digital')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('vposPage.title')}</span>
          </div>

          {/* Banner / Header Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center mb-10 md:mb-12 bg-gray-50 rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-10 border border-gray-100">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-4 md:mb-6">
                {t('vposPage.title')}
              </h1>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                <strong>{t('vposPage.vposBold')}</strong> {t('vposPage.bannerDesc')}
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16158111599306/780x585.jpg"
                alt={t('vposPage.title')}
                className="w-full max-w-md rounded-xl md:rounded-2xl shadow-sm object-cover"
              />
            </div>
          </div>

          <div className="flex gap-8 items-start mb-12">
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            <div className="flex-1 space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed w-full">
              <p className="text-gray-800 leading-relaxed">
                {t('vposPage.p1')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('vposPage.p2')}
              </p>

              <p className="text-gray-800 font-medium">
                {t('vposPage.p3')}
              </p>

              <h3 className="text-sm sm:text-base font-bold text-[#6400dc] pt-2">
                {t('vposPage.whyTitle')}
              </h3>

              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>{t('vposPage.whyB1')}</li>
                <li>{t('vposPage.whyB2')}</li>
              </ul>

              <p className="font-bold text-gray-900 pt-2">
                {t('vposPage.tariffsIntro')}
              </p>

              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[650px]">
                  <thead>
                    <tr className="bg-purple-50/50 border-b border-gray-200 text-gray-900 font-bold">
                      <th className="p-3">{t('vposPage.table.colType')}</th>
                      <th className="p-3">{t('vposPage.table.colArca')}</th>
                      <th className="p-3">{t('vposPage.table.colLocalCards')}</th>
                      <th className="p-3">{t('vposPage.table.colForeignCards')}</th>
                      <th className="p-3">{t('vposPage.table.colQr')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    <tr>
                      <td className="p-3 font-medium bg-gray-50">
                        {t('vposPage.table.rowAmount')}
                        <sup>[1]</sup>
                      </td>
                      <td className="p-3">1.50%</td>
                      <td className="p-3">1.90%</td>
                      <td className="p-3">3.00%</td>
                      <td className="p-3">1%</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium bg-gray-50" colSpan="3">
                        {t('vposPage.table.rowTurnover')}
                      </td>
                      <td className="p-3 font-bold text-neutral-900" colSpan="2">
                        3000<sup>[2]</sup>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium bg-gray-50" colSpan="3">
                        {t('vposPage.table.rowCustomDesign')}
                      </td>
                      <td className="p-3 font-bold text-neutral-900" colSpan="2">
                        20000<sup>[3]</sup>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="space-y-1 text-[11px] sm:text-xs text-gray-500 pt-2 border-b border-gray-100 pb-4">
                <p>
                  <sup>[1]</sup> {t('vposPage.footnotes.f1')}
                </p>
                <p>
                  <sup>[2]</sup> {t('vposPage.footnotes.f2')}
                </p>
                <p>
                  <sup>[3]</sup> {t('vposPage.footnotes.f3')}
                </p>
              </div>

              <ul className="list-disc pl-5 space-y-2 text-gray-700 pt-2">
                <li>{t('vposPage.feat1')}</li>
                <li>{t('vposPage.feat2')}</li>
                <li>{t('vposPage.feat3')}</li>
                <li>{t('vposPage.feat4')}</li>
              </ul>

              <p className="text-gray-800 pt-2">
                {t('vposPage.applyPrefix')}{' '}
                <span className="text-[#6400dc] font-bold underline cursor-pointer">
                  {t('vposPage.applyLink')}
                </span>{' '}
                {t('vposPage.applySuffix')}
              </p>

              <ol className="list-decimal pl-5 space-y-2 text-gray-700">
                <li>{t('vposPage.step1')}</li>
                <li>{t('vposPage.step2')}</li>
              </ol>

              <p className="font-bold text-neutral-900 text-sm sm:text-base pt-2">
                {t('vposPage.digitalFuture')}
              </p>

              <p className="text-gray-800 pt-4">
                {t('vposPage.posLoanIntro')}
              </p>

              <div className="py-4">
                <img
                  src="https://www.evoca.am/file_manager/pos2-600x315.jpg"
                  alt={t('vposPage.posLoanImgAlt')}
                  className="w-full max-w-md rounded-2xl border border-gray-100 shadow-xs object-cover"
                />
              </div>

              <div className="pt-4 space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900">
                  {t('vposPage.loanHeading')}
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {t('vposPage.loanDesc')}
                </p>

                <p className="font-bold text-[#6400dc]">{t('vposPage.eligibleTitle')}</p>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  <li>{t('vposPage.loanElig1')}</li>
                  <li>{t('vposPage.loanElig2')}</li>
                </ul>

                <p className="font-bold text-[#6400dc]">{t('vposPage.collateralTitle')}</p>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  <li>{t('vposPage.col1')}</li>
                  <li>{t('vposPage.col2')}</li>
                </ul>

                <p className="text-gray-800">
                  {t('vposPage.successLine')}
                </p>
                <p className="text-gray-800">
                  {t('vposPage.termsLinkPrefix')}{' '}
                  <span className="text-[#6400dc] font-bold underline cursor-pointer">
                    {t('vposPage.hereLink')}
                  </span>
                  :
                </p>
              </div>

              <div className="pt-6 space-y-4 border-t border-gray-100">
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900">
                  {t('vposPage.overdraftHeading')}
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {t('vposPage.overdraftDesc')}
                </p>

                <p className="font-bold text-[#6400dc]">{t('vposPage.eligibleTitle')}</p>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  <li>{t('vposPage.overdraftElig1')}</li>
                  <li>{t('vposPage.overdraftElig2')}</li>
                </ul>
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