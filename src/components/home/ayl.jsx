import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function Ayl() {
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
            <span>{t('safeDepositBoxesPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('safeDepositBoxesPage.breadcrumb.other')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('safeDepositBoxesPage.title')}</span>
          </div>

          {/* Banner / Header Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center mb-10 md:mb-12 bg-gray-50 rounded-2xl sm:rounded-3xl p-6 md:p-10 border border-gray-100">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-4 md:mb-6">
                {t('safeDepositBoxesPage.title')}
              </h1>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                {t('safeDepositBoxesPage.bannerDesc')}
              </p>
            </div>
            <div className="flex justify-center w-full">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16154664725996/780x585.jpg"
                alt={t('safeDepositBoxesPage.imgAlt')}
                className="w-full max-w-md rounded-2xl shadow-sm object-cover"
              />
            </div>
          </div>

          <div className="flex gap-8 items-start mb-12">
            {/* Սոց․ ցանցերի կոճակներ */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Հիմնական բովանդակություն */}
            <div className="flex-1 space-y-6 text-xs md:text-sm text-gray-700 leading-relaxed w-full">
              <p className="text-gray-800 leading-relaxed">
                {t('safeDepositBoxesPage.p1')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('safeDepositBoxesPage.p2')}
              </p>

              <p className="text-gray-800 font-medium">
                {t('safeDepositBoxesPage.p3')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('safeDepositBoxesPage.p4')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('safeDepositBoxesPage.p5')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('safeDepositBoxesPage.p6')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('safeDepositBoxesPage.p7')}
              </p>

              {/* 1. Աղյուսակ - ՀՀ ռեզիդենտներ */}
              <div className="pt-4 space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900">
                  {t('safeDepositBoxesPage.table1Title')}
                </h2>

                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[500px]">
                    <thead>
                      <tr className="bg-purple-50/50 border-b border-gray-200 text-gray-900 font-bold">
                        <th className="p-3">{t('safeDepositBoxesPage.table.term')}</th>
                        <th className="p-3 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.sizes')}
                        </th>
                      </tr>
                      <tr className="bg-gray-50 border-b border-gray-200 text-gray-700 font-semibold text-center">
                        <th className="p-3"></th>
                        <th className="p-3">{t('safeDepositBoxesPage.table.small')}</th>
                        <th className="p-3">{t('safeDepositBoxesPage.table.medium')}</th>
                        <th className="p-3">{t('safeDepositBoxesPage.table.large')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.d14')}</td>
                        <td className="p-3 text-center">5,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">7,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">10,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.m1')}</td>
                        <td className="p-3 text-center">7,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">10,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">12,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.m3')}</td>
                        <td className="p-3 text-center">10,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">15,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">20,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.m6')}</td>
                        <td className="p-3 text-center">15,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">20,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">25,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.m12')}</td>
                        <td className="p-3 text-center">30,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">40,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">50,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.longTerm')}</td>
                        <td className="p-3 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.contractual')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.keyLoss')}</td>
                        <td className="p-3 font-bold text-neutral-900 text-center" colSpan="3">
                          20,000 {t('safeDepositBoxesPage.amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.boxDamage')}</td>
                        <td className="p-3 font-bold text-neutral-900 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.tripleDamage')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.lateKey')}</td>
                        <td className="p-3 font-bold text-neutral-900 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.lateKeyVal')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.otherStorage')}</td>
                        <td className="p-3 font-bold text-neutral-900 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.otherStorageVal')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 2. Աղյուսակ - Օտարերկրյա քաղաքացիներ */}
              <div className="pt-6 space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900">
                  {t('safeDepositBoxesPage.table2Title')}
                </h2>

                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[500px]">
                    <thead>
                      <tr className="bg-purple-50/50 border-b border-gray-200 text-gray-900 font-bold">
                        <th className="p-3">{t('safeDepositBoxesPage.table.term')}</th>
                        <th className="p-3 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.sizes')}
                        </th>
                      </tr>
                      <tr className="bg-gray-50 border-b border-gray-200 text-gray-700 font-semibold text-center">
                        <th className="p-3"></th>
                        <th className="p-3">{t('safeDepositBoxesPage.table.small')}</th>
                        <th className="p-3">{t('safeDepositBoxesPage.table.medium')}</th>
                        <th className="p-3">{t('safeDepositBoxesPage.table.large')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.d14')}</td>
                        <td className="p-3 text-center">25,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">35,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">50,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.m1')}</td>
                        <td className="p-3 text-center">35,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">50,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">60,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.m3')}</td>
                        <td className="p-3 text-center">50,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">75,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">100,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.m6')}</td>
                        <td className="p-3 text-center">75,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">100,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">125,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.m12')}</td>
                        <td className="p-3 text-center">100,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">125,000 {t('safeDepositBoxesPage.amd')}</td>
                        <td className="p-3 text-center">150,000 {t('safeDepositBoxesPage.amd')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.longTerm')}</td>
                        <td className="p-3 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.contractual')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.keyLoss')}</td>
                        <td className="p-3 font-bold text-neutral-900 text-center" colSpan="3">
                          20,000 {t('safeDepositBoxesPage.amd')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.boxDamage')}</td>
                        <td className="p-3 font-bold text-neutral-900 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.tripleDamage')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.lateKey')}</td>
                        <td className="p-3 font-bold text-neutral-900 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.lateKeyVal')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium bg-gray-50">{t('safeDepositBoxesPage.table.otherStorage')}</td>
                        <td className="p-3 font-bold text-neutral-900 text-center" colSpan="3">
                          {t('safeDepositBoxesPage.table.otherStorageVal')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Նշում */}
              <div className="pt-2 text-xs text-gray-500 italic">
                <p>
                  <strong>{t('safeDepositBoxesPage.noteBold')}</strong> {t('safeDepositBoxesPage.noteText')}
                </p>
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