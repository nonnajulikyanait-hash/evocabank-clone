import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function AylPoxancumner() {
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
            <span>{t('businessTransfersPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('businessTransfersPage.breadcrumb.other')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">
              {t('businessTransfersPage.breadcrumb.transfers')}
            </span>
          </div>

          {/* Banner / Header Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center mb-10 md:mb-12 bg-gray-50 rounded-2xl sm:rounded-3xl p-6 md:p-10 border border-gray-100">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-4 md:mb-6">
                {t('businessTransfersPage.title')}
              </h1>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                {t('businessTransfersPage.bannerDesc')}
              </p>
            </div>
            <div className="flex justify-center w-full">
              <img
                src="https://www.evoca.am/images-cache/menu/1/161163847135/780x585.jpg"
                alt={t('businessTransfersPage.imgAlt')}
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
              <h2 className="text-xl sm:text-2xl font-black text-neutral-900 pt-2">
                {t('businessTransfersPage.generalProvisionsTitle')}
              </h2>

              <p className="text-gray-800 leading-relaxed">
                {t('businessTransfersPage.p1')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('businessTransfersPage.p2')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('businessTransfersPage.p3')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('businessTransfersPage.p4')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('businessTransfersPage.p5')}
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