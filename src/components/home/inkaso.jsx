import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function Inkaso() {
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
            <span>{t('collectionPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('collectionPage.breadcrumb.tradeFinance')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('collectionPage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('collectionPage.title')}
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
                {t('collectionPage.p1')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('collectionPage.p2')}
              </p>

              <h3 className="text-sm sm:text-base font-bold text-[#6400dc] pt-2">
                {t('collectionPage.formsTitle')}
              </h3>

              <ul className="list-disc pl-5 space-y-3 text-gray-700">
                <li>
                  <strong>{t('collectionPage.dpBold')}</strong> {t('collectionPage.dpText')}
                </li>
                <li>
                  <strong>{t('collectionPage.daBold')}</strong> {t('collectionPage.daText')}
                </li>
              </ul>

              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-wide pt-6 mb-4">
                {t('collectionPage.tariffsTitle')}
              </h2>

              <p className="text-gray-800 leading-relaxed">
                {t('collectionPage.tariffsDesc')}
              </p>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}