import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function MobilePos() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('mobilePosPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('mobilePosPage.breadcrumb.digital')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('mobilePosPage.title')}</span>
          </div>

          {/* Banner / Header Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12 bg-gray-50 rounded-3xl p-6 sm:p-8 md:p-10 border border-gray-100">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-4 sm:mb-6">
                {t('mobilePosPage.title')}
              </h1>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                <strong>{t('mobilePosPage.bankBold')}</strong> {t('mobilePosPage.bannerDesc')}
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16697156723793/780x585.png"
                alt={t('mobilePosPage.imgAlt')}
                className="w-full max-w-md rounded-2xl shadow-sm object-cover"
              />
            </div>
          </div>

          <div className="flex gap-8 items-start mb-12">
            {/* Սոց․ ցանցերի կոճակներ */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28 shrink-0">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Հիմնական բովանդակություն */}
            <div className="flex-1 space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <p className="text-gray-800 leading-relaxed">
                <strong>{t('mobilePosPage.mposBold')}</strong> {t('mobilePosPage.p1')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('mobilePosPage.p2')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('mobilePosPage.p3Prefix')}{' '}
                <span className="text-[#6400dc] font-bold underline cursor-pointer">
                  {t('mobilePosPage.appLink')}
                </span>
                {t('mobilePosPage.p3Suffix')}
              </p>

              <p className="text-gray-800 leading-relaxed">
                {t('mobilePosPage.p4')}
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