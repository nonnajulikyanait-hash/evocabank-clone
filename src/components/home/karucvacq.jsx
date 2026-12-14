import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function Karucvacq() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Sub-header navigation menu for About Us */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <Link to="/mer-masin" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.general')}
            </Link>
            <span className="border-b-2 border-white pb-1 cursor-pointer font-black">
              {t('aboutUsPage.subnav.structure')}
            </span>
            <Link to="/mer-masin/bajneterer" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.shareholders')}
            </Link>
            <Link to="/mer-masin/xekavarutyun" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.management')}
            </Link>
            <Link to="/mer-masin/gortsynkerner" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.partners')}
            </Link>
            <Link to="/mer-masin/mrcanakner" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.awards')}
            </Link>
            <Link to="/mer-masin/csr" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.csr')}
            </Link>
            <Link to="/mer-masin/xumb" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.group')}
            </Link>
          </div>
        </div>

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-6 md:space-y-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 flex items-center gap-2 flex-wrap">
            <Link to="/mer-masin" className="hover:text-[#6400dc]">
              {t('aboutUsPage.breadcrumb.aboutUs')}
            </Link>
            <span>/</span>
            <span>{t('aboutUsPage.breadcrumb.aboutEvoca')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">
              {t('aboutUsPage.subnav.structure')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 md:mb-8">
            {t('structurePage.title')}
          </h1>

          {/* Structure Image */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-gray-100 shadow-xs flex justify-center overflow-x-auto">
            <img
              src="https://www.evoca.am/file_manager/structure/final/structure-hy.png"
              alt={t('structurePage.imgAlt')}
              className="max-w-full h-auto object-contain min-w-[600px] sm:min-w-0"
            />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}