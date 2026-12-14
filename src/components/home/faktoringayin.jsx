import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function Faktoringayin() {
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
            <span>{t('factoringPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('factoringPage.breadcrumb.tradeFinance')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('factoringPage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('factoringPage.title')}
          </h1>

          <div className="flex gap-8 items-start mb-12">
            {/* Սոց․ ցանցերի կոճակներ */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Հիմնական բովանդակություն */}
            <div className="flex-1 space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed w-full">
              <p className="text-gray-800 leading-relaxed">
                {t('factoringPage.p1')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('factoringPage.p2')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('factoringPage.p3')}
              </p>

              <h3 className="text-sm sm:text-base font-bold text-[#6400dc] pt-4">
                {t('factoringPage.termsTitle')}
              </h3>

              {/* Պայմանների աղյուսակ */}
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                <table className="w-full text-left border-collapse text-xs md:text-sm min-w-[650px]">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50 w-1/3">
                        {t('factoringPage.rows.r1Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r1Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r2Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r2Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r3Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r3Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r4Label')}
                      </td>
                      <td className="p-3 text-gray-700 space-y-1">
                        <div>• {t('factoringPage.rows.r4Val1')}</div>
                        <div>• {t('factoringPage.rows.r4Val2')}</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r5Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r5Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r6Label')}
                      </td>
                      <td className="p-3 text-gray-700 space-y-1">
                        <div>
                          <strong>{t('factoringPage.rows.curAmd')}</strong> – {t('factoringPage.rows.from12')}
                        </div>
                        <div>
                          <strong>{t('factoringPage.rows.curUsd')}</strong> – {t('factoringPage.rows.from8')}
                        </div>
                        <div>
                          <strong>{t('factoringPage.rows.curEur')}</strong> – {t('factoringPage.rows.from6')}
                        </div>
                        <div>
                          <strong>{t('factoringPage.rows.curRub')}</strong> – {t('factoringPage.rows.from12')}
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r7Label')}
                      </td>
                      <td className="p-3 text-gray-700">
                        {t('factoringPage.rows.r7ValLine1')}
                        <br />
                        {t('factoringPage.rows.r7ValLine2')}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r8Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r8Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r9Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r9Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r10Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r10Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r11Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r11Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r12Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r12Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r13Label')}
                      </td>
                      <td className="p-3 text-gray-700">{t('factoringPage.rows.r13Val')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold bg-purple-50/50">
                        {t('factoringPage.rows.r14Label')}
                      </td>
                      <td className="p-3 text-gray-700">
                        {t('factoringPage.rows.r14ValLine1')}
                        <br />
                        {t('factoringPage.rows.r14ValLine2')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Փաստաթղթեր */}
              <div className="pt-6 space-y-4 border-t border-gray-100">
                <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                  {t('factoringPage.documentsTitle')}
                </h3>
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-purple-200 transition">
                  <a
                    href="https://www.evoca.am/files/global_files/1/information-summary-loan-07-04-2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6400dc] font-bold underline hover:text-purple-800 block text-xs sm:text-sm"
                  >
                    {t('factoringPage.infoSummaryLink')}
                  </a>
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