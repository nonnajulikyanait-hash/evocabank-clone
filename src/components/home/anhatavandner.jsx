import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function AnhatAvandner() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('deposits'); // 'deposits' կամ 'important'
  const [selectedDeposit, setSelectedDeposit] = useState(null);

  const depositsList = [
    {
      id: 1,
      title: t('depositsPage.d1Title'),
      image: 'https://www.evoca.am/images-cache/deposits/1/1613390220029/415x261.jpg',
      desc: t('depositsPage.d1Desc'),
      features: [
        { label: t('depositsPage.money'), value: '100,000 ֏', prefix: t('depositsPage.startFrom') },
        { label: t('depositsPage.term'), value: t('depositsPage.d1TermVal') },
        { label: t('depositsPage.rate'), value: '10.5% ֏', prefix: t('depositsPage.upTo') },
        { label: t('depositsPage.replenishment'), value: '100,000 ֏', prefix: t('depositsPage.startFrom') },
      ],
      detailsInfo: {
        about: t('depositsPage.d1About'),
        conditions: [
          t('depositsPage.d1Cond1'),
          t('depositsPage.d1Cond2'),
          t('depositsPage.d1Cond3'),
          t('depositsPage.d1Cond4'),
        ],
      },
    },
    {
      id: 2,
      title: t('depositsPage.d2Title'),
      image: 'https://www.evoca.am/images-cache/deposits/1/16133900414285/415x261.jpg',
      desc: t('depositsPage.d2Desc'),
      features: [
        { label: t('depositsPage.money'), value: '100,000 ֏', prefix: t('depositsPage.startFrom') },
        { label: t('depositsPage.term'), value: t('depositsPage.d2TermVal'), prefix: t('depositsPage.upTo') },
        { label: t('depositsPage.rate'), value: '9.5% ֏' },
        { label: t('depositsPage.replenishment'), value: '40,000 ֏', prefix: t('depositsPage.startFrom') },
      ],
      detailsInfo: {
        about: t('depositsPage.d2About'),
        conditions: [
          t('depositsPage.d2Cond1'),
          t('depositsPage.d2Cond2'),
          t('depositsPage.d2Cond3'),
          t('depositsPage.d2Cond4'),
        ],
      },
    },
    {
      id: 3,
      title: t('depositsPage.d3Title'),
      image: 'https://www.evoca.am/images-cache/deposits/1/16133900122121/415x261.jpg',
      desc: t('depositsPage.d3Desc'),
      features: [
        { label: t('depositsPage.money'), value: '100,000 ֏', prefix: t('depositsPage.startFrom') },
        { label: t('depositsPage.term'), value: t('depositsPage.d3TermVal') },
        { label: t('depositsPage.rate'), value: '10.75% ֏', prefix: t('depositsPage.upTo') },
      ],
      detailsInfo: {
        about: t('depositsPage.d3About'),
        conditions: [
          t('depositsPage.d3Cond1'),
          t('depositsPage.d3Cond2'),
          t('depositsPage.d3Cond3'),
          t('depositsPage.d3Cond4'),
        ],
      },
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Sub-navbar #6400dc */}
        <div className="bg-[#6400dc] text-white py-3 px-4 shadow-inner">
          <div className="max-w-7xl mx-auto flex items-center space-x-6 md:space-x-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap scrollbar-none">
            <span
              onClick={() => {
                setSelectedDeposit(null);
                setActiveTab('deposits');
              }}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'deposits' && !selectedDeposit
                  ? 'border-b-2 border-white text-white'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('depositsPage.tabDeposits')}
            </span>
            <span
              onClick={() => {
                setSelectedDeposit(null);
                setActiveTab('important');
              }}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'important' && !selectedDeposit
                  ? 'border-b-2 border-white text-white'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('depositsPage.tabImportant')}
            </span>
          </div>
        </div>

        {selectedDeposit ? (
          /* ================= 1. ԱՎԱՆԴԻ ՄԱՆՐԱՄԱՍՆ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            {/* Breadcrumbs */}
            <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-6 md:mb-8 text-xs">
              <button
                onClick={() => setSelectedDeposit(null)}
                className="font-bold text-gray-500 hover:text-[#6400dc] flex items-center gap-1 cursor-pointer"
              >
                {t('depositsPage.back')}
              </button>
              <div className="text-gray-400 flex items-center gap-2 flex-wrap">
                <span>🏠</span> {'>'} <span>{t('depositsPage.breadcrumbIndividual')}</span> {'>'}
                <span onClick={() => setSelectedDeposit(null)} className="cursor-pointer hover:text-[#6400dc]">
                  {t('depositsPage.tabDeposits')}
                </span>{' '}
                {'>'} <span className="text-gray-700 font-medium">{selectedDeposit.title}</span>
              </div>
            </div>

            {/* Top Banner */}
            <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] p-6 sm:p-8 md:p-12 mb-8 md:mb-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center shadow-sm">
              <div className="md:col-span-7 space-y-4">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 tracking-tight">
                  {selectedDeposit.title}
                </h1>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  {selectedDeposit.desc}
                </p>
                <button className="w-full sm:w-auto bg-[#6400dc] hover:bg-opacity-90 text-white font-bold text-xs px-8 py-3.5 rounded-full transition shadow-md cursor-pointer mt-4">
                  {t('depositsPage.depositButton')}
                </button>
              </div>
              <div className="md:col-span-5 flex justify-center">
                <img
                  src={selectedDeposit.image}
                  alt={selectedDeposit.title}
                  className="max-h-48 sm:max-h-64 object-contain rounded-2xl hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
              <div className="lg:col-span-8 space-y-8">
                <div>
                  <h3 className="text-lg md:text-xl font-extrabold text-neutral-900 mb-3">
                    {t('depositsPage.aboutDeposit')}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    {selectedDeposit.detailsInfo.about}
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <h3 className="text-lg md:text-xl font-extrabold text-neutral-900 mb-4">
                    {t('depositsPage.mainConditions')}
                  </h3>
                  <ul className="space-y-3">
                    {selectedDeposit.detailsInfo.conditions.map((cond, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-gray-700">
                        <span className="text-[#6400dc] font-bold text-base leading-none">•</span>
                        <span>{cond}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Box - Key Stats */}
              <div className="lg:col-span-4 bg-white border border-gray-100 rounded-2xl sm:rounded-3xl p-6 shadow-sm space-y-6 h-fit">
                <h4 className="font-bold text-neutral-900 border-b border-gray-100 pb-3">
                  {t('depositsPage.indicators')}
                </h4>
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-6">
                  {selectedDeposit.features.map((feat, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="text-[11px] text-gray-400 font-medium">{feat.label}</div>
                      <div className="text-base sm:text-lg font-black text-[#6400dc]">
                        {feat.prefix && <span className="text-xs font-normal text-gray-500 mr-1">{feat.prefix}</span>}
                        {feat.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        ) : activeTab === 'important' ? (
          /* ================= 2. ԿԱՐԵՎՈՐ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
            <div className="text-xs text-gray-400 mb-4 flex items-center gap-2 flex-wrap">
              <span>🏠</span> {'>'} <span>{t('depositsPage.breadcrumbIndividual')}</span> {'>'}{' '}
              <span className="cursor-pointer hover:text-[#6400dc]" onClick={() => setActiveTab('deposits')}>
                {t('depositsPage.tabDeposits')}
              </span>{' '}
              {'>'} <span className="text-gray-700 font-medium">{t('depositsPage.tabImportant')}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-6 md:mb-8">
              {t('depositsPage.importantTitle')}
            </h1>

            <div className="space-y-6 text-xs md:text-sm text-gray-700 leading-relaxed mb-16 bg-gray-50 p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-gray-100">
              <h3 className="font-extrabold text-neutral-900 text-sm md:text-base mb-4">
                {t('depositsPage.generalProvisions')}
              </h3>
              <ol className="space-y-3 list-decimal pl-4 sm:pl-5">
                <li>{t('depositsPage.important.p1')}</li>
                <li>{t('depositsPage.important.p2')}</li>
                <li>{t('depositsPage.important.p3')}</li>
                <li>{t('depositsPage.important.p4')}</li>
                <li>{t('depositsPage.important.p5')}</li>
                <li>{t('depositsPage.important.p6')}</li>
                <li>
                  {t('depositsPage.important.p7Intro')}
                  <ul className="list-disc pl-4 sm:pl-5 mt-1 space-y-1">
                    <li>{t('depositsPage.important.p7B1')}</li>
                    <li>{t('depositsPage.important.p7B2')}</li>
                  </ul>
                </li>
                <li>{t('depositsPage.important.p8')}</li>
                <li>{t('depositsPage.important.p9')}</li>
                <li>{t('depositsPage.important.p10')}</li>
                <li>{t('depositsPage.important.p11')}</li>
                <li>
                  {t('depositsPage.important.p12Intro')}
                  <ul className="list-disc pl-4 sm:pl-5 mt-1 space-y-1">
                    <li>{t('depositsPage.important.p12B1')}</li>
                    <li>{t('depositsPage.important.p12B2')}</li>
                    <li>{t('depositsPage.important.p12B3')}</li>
                  </ul>
                </li>
                <li>{t('depositsPage.important.p13')}</li>
              </ol>
            </div>
          </main>
        ) : (
          /* ================= 3. ԱՎԱՆԴՆԵՐԻ ՑԱՆԿԻ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
            <div className="text-xs text-gray-400 mb-4 flex items-center gap-2 text-left flex-wrap">
              <span>🏠</span> {'>'} <span>{t('depositsPage.breadcrumbIndividual')}</span> {'>'}{' '}
              <span className="text-gray-700 font-medium">{t('depositsPage.tabDeposits')}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-6 md:mb-8 text-left">
              {t('depositsPage.tabDeposits')}
            </h1>

            {/* Deposit Cards List */}
            <div className="space-y-6 md:space-y-12 mb-16">
              {depositsList.map((deposit) => (
                <div
                  key={deposit.id}
                  className="bg-white border border-gray-100 rounded-2xl sm:rounded-[32px] p-5 sm:p-6 md:p-8 shadow-sm hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center"
                >
                  {/* Left Image */}
                  <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl overflow-hidden flex items-center justify-center bg-gray-50 p-4 aspect-[16/10]">
                    <img
                      src={deposit.image}
                      alt={deposit.title}
                      className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Right Content */}
                  <div className="lg:col-span-7 space-y-4 md:space-y-5 text-left">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-neutral-900 tracking-tight">
                      {deposit.title}
                    </h2>
                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                      {deposit.desc}
                    </p>

                    {/* Features Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2 border-t border-gray-100">
                      {deposit.features.map((feat, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="text-[10px] sm:text-[11px] text-gray-400 font-medium h-4">
                            {feat.prefix && <span>{feat.prefix}</span>}
                          </div>
                          <div className="text-sm sm:text-base md:text-xl font-black text-[#6400dc]">
                            {feat.value}
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-gray-400 font-medium">
                            {feat.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Button */}
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setSelectedDeposit(deposit);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-auto bg-purple-50 hover:bg-purple-100 text-[#6400dc] font-bold text-xs px-6 py-3 rounded-full transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        {t('depositsPage.detailsBtn')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        )}
      </div>

      <Footer />
    </div>
  );
}