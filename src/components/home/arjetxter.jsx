import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function Arjetxter() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('investment'); // 'investment', 'bonds', 'hpd', 'repo', 'invest'
  const [openAccordions, setOpenAccordions] = useState({});
  const [openBondsAccordions, setOpenBondsAccordions] = useState({});
  const [openHpdAccordions, setOpenHpdAccordions] = useState({});

  // EvocaINVEST նյութերի և հարցերի վիճակները
  const [openUseful, setOpenUseful] = useState(false);
  const [openFaq, setOpenFaq] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState(null);

  const faqList = [
    {
      question: t('securitiesPage.invest.faq.q1'),
      answer: t('securitiesPage.invest.faq.a1'),
    },
    {
      question: t('securitiesPage.invest.faq.q2'),
      answer: t('securitiesPage.invest.faq.a2'),
    },
    {
      question: t('securitiesPage.invest.faq.q3'),
      answer: t('securitiesPage.invest.faq.a3'),
    },
    {
      question: t('securitiesPage.invest.faq.q4'),
      answer: t('securitiesPage.invest.faq.a4'),
    },
  ];

  const toggleAccordion = (index) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const toggleBondsAccordion = (index) => {
    setOpenBondsAccordions((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const toggleHpdAccordion = (index) => {
    setOpenHpdAccordions((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Purple Sub-bar #6400dc */}
        <div className="bg-[#6400dc] text-white py-3 px-4 shadow-inner">
          <div className="max-w-7xl mx-auto flex items-center space-x-6 md:space-x-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap scrollbar-none">
            <span
              onClick={() => setActiveTab('investment')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'investment' ? 'border-b-2 border-white text-white' : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('securitiesPage.tabs.investment')}
            </span>
            <span
              onClick={() => setActiveTab('bonds')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'bonds' ? 'border-b-2 border-white text-white' : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('securitiesPage.tabs.bonds')}
            </span>
            <span
              onClick={() => setActiveTab('hpd')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'hpd' ? 'border-b-2 border-white text-white' : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('securitiesPage.tabs.hpd')}
            </span>
            <span
              onClick={() => setActiveTab('repo')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'repo' ? 'border-b-2 border-white text-white' : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('securitiesPage.tabs.repo')}
            </span>
            <span
              onClick={() => setActiveTab('invest')}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'invest' ? 'border-b-2 border-white text-white' : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('securitiesPage.tabs.invest')}
            </span>
          </div>
        </div>

        {activeTab === 'investment' ? (
          /* ================= ՆԵՐԴՐՈՒՄԱՅԻՆ ԾԱՌԱՅՈՒԹՅՈՒՆՆԵՐ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
              <span>🏠</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.individual')}</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.securities')}</span>
              <span>/</span>
              <span className="text-gray-700 font-medium">{t('securitiesPage.tabs.investment')}</span>
            </div>

            <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-8 md:mb-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight">
                  {t('securitiesPage.investment.title')}
                </h1>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  {t('securitiesPage.investment.bannerDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16781890566687/780x585.jpg"
                  alt={t('securitiesPage.investment.title')}
                  className="rounded-2xl max-h-60 sm:max-h-80 object-cover shadow-md w-full md:w-auto"
                />
              </div>
            </div>

            <div className="space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed mb-10">
              <p>{t('securitiesPage.investment.p1')}</p>
            </div>

            <div className="space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed mb-10">
              <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                {t('securitiesPage.investment.howToBecomeTitle')}
              </h2>
              <p>
                {t('securitiesPage.investment.howToP1BeforeLink')}{' '}
                <a href="#" className="text-[#6400dc] underline font-medium">
                  {t('securitiesPage.here')}
                </a>
                {t('securitiesPage.investment.howToP1AfterLink')}
              </p>
              <p>{t('securitiesPage.investment.howToP2')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-10 bg-purple-50 p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-purple-100 text-xs md:text-sm">
              <div className="space-y-2">
                <h3 className="font-bold text-[#6400dc] text-base">{t('securitiesPage.investment.addressLabel')}</h3>
                <p className="text-gray-700">{t('securitiesPage.investment.addressValue')}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-[#6400dc] text-base">{t('securitiesPage.investment.contactLabel')}</h3>
                <p className="text-gray-700">
                  <strong>{t('securitiesPage.investment.phoneLabel')}</strong> 374 33 777 453
                  <br />
                  374 33 603 055
                </p>
                <p className="text-gray-700 pt-1">
                  <strong>{t('securitiesPage.investment.emailLabel')}</strong>{' '}
                  <a href="mailto:investsecurities@evoca.am" className="text-[#6400dc] underline">
                    investsecurities@evoca.am
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-red-50 p-4 sm:p-5 rounded-2xl border-l-4 border-red-500 text-red-700 font-semibold text-xs md:text-sm mb-12">
              {t('securitiesPage.investment.riskWarning')}
            </div>

            <div className="space-y-6 mb-16">
              <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                {t('securitiesPage.necessaryInfo')}
              </h2>

              <div className="space-y-4">
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleAccordion(0)}
                    className="w-full flex justify-between items-center p-4 text-left font-bold text-neutral-800 hover:bg-purple-50 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#6400dc]">⌄</span> {t('securitiesPage.investment.acc1Title')}
                    </span>
                    <span className="text-xs text-gray-400 font-normal">
                      {openAccordions[0] ? t('securitiesPage.close') : t('securitiesPage.open')}
                    </span>
                  </button>
                  {openAccordions[0] && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-3 text-xs md:text-sm text-gray-700 leading-relaxed">
                      <p className="font-bold text-[#6400dc]">{t('securitiesPage.investment.acc1Sub')}</p>
                      <p>{t('securitiesPage.investment.acc1Body')}</p>
                    </div>
                  )}
                </div>

                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleAccordion(1)}
                    className="w-full flex justify-between items-center p-4 text-left font-bold text-neutral-800 hover:bg-purple-50 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#6400dc]">⌄</span> {t('securitiesPage.investment.acc2Title')}
                    </span>
                    <span className="text-xs text-gray-400 font-normal">
                      {openAccordions[1] ? t('securitiesPage.close') : t('securitiesPage.open')}
                    </span>
                  </button>
                  {openAccordions[1] && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-2 text-xs md:text-sm text-gray-700">
                      <p>
                        <a href="#" className="text-[#6400dc] underline font-medium">
                          {t('securitiesPage.investment.acc2Link')}
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        ) : activeTab === 'bonds' ? (
          /* ================= ՊԱՐՏԱՏՈՄՍԵՐ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
              <span>🏠</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.individual')}</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.securities')}</span>
              <span>/</span>
              <span className="text-gray-700 font-medium">{t('securitiesPage.tabs.bonds')}</span>
            </div>

            <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-8 md:mb-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight">
                  {t('securitiesPage.bonds.title')}
                </h1>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  {t('securitiesPage.bonds.bannerDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16783548543339/780x585.jpg"
                  alt={t('securitiesPage.bonds.title')}
                  className="rounded-2xl max-h-60 sm:max-h-80 object-cover shadow-md w-full md:w-auto"
                />
              </div>
            </div>

            <div className="space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed mb-12">
              <p>{t('securitiesPage.bonds.p1')}</p>
              <p>{t('securitiesPage.bonds.p2')}</p>
              <ul className="space-y-2 pl-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#6400dc] font-bold">•</span>
                  <span>{t('securitiesPage.bonds.b1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6400dc] font-bold">•</span>
                  <span>{t('securitiesPage.bonds.b2')}</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6 mb-16">
              <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                {t('securitiesPage.necessaryInfo')}
              </h2>

              <div className="space-y-4">
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleBondsAccordion(0)}
                    className="w-full flex justify-between items-center p-4 text-left font-bold text-neutral-800 hover:bg-purple-50 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#6400dc]">⌄</span> {t('securitiesPage.bonds.acc1Title')}
                    </span>
                    <span className="text-xs text-gray-400 font-normal">
                      {openBondsAccordions[0] ? t('securitiesPage.close') : t('securitiesPage.open')}
                    </span>
                  </button>
                  {openBondsAccordions[0] && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-4 text-xs md:text-sm text-gray-700">
                      <p className="font-bold text-[#6400dc]">{t('securitiesPage.bonds.tableTitle')}</p>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[450px]">
                          <thead>
                            <tr className="border-b border-gray-200 text-gray-500">
                              <th className="py-2">{t('securitiesPage.bonds.colIndicator')}</th>
                              <th className="py-2">{t('securitiesPage.bonds.colAmd')}</th>
                              <th className="py-2">{t('securitiesPage.bonds.colUsd')}</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-gray-100">
                              <td className="py-2 font-semibold">{t('securitiesPage.bonds.r1Label')}</td>
                              <td>{t('securitiesPage.bonds.r1Amd')}</td>
                              <td>{t('securitiesPage.bonds.r1Usd')}</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                              <td className="py-2 font-semibold">{t('securitiesPage.bonds.r2Label')}</td>
                              <td>{t('securitiesPage.bonds.r2Amd')}</td>
                              <td>{t('securitiesPage.bonds.r2Usd')}</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                              <td className="py-2 font-semibold">{t('securitiesPage.bonds.r3Label')}</td>
                              <td>{t('securitiesPage.bonds.r3Val')}</td>
                              <td>{t('securitiesPage.bonds.r3Val')}</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                              <td className="py-2 font-semibold">{t('securitiesPage.bonds.r4Label')}</td>
                              <td>{t('securitiesPage.bonds.r4Amd')}</td>
                              <td>{t('securitiesPage.bonds.r4Usd')}</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                              <td className="py-2 font-semibold">{t('securitiesPage.bonds.r5Label')}</td>
                              <td>{t('securitiesPage.bonds.r5Val')}</td>
                              <td>{t('securitiesPage.bonds.r5Val')}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="text-gray-500 italic pt-2">{t('securitiesPage.bonds.prospectusNote')}</p>
                    </div>
                  )}
                </div>

                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleBondsAccordion(1)}
                    className="w-full flex justify-between items-center p-4 text-left font-bold text-neutral-800 hover:bg-purple-50 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#6400dc]">⌄</span> {t('securitiesPage.bonds.acc2Title')}
                    </span>
                    <span className="text-xs text-gray-400 font-normal">
                      {openBondsAccordions[1] ? t('securitiesPage.close') : t('securitiesPage.open')}
                    </span>
                  </button>
                  {openBondsAccordions[1] && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed">
                      <div>
                        <strong className="text-[#6400dc]">{t('securitiesPage.bonds.q1')}</strong>
                        <p className="pt-1">{t('securitiesPage.bonds.a1')}</p>
                      </div>
                      <div>
                        <strong className="text-[#6400dc]">{t('securitiesPage.bonds.q2')}</strong>
                        <p className="pt-1">{t('securitiesPage.bonds.a2')}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        ) : activeTab === 'hpd' ? (
          /* ================= ՀՊԴ ԾԱՌԱՅՈՒԹՅՈՒՆՆԵՐ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
              <span>🏠</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.individual')}</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.securities')}</span>
              <span>/</span>
              <span className="text-gray-700 font-medium">{t('securitiesPage.hpd.crumbLabel')}</span>
            </div>

            <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-8 md:mb-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight">
                  {t('securitiesPage.hpd.title')}
                </h1>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  {t('securitiesPage.hpd.bannerDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16783474498811/780x585.jpg"
                  alt={t('securitiesPage.hpd.title')}
                  className="rounded-2xl max-h-60 sm:max-h-80 object-cover shadow-md w-full md:w-auto"
                />
              </div>
            </div>

            <div className="space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed mb-12">
              <p>{t('securitiesPage.hpd.p1')}</p>
              <p>{t('securitiesPage.hpd.p2')}</p>
              <p>{t('securitiesPage.hpd.p3')}</p>
            </div>

            <div className="space-y-6 mb-16">
              <h2 className="text-xl md:text-2xl font-black text-neutral-900">
                {t('securitiesPage.necessaryInfo')}
              </h2>

              <div className="space-y-4">
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleHpdAccordion(0)}
                    className="w-full flex justify-between items-center p-4 text-left font-bold text-neutral-800 hover:bg-purple-50 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#6400dc]">⌄</span> {t('securitiesPage.hpd.accTitle')}
                    </span>
                    <span className="text-xs text-gray-400 font-normal">
                      {openHpdAccordions[0] ? t('securitiesPage.close') : t('securitiesPage.open')}
                    </span>
                  </button>
                  {openHpdAccordions[0] && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-2 text-xs md:text-sm text-gray-700">
                      <p>
                        <a href="#" className="text-[#6400dc] underline font-medium">
                          {t('securitiesPage.hpd.tariffsLink')}
                        </a>
                      </p>
                      <p>
                        <a href="#" className="text-[#6400dc] underline font-medium">
                          {t('securitiesPage.hpd.rulesLink')}
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        ) : activeTab === 'repo' ? (
          /* ================= ՌԵՊՈ/ՀԱԿԱԴԱՐՁ ՌԵՊՈ ԳՈՐԾԱՐՔՆԵՐ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
              <span>🏠</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.individual')}</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.securities')}</span>
              <span>/</span>
              <span className="text-gray-700 font-medium">{t('securitiesPage.tabs.repo')}</span>
            </div>

            <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-8 md:mb-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight">
                  {t('securitiesPage.tabs.repo')}
                </h1>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  {t('securitiesPage.repo.bannerDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16783548886405/780x585.jpg"
                  alt={t('securitiesPage.tabs.repo')}
                  className="rounded-2xl max-h-60 sm:max-h-80 object-cover shadow-md w-full md:w-auto"
                />
              </div>
            </div>

            <div className="space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed mb-16">
              <p>{t('securitiesPage.repo.p1')}</p>
              <p>{t('securitiesPage.repo.p2')}</p>
              <p>{t('securitiesPage.repo.p3')}</p>
            </div>

            <EvocaOnlineMobile />
          </main>
        ) : (
          /* ================= EVOCAINVEST ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
              <span>🏠</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.individual')}</span>
              <span>/</span>
              <span>{t('securitiesPage.breadcrumb.securities')}</span>
              <span>/</span>
              <span className="text-gray-700 font-medium">{t('securitiesPage.tabs.invest')}</span>
            </div>

            <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-8 md:mb-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight">
                  {t('securitiesPage.tabs.invest')}
                </h1>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  {t('securitiesPage.invest.bannerDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16781890566687/780x585.jpg"
                  alt={t('securitiesPage.tabs.invest')}
                  className="rounded-2xl max-h-60 sm:max-h-80 object-cover shadow-md w-full md:w-auto"
                />
              </div>
            </div>

            {/* EvocaInvest Bottom Section */}
            <div className="py-5">
              <h2 className="text-xl md:text-2xl font-black text-[#6400dc] border-b-2 border-[#6400dc] pb-2 mb-6">
                {t('securitiesPage.necessaryInfo')}
              </h2>

              {/* EvocaINVEST օգտակար նյութեր (Dropdown) */}
              <div className="mb-5 border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                <div
                  onClick={() => setOpenUseful(!openUseful)}
                  className="bg-gray-50 p-4 sm:p-5 cursor-pointer flex justify-between items-center text-[#6400dc] font-bold text-base sm:text-lg"
                >
                  <span>{t('securitiesPage.invest.usefulTitle')}</span>
                  <span>{openUseful ? '▲' : '▼'}</span>
                </div>

                {openUseful && (
                  <div className="p-5 flex flex-col gap-3 bg-white text-xs md:text-sm">
                    <a
                      href="https://www.youtube.com/watch?v=5kUF-3KueZ8&t=2s"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      ▶ {t('securitiesPage.invest.v1')}
                    </a>
                    <a
                      href="https://www.youtube.com/watch?v=wax5BjEOAGQ&t=32s"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      ▶ {t('securitiesPage.invest.v2')}
                    </a>
                    <a
                      href="https://www.youtube.com/watch?v=oxxOZXf2kPA&t=12s"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      ▶ {t('securitiesPage.invest.v3')}
                    </a>
                    <a
                      href="https://www.youtube.com/watch?v=XCz2N5eicHs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      ▶ {t('securitiesPage.invest.v4')}
                    </a>
                  </div>
                )}
              </div>

              {/* Հաճախ տրվող հարցեր */}
              <div className="mb-10 border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                <div
                  onClick={() => setOpenFaq(!openFaq)}
                  className="bg-gray-50 p-4 sm:p-5 cursor-pointer flex justify-between items-center text-[#6400dc] font-bold text-base sm:text-lg"
                >
                  <span>{t('securitiesPage.invest.faqTitle')}</span>
                  <span>{openFaq ? '▲' : '▼'}</span>
                </div>

                {openFaq && (
                  <div className="bg-white">
                    {faqList.map((item, index) => (
                      <div key={index} className={index !== faqList.length - 1 ? 'border-b border-gray-200' : ''}>
                        <div
                          onClick={() => setActiveFaqIndex(activeFaqIndex === index ? null : index)}
                          className="p-4 sm:p-5 cursor-pointer flex justify-between items-center text-gray-700 font-semibold text-xs md:text-sm"
                        >
                          <span className="text-[#6400dc] font-bold">{item.question}</span>
                          <span>{activeFaqIndex === index ? '−' : '+'}</span>
                        </div>
                        {activeFaqIndex === index && (
                          <div className="px-4 sm:px-5 pb-5 text-gray-600 text-xs md:text-sm leading-relaxed whitespace-pre-line">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        )}
      </div>

      <Footer />
    </div>
  );
}