import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function CSR() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Sub-header navigation menu for About Us */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 text-xs font-semibold overflow-x-auto whitespace-nowrap">
            <Link to="/mer-masin" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.general')}
            </Link>
            <Link to="/mer-masin/karucvacq" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.structure')}
            </Link>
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
            <span className="border-b-2 border-white pb-1 cursor-pointer font-black">
              {t('aboutUsPage.subnav.csr')}
            </span>
            <Link to="/mer-masin/xumb" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.group')}
            </Link>
          </div>
        </div>

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-8 md:space-y-12 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 flex items-center gap-2 flex-wrap">
            <Link to="/mer-masin" className="hover:text-[#6400dc]">
              {t('aboutUsPage.breadcrumb.aboutUs')}
            </Link>
            <span>/</span>
            <span>{t('aboutUsPage.breadcrumb.aboutEvoca')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">
              {t('aboutUsPage.subnav.csr')}
            </span>
          </div>

          {/* Top Section: Title/Description and Image side-by-side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
            <div className="space-y-4 md:space-y-6">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 leading-tight">
                {t('csrPage.titleLine1')}
                <br />
                {t('csrPage.titleLine2')}
                <br />
                {t('csrPage.titleLine3')}
              </h1>
              <p className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed">
                {t('csrPage.bannerDesc')}
              </p>
            </div>
            <div>
              <img
                src="https://www.evoca.am/images-cache/menu/1/17108330711252/780x585.png"
                alt={t('csrPage.imgAlt')}
                className="rounded-2xl sm:rounded-3xl shadow-sm w-full object-cover"
              />
            </div>
          </div>

          {/* Detailed Content Section */}
          <div className="space-y-5 md:space-y-6 text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed pt-4 md:pt-6">
            <p>
              <strong>{t('csrPage.bankName')}</strong> {t('csrPage.intro')}
            </p>

            <ul className="space-y-3 pl-2">
              <li className="flex items-start gap-3">
                <span className="text-[#6400dc] font-bold shrink-0">—</span>
                <span>{t('csrPage.area1')}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#6400dc] font-bold shrink-0">—</span>
                <span>{t('csrPage.area2')}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#6400dc] font-bold shrink-0">—</span>
                <span>{t('csrPage.area3')}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#6400dc] font-bold shrink-0">—</span>
                <span>{t('csrPage.area4')}</span>
              </li>
            </ul>

            <p className="pt-4 font-medium text-neutral-900">
              {t('csrPage.closing')}
            </p>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}