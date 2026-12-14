import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function EvocaTouch() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('touchPage.breadcrumb.individual')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('touchPage.title')}</span>
          </div>

          {/* Title Header */}
          <div className="mb-8 md:mb-10">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight mb-4">
              {t('touchPage.title')}
            </h1>
          </div>

          {/* Content Description */}
          <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed mb-12">
            <p>{t('touchPage.p1')}</p>
            <p>{t('touchPage.p2')}</p>
            <p>{t('touchPage.p3')}</p>
            <p>{t('touchPage.p4')}</p>
            <p>{t('touchPage.p5')}</p>
            <p>{t('touchPage.p6')}</p>
            <p>{t('touchPage.p7')}</p>

            <ul className="space-y-2 pl-4 list-disc">
              <li>{t('touchPage.f1')}</li>
              <li>{t('touchPage.f2')}</li>
              <li>{t('touchPage.f3')}</li>
              <li>{t('touchPage.f4')}</li>
              <li>{t('touchPage.f5')}</li>
              <li>{t('touchPage.f6')}</li>
              <li>{t('touchPage.f7')}</li>
              <li>{t('touchPage.f8')}</li>
              <li>{t('touchPage.f9')}</li>
              <li>{t('touchPage.f10')}</li>
            </ul>

            <p>{t('touchPage.p8')}</p>
            <p>{t('touchPage.p9')}</p>
            <p>{t('touchPage.p10')}</p>
            <p className="font-bold text-[#6400dc] text-sm sm:text-base pt-2">
              {t('touchPage.tagline')}
            </p>
          </div>

          <EvocaOnlineMobile />
        </main>
      </div>

      <Footer />
    </div>
  );
}