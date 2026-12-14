import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function Bajneterer() {
  const { t } = useTranslation();
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Sub-header navigation menu for About Us */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 text-xs font-semibold overflow-x-auto whitespace-nowrap scrollbar-none">
            <Link to="/mer-masin" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.general')}
            </Link>
            <Link to="/mer-masin/karucvacq" className="text-purple-200 hover:text-white cursor-pointer">
              {t('aboutUsPage.subnav.structure')}
            </Link>
            <span className="border-b-2 border-white pb-1 cursor-pointer font-black">
              {t('aboutUsPage.subnav.shareholders')}
            </span>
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
              {t('aboutUsPage.subnav.shareholders')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 md:mb-8">
            {t('shareholdersPage.title')}
          </h1>

          {/* Shareholder Profile Section */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="flex flex-col items-center space-y-4">
              <img
                src="https://www.evoca.am/file_manager/Shareholders/Mareta%20Gevorkyan%20Evocabank.png"
                alt={t('shareholdersPage.profileName')}
                className="rounded-2xl shadow-md w-full max-w-[280px] object-cover"
              />
              <div className="flex gap-3 text-gray-400">
                <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-purple-100 hover:text-[#6400dc] transition">
                  f
                </span>
                <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-purple-100 hover:text-[#6400dc] transition">
                  in
                </span>
                <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-purple-100 hover:text-[#6400dc] transition">
                  ✉
                </span>
              </div>
            </div>

            <div className="md:col-span-2 space-y-4 text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed">
              <h2 className="text-xl md:text-2xl font-bold text-[#6400dc]">
                {t('shareholdersPage.profileName')}
              </h2>
              <p>{t('shareholdersPage.p1')}</p>
              <p>{t('shareholdersPage.p2')}</p>
              <p>{t('shareholdersPage.p3')}</p>
              <p className="font-semibold text-neutral-900 pt-2">
                <span className="text-[#6400dc]">{t('shareholdersPage.noteBold')}</span>{' '}
                {t('shareholdersPage.noteText')}
              </p>
            </div>
          </div>

          {/* ANHRAZHESHT TEXEKATVUTYUN (Accordions) */}
          <section className="space-y-6 pt-6">
            <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-neutral-900">
              {t('shareholdersPage.requiredInfoTitle')}
            </h2>

            <div className="space-y-4">
              {/* Accordion 1: Ուշադրություն */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-xs">
                <button
                  type="button"
                  onClick={() => toggleAccordion(1)}
                  className="w-full px-4 sm:px-6 py-4 flex justify-between items-center text-left font-bold text-neutral-800 hover:bg-gray-50 transition cursor-pointer text-xs sm:text-sm"
                >
                  <span>{t('shareholdersPage.acc1.title')}</span>
                  <span className={`transform transition-transform ${openAccordion === 1 ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                {openAccordion === 1 && (
                  <div className="px-4 sm:px-6 pb-6 text-xs sm:text-sm text-gray-700 space-y-3 border-t border-gray-100 pt-4 leading-relaxed">
                    <p>{t('shareholdersPage.acc1.p1')}</p>
                    <p>{t('shareholdersPage.acc1.p2')}</p>
                    <p>{t('shareholdersPage.acc1.p3')}</p>
                    <p>{t('shareholdersPage.acc1.p4')}</p>
                  </div>
                )}
              </div>

              {/* Accordion 2: Տեղեկատվություն մեր կանոնադրական կապիտալի փոփոխության վերաբերյալ */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-xs">
                <button
                  type="button"
                  onClick={() => toggleAccordion(2)}
                  className="w-full px-4 sm:px-6 py-4 flex justify-between items-center text-left font-bold text-neutral-800 hover:bg-gray-50 transition cursor-pointer text-xs sm:text-sm"
                >
                  <span>{t('shareholdersPage.acc2.title')}</span>
                  <span className={`transform transition-transform ${openAccordion === 2 ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                {openAccordion === 2 && (
                  <div className="px-4 sm:px-6 pb-6 text-xs sm:text-sm text-gray-700 space-y-3 border-t border-gray-100 pt-4 leading-relaxed">
                    <p>{t('shareholdersPage.acc2.p1')}</p>
                    <p>{t('shareholdersPage.acc2.p2')}</p>
                    <p>{t('shareholdersPage.acc2.p3')}</p>
                    <p>{t('shareholdersPage.acc2.p4')}</p>
                    <p>{t('shareholdersPage.acc2.p5')}</p>
                    <p>{t('shareholdersPage.acc2.p6')}</p>
                  </div>
                )}
              </div>

              {/* Accordion 3: Տեղեկատվություն շահաբաժինների բաշխման վերաբերյալ */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-xs">
                <button
                  type="button"
                  onClick={() => toggleAccordion(3)}
                  className="w-full px-4 sm:px-6 py-4 flex justify-between items-center text-left font-bold text-neutral-800 hover:bg-gray-50 transition cursor-pointer text-xs sm:text-sm"
                >
                  <span>{t('shareholdersPage.acc3.title')}</span>
                  <span className={`transform transition-transform ${openAccordion === 3 ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                {openAccordion === 3 && (
                  <div className="px-4 sm:px-6 pb-6 text-xs sm:text-sm text-gray-700 space-y-3 border-t border-gray-100 pt-4 leading-relaxed">
                    <p>{t('shareholdersPage.acc3.p1')}</p>
                    <p>{t('shareholdersPage.acc3.p2')}</p>
                    <p>{t('shareholdersPage.acc3.p3')}</p>
                    <p>{t('shareholdersPage.acc3.p4')}</p>
                    <p>{t('shareholdersPage.acc3.p5')}</p>
                    <p>{t('shareholdersPage.acc3.p6')}</p>
                    <p>{t('shareholdersPage.acc3.p7')}</p>
                    <p>{t('shareholdersPage.acc3.p8')}</p>
                    <p>{t('shareholdersPage.acc3.p9')}</p>
                    <p>{t('shareholdersPage.acc3.p10')}</p>
                    <p>{t('shareholdersPage.acc3.p11')}</p>
                    <p>{t('shareholdersPage.acc3.p12')}</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}