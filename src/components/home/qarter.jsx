import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function Qarter() {
  const { t } = useTranslation();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('cards'); // 'cards', 'provision', 'social'
  const [selectedCard, setSelectedCard] = useState(null);
  const [activeCardTab, setActiveCardTab] = useState('about');
  const [openAccordions, setOpenAccordions] = useState({});

  const toggleAccordion = (index) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const cardsList = [
    {
      id: 1,
      title: 'Evoca Travel Card',
      image: 'https://www.evoca.am/images-cache/cards/1/17479817930565/415x261.jpg',
      descKey: 'cardsPage.items.c1.desc',
      categories: ['Mastercard'],
      features: [
        { labelKey: 'cardsPage.items.c1.f1Label', valueKey: 'cardsPage.items.c1.f1Val' },
        { labelKey: 'cardsPage.items.c1.f2Label', valueKey: 'cardsPage.items.c1.f2Val' },
        { labelKey: 'cardsPage.items.c1.f3Label', valueKey: 'cardsPage.items.c1.f3Val' },
        { labelKey: 'cardsPage.items.c1.f4Label', valueKey: 'cardsPage.items.c1.f4Val' },
      ],
    },
    {
      id: 2,
      title: 'Evoca Visa Platinum',
      image: 'https://www.evoca.am/images-cache/cards/1/17798007931247/415x261.png',
      descKey: 'cardsPage.items.c2.desc',
      categories: ['Պրեմիում', 'VISA'],
      features: [
        { labelKey: 'cardsPage.items.c2.f1Label', valueKey: 'cardsPage.items.c2.f1Val' },
        { labelKey: 'cardsPage.items.c2.f2Label', valueKey: 'cardsPage.items.c2.f2Val' },
      ],
    },
    {
      id: 3,
      title: 'Wilco Visa Infinite',
      image: 'https://www.evoca.am/images-cache/cards/1/17815131185095/415x261.png',
      descKey: 'cardsPage.items.c3.desc',
      categories: ['Պրեմիում', 'VISA'],
      features: [],
    },
    {
      id: 4,
      title: 'Evoca Gift Card',
      image: 'https://www.evoca.am/images-cache/cards/1/17767720288483/415x261.png',
      descKey: 'cardsPage.items.c4.desc',
      categories: ['Նվեր քարտեր'],
      features: [],
    },
    {
      id: 5,
      title: 'Digital Gift Card',
      image: 'https://www.evoca.am/images-cache/cards/1/17282986912132/415x261.png',
      descKey: 'cardsPage.items.c5.desc',
      categories: ['Նվեր քարտեր', 'Թվային քարտեր', 'Mastercard'],
      features: [],
    },
    {
      id: 6,
      title: 'Visa Infinite',
      image: 'https://www.evoca.am/images-cache/cards/1/1772717001933/415x261.png',
      descKey: 'cardsPage.items.c6.desc',
      categories: ['Պրեմիում', 'VISA'],
      features: [
        { labelKey: 'cardsPage.items.c6.f1Label', valueKey: 'cardsPage.items.c6.f1Val' },
        { labelKey: 'cardsPage.items.c6.f2Label', valueKey: 'cardsPage.items.c6.f2Val' },
        { labelKey: 'cardsPage.items.c6.f3Label', valueKey: 'cardsPage.items.c6.f3Val' },
        { labelKey: 'cardsPage.items.c6.f4Label', valueKey: 'cardsPage.items.c6.f4Val' },
      ],
    },
    {
      id: 7,
      title: 'Visa Vision',
      image: 'https://www.evoca.am/images-cache/cards/1/1714986482757/415x261.png',
      descKey: 'cardsPage.items.c7.desc',
      categories: ['VISA'],
      features: [],
    },
    {
      id: 8,
      title: 'Mastercard World Digital',
      image: 'https://www.evoca.am/images-cache/cards/1/17639683196125/415x261.png',
      descKey: 'cardsPage.items.c8.desc',
      categories: ['Թվային քարտեր', 'Mastercard'],
      features: [
        { labelKey: 'cardsPage.items.c8.f1Label', valueKey: 'cardsPage.items.c8.f1Val' },
        { labelKey: 'cardsPage.items.c8.f2Label', valueKey: 'cardsPage.items.c8.f2Val' },
      ],
    },
    {
      id: 9,
      title: 'UnionPay Business Platinum',
      image: 'https://www.evoca.am/images-cache/cards/1/17249401821904/415x261.png',
      descKey: 'cardsPage.items.c9.desc',
      categories: ['Պրեմիում', 'UnionPay'],
      features: [
        { labelKey: 'cardsPage.items.c9.f1Label', valueKey: 'cardsPage.items.c9.f1Val' },
        { labelKey: 'cardsPage.items.c9.f2Label', valueKey: 'cardsPage.items.c9.f2Val' },
        { labelKey: 'cardsPage.items.c9.f3Label', valueKey: 'cardsPage.items.c9.f3Val' },
      ],
    },
    {
      id: 10,
      title: 'MyLer Gift Card',
      image: 'https://www.evoca.am/images-cache/cards/1/17655348192361/415x261.png',
      descKey: 'cardsPage.items.c10.desc',
      categories: ['Նվեր քարտեր', 'arca'],
      features: [],
    },
    {
      id: 11,
      title: 'UnionPay Gold',
      image: 'https://www.evoca.am/images-cache/cards/1/17262129422977/415x261.png',
      descKey: 'cardsPage.items.c11.desc',
      categories: ['UnionPay'],
      features: [
        { labelKey: 'cardsPage.items.c11.f1Label', valueKey: 'cardsPage.items.c11.f1Val' },
        { labelKey: 'cardsPage.items.c11.f2Label', valueKey: 'cardsPage.items.c11.f2Val' },
        { labelKey: 'cardsPage.items.c11.f3Label', valueKey: 'cardsPage.items.c11.f3Val' },
      ],
    },
    {
      id: 12,
      title: '4U.am Gift card',
      image: 'https://www.evoca.am/images-cache/cards/1/17485032554482/415x261.png',
      descKey: 'cardsPage.items.c12.desc',
      categories: ['Նվեր քարտեր', 'arca'],
      features: [],
    },
    {
      id: 13,
      title: 'Mastercard Gold',
      image: 'https://www.evoca.am/images-cache/cards/1/17149865321136/415x261.png',
      descKey: 'cardsPage.items.c13.desc',
      categories: ['Mastercard'],
      features: [
        { labelKey: 'cardsPage.items.c13.f1Label', valueKey: 'cardsPage.items.c13.f1Val' },
        { labelKey: 'cardsPage.items.c13.f2Label', valueKey: 'cardsPage.items.c13.f2Val' },
      ],
    },
    {
      id: 14,
      title: 'Mastercard Standard',
      image: 'https://www.evoca.am/images-cache/cards/1/17149866652788/415x261.png',
      descKey: 'cardsPage.items.c14.desc',
      categories: ['Mastercard'],
      features: [
        { labelKey: 'cardsPage.items.c14.f1Label', valueKey: 'cardsPage.items.c14.f1Val' },
      ],
    },
    {
      id: 15,
      title: 'Visa Digital',
      image: 'https://www.evoca.am/images-cache/cards/1/17485025148319/415x261.png',
      descKey: 'cardsPage.items.c15.desc',
      categories: ['Թվային քարտեր', 'VISA'],
      features: [
        { labelKey: 'cardsPage.items.c15.f1Label', valueKey: 'cardsPage.items.c15.f1Val' },
      ],
    },
    {
      id: 16,
      title: 'Visa Classic',
      image: 'https://www.evoca.am/images-cache/cards/1/1714986642953/415x261.png',
      descKey: 'cardsPage.items.c16.desc',
      categories: ['VISA'],
      features: [
        { labelKey: 'cardsPage.items.c16.f1Label', valueKey: 'cardsPage.items.c16.f1Val' },
      ],
    },
    {
      id: 17,
      title: 'Arca Classic',
      image: 'https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png',
      descKey: 'cardsPage.items.c17.desc',
      categories: ['arca'],
      features: [
        { labelKey: 'cardsPage.items.c17.f1Label', valueKey: 'cardsPage.items.c17.f1Val' },
      ],
    },
    {
      id: 18,
      title: 'Arca-UnionPay',
      image: 'https://www.evoca.am/images-cache/cards/1/17881574661708/415x261.png',
      descKey: 'cardsPage.items.c18.desc',
      categories: ['arca', 'UnionPay'],
      features: [
        { labelKey: 'cardsPage.items.c18.f1Label', valueKey: 'cardsPage.items.c18.f1Val' },
      ],
    },
    {
      id: 19,
      title: 'Visa Business',
      image: 'https://www.evoca.am/images-cache/cards/1/17149865475676/415x261.png',
      descKey: 'cardsPage.items.c19.desc',
      categories: ['VISA'],
      features: [],
    },
    {
      id: 20,
      title: 'Dalma Gift Card',
      image: 'https://www.evoca.am/images-cache/cards/1/17404717113297/415x261.png',
      descKey: 'cardsPage.items.c20.desc',
      categories: ['Նվեր քարտեր'],
      features: [],
    },
    {
      id: 21,
      title: 'Rio Gift Card',
      image: 'https://www.evoca.am/images-cache/cards/1/17404717289057/415x261.png',
      descKey: 'cardsPage.items.c21.desc',
      categories: ['Նվեր քարտեր'],
      features: [],
    },
    {
      id: 22,
      title: 'Visa Gold',
      image: 'https://www.evoca.am/images-cache/cards/1/17149865646885/415x261.png',
      descKey: 'cardsPage.items.c22.desc',
      categories: ['VISA'],
      features: [
        { labelKey: 'cardsPage.items.c22.f1Label', valueKey: 'cardsPage.items.c22.f1Val' },
      ],
    },
  ];

  useEffect(() => {
    if (location.state && location.state.cardTitle) {
      const foundCard = cardsList.find((c) => c.title === location.state.cardTitle);
      if (foundCard) {
        setSelectedCard(foundCard);
        setActiveTab('cards');
      }
    }
  }, [location.state]);

  const provisionSections = [
    {
      titleKey: 'cardsPage.provision.s1.title',
      itemsCount: 13,
      prefix: 'cardsPage.provision.s1.i',
    },
    {
      titleKey: 'cardsPage.provision.s2.title',
      itemsCount: 7,
      prefix: 'cardsPage.provision.s2.i',
    },
    {
      titleKey: 'cardsPage.provision.s3.title',
      itemsCount: 14,
      prefix: 'cardsPage.provision.s3.i',
    },
    {
      titleKey: 'cardsPage.provision.s4.title',
      itemsCount: 10,
      prefix: 'cardsPage.provision.s4.i',
    },
    {
      titleKey: 'cardsPage.provision.s5.title',
      itemsCount: 5,
      prefix: 'cardsPage.provision.s5.i',
    },
    {
      titleKey: 'cardsPage.provision.s6.title',
      itemsCount: 4,
      prefix: 'cardsPage.provision.s6.i',
    },
    {
      titleKey: 'cardsPage.provision.s7.title',
      itemsCount: 4,
      prefix: 'cardsPage.provision.s7.i',
    },
  ];

  const documentsList = [
    { titleKey: 'cardsPage.docs.d1', link: 'https://www.evoca.am/files/global_files/1/pention-cards.pdf' },
    { titleKey: 'cardsPage.docs.d2', link: 'https://www.evoca.am/files/global_files/1/evoca-gift-tariffs.pdf' },
    { titleKey: 'cardsPage.docs.d3', link: 'https://www.evoca.am/files/global_files/1/bank-account-08-06-26.pdf' },
    { titleKey: 'cardsPage.docs.d4', link: 'https://www.evoca.am/files/global_files/1/visa-digital-03-25.pdf' },
    { titleKey: 'cardsPage.docs.d5', link: 'https://www.evoca.am/files/global_files/1/digital-cards-terms-and-conditions.pdf' },
    { titleKey: 'cardsPage.docs.d6', link: 'https://www.evoca.am/files/global_files/1/visa-infinite-2026.pdf' },
    { titleKey: 'cardsPage.docs.d7', link: 'https://www.evoca.am/files/global_files/1/union-pay-17-03-26.pdf' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Purple Sub-bar #6400dc */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="max-w-7xl mx-auto flex items-center space-x-6 sm:space-x-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <span
              onClick={() => {
                setSelectedCard(null);
                setActiveTab('cards');
              }}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'cards' && !selectedCard
                  ? 'border-b-2 border-white text-white font-black'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('cardsPage.subNav.cards')}
            </span>
            <span
              onClick={() => {
                setSelectedCard(null);
                setActiveTab('provision');
              }}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'provision' && !selectedCard
                  ? 'border-b-2 border-white text-white font-black'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('cardsPage.subNav.provision')}
            </span>
            <span
              onClick={() => {
                setSelectedCard(null);
                setActiveTab('social');
              }}
              className={`cursor-pointer pb-1 transition ${
                activeTab === 'social' && !selectedCard
                  ? 'border-b-2 border-white text-white font-black'
                  : 'text-white opacity-80 hover:opacity-100'
              }`}
            >
              {t('cardsPage.subNav.social')}
            </span>
          </div>
        </div>

        {selectedCard ? (
          /* ================= ՔԱՐՏԻ ՄԱՆՐԱՄԱՍՆ ԷՋԸ ================= */
          <div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-left">
              <div className="flex items-center gap-4 mb-8 flex-wrap">
                <button
                  onClick={() => setSelectedCard(null)}
                  className="text-xs font-bold text-gray-500 hover:text-[#6400dc] flex items-center gap-1 cursor-pointer"
                >
                  ← {t('cardsPage.detail.back')}
                </button>
                <div className="text-xs text-gray-400 flex items-center gap-2 flex-wrap">
                  <span>🏠</span> {'>'} <span>{t('cardsPage.breadcrumb.individual')}</span> {'>'}
                  <span onClick={() => setSelectedCard(null)} className="cursor-pointer hover:text-[#6400dc]">
                    {t('cardsPage.breadcrumb.cards')}
                  </span>{' '}
                  {'>'} <span className="text-gray-700 font-medium">{selectedCard.title}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-8 space-y-6 text-left">
                  <div className="flex border-b border-gray-200 gap-6 sm:gap-8 text-xs sm:text-sm font-bold overflow-x-auto whitespace-nowrap">
                    <button
                      onClick={() => setActiveCardTab('about')}
                      className={`pb-3 cursor-pointer transition-all border-b-2 ${
                        activeCardTab === 'about'
                          ? 'border-[#6400dc] text-[#6400dc]'
                          : 'border-transparent text-gray-500 hover:text-neutral-800'
                      }`}
                    >
                      {t('cardsPage.detail.aboutTab')}
                    </button>
                    <button
                      onClick={() => setActiveCardTab('conditions')}
                      className={`pb-3 cursor-pointer transition-all border-b-2 ${
                        activeCardTab === 'conditions'
                          ? 'border-[#6400dc] text-[#6400dc]'
                          : 'border-transparent text-gray-500 hover:text-neutral-800'
                      }`}
                    >
                      {t('cardsPage.detail.conditionsTab')}
                    </button>
                    <button
                      onClick={() => setActiveCardTab('documents')}
                      className={`pb-3 cursor-pointer transition-all border-b-2 ${
                        activeCardTab === 'documents'
                          ? 'border-[#6400dc] text-[#6400dc]'
                          : 'border-transparent text-gray-500 hover:text-neutral-800'
                      }`}
                    >
                      {t('cardsPage.detail.docsTab')}
                    </button>
                  </div>

                  {activeCardTab === 'about' && (
                    <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                      <p>{t(selectedCard.descKey)}</p>
                    </div>
                  )}

                  {activeCardTab === 'conditions' && (
                    <div className="space-y-3 text-xs sm:text-sm text-gray-700">
                      <p className="font-semibold text-neutral-900">{t('cardsPage.detail.generalConditionsTitle')}</p>
                      <ul className="list-disc pl-5 space-y-1 text-gray-600">
                        <li>{t('cardsPage.detail.currencyCond')}</li>
                        <li>{t('cardsPage.detail.termCond')}</li>
                      </ul>
                    </div>
                  )}

                  {activeCardTab === 'documents' && (
                    <div className="space-y-3 text-xs sm:text-sm text-gray-700">
                      <ol className="list-decimal pl-5 space-y-1 text-gray-600">
                        <li>{t('cardsPage.detail.doc1')}</li>
                        <li>{t('cardsPage.detail.doc2')}</li>
                      </ol>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-4 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm sticky top-24 space-y-4">
                  <div className="flex justify-center">
                    <span className="w-10 h-10 rounded-full bg-[#6400dc] text-white flex items-center justify-center font-bold text-base">
                      💳
                    </span>
                  </div>
                  {selectedCard.features && selectedCard.features.length > 0 && (
                    <div className="space-y-3 border-t border-b border-gray-100 py-4 text-left text-xs">
                      {selectedCard.features.map((feat, idx) => (
                        <div key={idx} className="pt-1">
                          <div className="text-lg md:text-xl font-black text-[#6400dc]">{t(feat.valueKey)}</div>
                          <div className="text-[11px] text-gray-400 font-medium">{t(feat.labelKey)}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  <button className="w-full bg-[#6400dc] hover:bg-opacity-90 text-white font-bold text-xs py-3.5 rounded-full transition shadow-md cursor-pointer">
                    {t('cardsPage.detail.orderBtn')}
                  </button>
                </div>
              </div>
            </div>

            {/* Other cards */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-gray-100">
              <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mb-6 text-left">
                {t('cardsPage.detail.otherCards')}
              </h2>
              <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin snap-x">
                {cardsList
                  .filter((c) => c.id !== selectedCard.id)
                  .map((card) => (
                    <div
                      key={card.id}
                      onClick={() => {
                        setSelectedCard(card);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="min-w-[260px] max-w-[260px] bg-white border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition cursor-pointer snap-start flex-shrink-0 text-left flex flex-col justify-between"
                    >
                      <div className="h-40 flex items-center justify-center mb-4 bg-gray-50 rounded-2xl p-3">
                        <img src={card.image} alt={card.title} className="max-h-full max-w-full object-contain" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-extrabold text-neutral-900 text-sm line-clamp-1">{card.title}</h4>
                        <p className="text-xs text-gray-500 line-clamp-2">{t(card.descKey)}</p>
                        <span className="text-[#6400dc] font-bold text-xs inline-block pt-2">
                          {t('cardsPage.detailsBtn')} {'>'}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <EvocaOnlineMobile />
          </div>
        ) : activeTab === 'social' ? (
          /* ================= ՍՈՑԻԱԼԱԿԱՆ ԱՊԱՀՈՎՈՒԹՅԱՆ ՎՃԱՐԱՅԻՆ ՔԱՐՏԵՐ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-left">
            <div className="text-xs text-gray-400 mb-4 flex items-center gap-2 flex-wrap">
              <span>🏠</span> {'>'} <span>{t('cardsPage.breadcrumb.individual')}</span> {'>'}{' '}
              <span className="cursor-pointer hover:text-[#6400dc]" onClick={() => setActiveTab('cards')}>
                {t('cardsPage.breadcrumb.cards')}
              </span>{' '}
              {'>'} <span className="text-gray-700 font-medium">{t('cardsPage.social.title')}</span>
            </div>

            <div className="relative bg-[#f5efff] rounded-[28px] sm:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
              <div className="space-y-4 md:w-1/2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
                  {t('cardsPage.social.title')}
                </h1>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t('cardsPage.social.bannerDesc')}
                </p>
              </div>
              <div className="md:w-1/2 flex justify-center w-full">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/17218011250749/780x585.jpg"
                  alt={t('cardsPage.social.title')}
                  className="rounded-2xl max-h-80 w-full object-cover shadow-md"
                />
              </div>
            </div>

            <div className="space-y-8 text-xs sm:text-sm text-gray-700 leading-relaxed mb-16">
              <div className="space-y-4">
                <p>{t('cardsPage.social.p1')}</p>
                <p>{t('cardsPage.social.p2')}</p>
                <p>{t('cardsPage.social.p3')}</p>
                <p className="italic text-gray-500 bg-gray-50 p-4 rounded-xl border-l-2 border-[#6400dc]">
                  <strong>{t('cardsPage.social.noteLabel')}</strong> {t('cardsPage.social.noteText')}
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900">
                  {t('cardsPage.social.opsTitle')}
                </h2>
                <p className="font-bold text-[#6400dc]">{t('cardsPage.social.opsSubtitle')}</p>
                <ul className="space-y-2 pl-4">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <li key={n} className="flex items-start gap-2">
                      <span className="text-[#6400dc] font-bold">•</span>
                      <span>{t(`cardsPage.social.ops.o${n}`)}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-gray-600 bg-purple-50 p-3 rounded-lg">
                  <strong>{t('cardsPage.social.smsNoteLabel')}</strong> {t('cardsPage.social.smsNoteText')}
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900">
                  {t('cardsPage.social.usefulTitle')}
                </h2>
                <p className="font-bold text-[#6400dc]">{t('cardsPage.social.usefulSubtitle')}</p>
                <ul className="space-y-2 pl-4">
                  {[1, 2, 3, 4].map((n) => (
                    <li key={n} className="flex items-start gap-2">
                      <span className="text-[#6400dc] font-bold">•</span>
                      <span>{t(`cardsPage.social.useful.u${n}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-4">
                <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900">
                  {t('cardsPage.social.warnTitle')}
                </h2>
                <ul className="space-y-2 pl-4">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <li key={n} className="flex items-start gap-2">
                      <span className="text-[#6400dc] font-bold">•</span>
                      <span>{t(`cardsPage.social.warn.w${n}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        ) : activeTab === 'provision' ? (
          /* ================= ՔԱՐՏԵՐԻ ՏՐԱՄԱԴՐՈՒՄ ԵՎ ՍՊԱՍԱՐԿՈՒՄ ԷՋ ================= */
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-left">
            <div className="text-xs text-gray-400 mb-4 flex items-center gap-2 flex-wrap">
              <span>🏠</span> {'>'} <span>{t('cardsPage.breadcrumb.individual')}</span> {'>'}{' '}
              <span className="cursor-pointer hover:text-[#6400dc]" onClick={() => setActiveTab('cards')}>
                {t('cardsPage.breadcrumb.cards')}
              </span>{' '}
              {'>'} <span className="text-gray-700 font-medium">{t('cardsPage.subNav.provision')}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-8">
              {t('cardsPage.subNav.provision')}
            </h1>

            <div className="mb-10">
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 mb-6 text-left">
                {t('cardsPage.provision.necessaryInfo')}
              </h2>

              <div className="space-y-4">
                {provisionSections.map((sec, secIdx) => (
                  <div key={secIdx} className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                    <button
                      onClick={() => toggleAccordion(secIdx)}
                      className="w-full flex justify-between items-center p-4 text-left font-bold text-neutral-800 hover:bg-purple-50 transition cursor-pointer text-xs sm:text-sm"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[#6400dc]">⌄</span> {t(sec.titleKey)}
                      </span>
                      <span className="text-xs text-gray-400 font-normal">
                        {openAccordions[secIdx] ? t('cardsPage.provision.close') : t('cardsPage.provision.open')}
                      </span>
                    </button>

                    {openAccordions[secIdx] && (
                      <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-3 text-xs sm:text-sm text-gray-700">
                        {Array.from({ length: sec.itemsCount }, (_, i) => i + 1).map((num) => (
                          <div key={num} className="flex items-start gap-3">
                            <span className="bg-[#6400dc] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                              {num}
                            </span>
                            <p className="leading-relaxed">{t(`${sec.prefix}${num}`)}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 mb-6 text-left">
                {t('cardsPage.docsTitle')}
              </h2>
              <div className="space-y-3">
                {documentsList.map((doc, docIdx) => (
                  <a
                    key={docIdx}
                    href={doc.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-2xl hover:bg-purple-50 hover:border-[#6400dc] transition group shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[#6400dc] font-bold text-lg">📄</span>
                      <span className="text-xs sm:text-sm font-medium text-neutral-800 group-hover:text-[#6400dc] transition">
                        {t(doc.titleKey)}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#6400dc] opacity-0 group-hover:opacity-100 transition shrink-0">
                      {t('cardsPage.download')} {'>'}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <EvocaOnlineMobile />
          </main>
        ) : (
          /* ================= ՔԱՐՏԵՐԻ ՑԱՆԿԻ ԷՋԸ ================= */
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div className="text-xs text-gray-400 mb-4 flex items-center gap-2 text-left flex-wrap">
              <span>🏠</span> {'>'} <span>{t('cardsPage.breadcrumb.individual')}</span> {'>'}{' '}
              <span className="text-gray-700 font-medium">{t('cardsPage.breadcrumb.cards')}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-8 text-left">
              {t('cardsPage.title')}
            </h1>

            <div className="space-y-10 mb-16">
              {cardsList.map((card) => (
                <div
                  key={card.id}
                  className="bg-white border border-gray-100 rounded-[28px] sm:rounded-[32px] p-6 md:p-8 shadow-sm hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-4 rounded-3xl overflow-hidden flex items-center justify-center aspect-[16/10] bg-gray-50 p-4">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="lg:col-span-8 space-y-5 text-left">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900 tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t(card.descKey)}</p>

                    {card.features && card.features.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2 border-t border-gray-100">
                        {card.features.map((feat, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="text-sm sm:text-base md:text-xl font-black text-[#6400dc]">
                              {t(feat.valueKey)}
                            </div>
                            <div className="text-[11px] text-gray-400 font-medium">{t(feat.labelKey)}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setSelectedCard(card);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="bg-purple-50 hover:bg-purple-100 text-[#6400dc] font-bold text-xs px-6 py-3 rounded-full transition-all cursor-pointer"
                      >
                        {t('cardsPage.detailsBtn')} {'>'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <EvocaOnlineMobile />
          </main>
        )}
      </div>

      <Footer />
    </div>
  );
}