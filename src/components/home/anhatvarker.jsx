import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from "./footer";

export default function AnhatVarker() {
  const { t } = useTranslation();
  const [selectedFilter, setSelectedFilter] = useState('All');

  const loansData = [
    {
      id: 1,
      category: 'Angrav',
      title: t('loansPage.l1Title'),
      description: t('loansPage.l1Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142452390605/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 10 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 60 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 19%-ից' }
      ]
    },
    {
      id: 2,
      category: 'Auto',
      title: t('loansPage.l2Title'),
      description: t('loansPage.l2Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142451996694/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 50 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 84 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 13%-ից' },
        { label: t('loansPage.downPayment'), value: 'սկսած 10%-ից' }
      ]
    },
    {
      id: 3,
      category: 'Gravov',
      title: t('loansPage.l3Title'),
      description: t('loansPage.l3Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142566831396/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 150 մլն. ֏' },
        { label: t('loansPage.term'), value: '24-180 ամիս' },
        { label: t('loansPage.rate'), value: 'Սկսած 14%-ից' }
      ]
    },
    {
      id: 4,
      category: 'Angrav',
      title: t('loansPage.l4Title'),
      description: t('loansPage.l4Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17552479364123/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'Մինչև 5 մլն. ֏' },
        { label: t('loansPage.term'), value: 'Մինչև 60 ամիս' },
        { label: t('loansPage.rate'), value: 'Սկսած 0%-ից' }
      ]
    },
    {
      id: 5,
      category: 'Gravov',
      title: t('loansPage.l5Title'),
      description: t('loansPage.l5Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142452902587/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 50 մլն. ֏' },
        { label: t('loansPage.term'), value: '3-60 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 15.5%-ից' },
        { label: t('loansPage.loanToValue'), value: 'մինչև 150%' }
      ]
    },
    {
      id: 6,
      category: 'Aparanik',
      title: t('loansPage.l6Title'),
      description: t('loansPage.l6Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16131174467985/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 5 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 60 ամիս' },
        { label: t('loansPage.rate'), value: 'Սկսած 0%-ից' }
      ]
    },
    {
      id: 7,
      category: 'Angrav',
      title: t('loansPage.l7Title'),
      description: t('loansPage.l7Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142653302177/415x261.jpg',
      stats: []
    },
    {
      id: 8,
      category: 'Mortgage',
      title: t('loansPage.l8Title'),
      description: t('loansPage.l8Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/1614244906092/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 80 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 240 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 13.2%' }
      ]
    },
    {
      id: 9,
      category: 'Online',
      title: t('loansPage.l9Title'),
      description: t('loansPage.l9Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16994456305602/415x261.png',
      stats: [
        { label: t('loansPage.limit'), value: 'մինչև 10 մլն ֏' },
        { label: t('loansPage.term'), value: 'մինչև 60 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 18%-ից' }
      ]
    },
    {
      id: 10,
      category: 'Mortgage',
      title: t('loansPage.l10Title'),
      description: t('loansPage.l10Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17364209867562/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 55 մլն ֏' },
        { label: t('loansPage.term'), value: 'մինչև 120 ամիս' },
        { label: t('loansPage.rate'), value: '13%' }
      ]
    },
    {
      id: 11,
      category: 'Mortgage',
      title: t('loansPage.l11Title'),
      description: t('loansPage.l11Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17421922764367/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 80 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 240 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 14%-ից' }
      ]
    },
    {
      id: 12,
      category: 'Mortgage',
      title: t('loansPage.l12Title'),
      description: t('loansPage.l12Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17461652642369/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 5 մլն. ֏' },
        { label: t('loansPage.term'), value: '60 ամիս' },
        { label: t('loansPage.rate'), value: '17%' }
      ]
    },
    {
      id: 13,
      category: 'Auto',
      title: t('loansPage.l13Title'),
      description: t('loansPage.l13Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17764888992084/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'Մինչև 50 մլն ֏' },
        { label: t('loansPage.term'), value: 'Մինչև 60 ամիս' },
        { label: t('loansPage.rate'), value: 'Սկսած 14%-ից' }
      ]
    },
    {
      id: 14,
      category: 'Online',
      title: t('loansPage.l14Title'),
      description: t('loansPage.l14Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16947885698869/415x261.png',
      stats: [
        { label: t('loansPage.limit'), value: 'մինչև 10 մլն ֏' },
        { label: t('loansPage.term'), value: '36 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 16%-ից' }
      ]
    },
    {
      id: 15,
      category: 'Gravov',
      title: t('loansPage.l15Title'),
      description: t('loansPage.l15Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17364087555297/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 350 մլն ֏' },
        { label: t('loansPage.term'), value: 'մինչև 240 ամիս' },
        { label: t('loansPage.rate'), value: '15%' }
      ]
    },
    {
      id: 16,
      category: 'Auto',
      title: t('loansPage.l16Title'),
      description: t('loansPage.l16Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17419413852954/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 8 մլն ֏' },
        { label: t('loansPage.term'), value: 'մինչև 60 ամիս' },
        { label: t('loansPage.rate'), value: '16%' }
      ]
    },
    {
      id: 17,
      category: 'Angrav',
      title: t('loansPage.l17Title'),
      description: t('loansPage.l17Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17701927362001/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'Մինչև 300,000 ֏' },
        { label: t('loansPage.term'), value: 'Մինչև 36 ամիս' },
        { label: t('loansPage.rate'), value: 'Սկսած 16%-ից' },
        { label: t('loansPage.subsidizedRate'), value: '16%' }
      ]
    },
    {
      id: 18,
      category: 'Mortgage',
      title: t('loansPage.l18Title'),
      description: t('loansPage.l18Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17262174043684/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 80 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 180 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 8.2%-ից' }
      ]
    },
    {
      id: 19,
      category: 'Angrav',
      title: t('loansPage.l19Title'),
      description: t('loansPage.l19Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17198124761415/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 10 մլն ֏' },
        { label: t('loansPage.term'), value: 'մինչև 60 ամիս' },
        { label: t('loansPage.rate'), value: '16%' }
      ]
    },
    {
      id: 20,
      category: 'Gravov',
      title: t('loansPage.l20Title'),
      description: t('loansPage.l20Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/1782886301331/415x261.jpg',
      stats: [
        { label: 'Սահմանաչափ (Ավանդի)', value: 'մինչև 95%' },
        { label: 'Սահմանաչափ (Պարտատոմսի)', value: 'մինչև 80%' }
      ]
    },
    {
      id: 21,
      category: 'Mortgage',
      title: t('loansPage.l21Title'),
      description: t('loansPage.l21Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142450609707/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 120 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 240 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 7.2%-ից' }
      ]
    },
    {
      id: 22,
      category: 'Mortgage',
      title: t('loansPage.l22Title'),
      description: t('loansPage.l22Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142450957048/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 45 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 240 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 12%-ից' }
      ]
    },
    {
      id: 23,
      category: 'Mortgage',
      title: t('loansPage.l23Title'),
      description: t('loansPage.l23Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17265524369781/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 45 մլն. ֏' },
        { label: t('loansPage.term'), value: 'առավելագույնը 240 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 12.5%' }
      ]
    },
    {
      id: 24,
      category: 'Mortgage',
      title: t('loansPage.l24Title'),
      description: t('loansPage.l24Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142533830767/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 15 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 84 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 12.5%-ից' }
      ]
    },
    {
      id: 25,
      category: 'Mortgage',
      title: t('loansPage.l25Title'),
      description: t('loansPage.l25Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142451699164/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 27 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 180 ամիս' },
        { label: t('loansPage.rate'), value: '6.9-ից - 7.9%' }
      ]
    },
    {
      id: 26,
      category: 'Online',
      title: t('loansPage.l26Title'),
      description: t('loansPage.l26Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142652333164/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 10 մլն. ֏' },
        { label: t('loansPage.term'), value: '12-36 ամիս' },
        { label: t('loansPage.rate'), value: '15%' },
        { label: t('loansPage.gracePeriod'), value: 'Մինչև 45 օր' }
      ]
    },
    {
      id: 27,
      category: 'Mortgage',
      title: t('loansPage.l27Title'),
      description: t('loansPage.l27Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16690386016508/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 45 մլն ֏' },
        { label: t('loansPage.term'), value: 'մինչև 120 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 10%-ից' }
      ]
    },
    {
      id: 28,
      category: 'Mortgage',
      title: t('loansPage.l28Title'),
      description: t('loansPage.l28Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17133596531389/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 10 մլն ֏' },
        { label: t('loansPage.term'), value: 'մինչև 60 ամիս' },
        { label: t('loansPage.rate'), value: '13%' }
      ]
    },
    {
      id: 29,
      category: 'Angrav',
      title: t('loansPage.l29Title'),
      description: t('loansPage.l29Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16142452651138/415x261.jpg',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 4 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 120 ամիս' },
        { label: t('loansPage.rate'), value: '9%' }
      ]
    },
    {
      id: 30,
      category: 'Mortgage',
      title: t('loansPage.l30Title'),
      description: t('loansPage.l30Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16696265771993/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 21 մլն ֏' },
        { label: t('loansPage.term'), value: 'մինչև 120 ամիս' },
        { label: t('loansPage.rate'), value: '13%' }
      ]
    },
    {
      id: 31,
      category: 'Angrav',
      title: t('loansPage.l31Title'),
      description: t('loansPage.l31Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/16644424027338/415x261.png',
      stats: [
        { label: t('loansPage.amount'), value: 'մինչև 1 մլն. ֏' },
        { label: t('loansPage.term'), value: 'մինչև 18 ամիս' },
        { label: t('loansPage.rate'), value: 'սկսած 18%-ից' }
      ]
    },
    {
      id: 32,
      category: 'Mortgage',
      title: t('loansPage.l32Title'),
      description: t('loansPage.l32Desc'),
      image: 'https://www.evoca.am/images-cache/loans/1/17129179540435/415x261.png',
      stats: [
        { label: t('loansPage.limit'), value: 'մինչև 25,65 մլն ֏' },
        { label: t('loansPage.term'), value: '120-240 ամիս' },
        { label: t('loansPage.rate'), value: '11-ից - 12.75%' }
      ]
    }
  ];

  const filteredLoans = selectedFilter === 'All' 
    ? loansData 
    : loansData.filter(loan => loan.category === selectedFilter);

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />
        
        {/* Sub-header Purple Bar (#6400dc) */}
        <div className="bg-[#6400dc] text-white py-3 px-4 shadow-inner">
          <div className="max-w-7xl mx-auto flex items-center space-x-6 md:space-x-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap scrollbar-none">
            <Link to="/loans" className="text-white border-b-2 border-white pb-1 cursor-pointer">
              {t('loansPage.tabLoans')}
            </Link>
            <Link to="/credit-history-and-score" className="text-white opacity-80 hover:opacity-100 cursor-pointer">
              {t('loansPage.tabCreditHistory')}
            </Link>
            <Link to="/important-information" className="text-white opacity-80 hover:opacity-100 cursor-pointer">
              {t('loansPage.tabImportant')}
            </Link>
          </div>
        </div>

        {/* Breadcrumb & Main Title */}
        <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
          <div className="text-xs text-gray-400 mb-4 flex items-center gap-2 text-left flex-wrap">
            <span>🏠</span> &gt; <span>{t('loansPage.breadcrumbIndividual')}</span> &gt; <span>{t('loansPage.tabLoans')}</span> &gt; <span className="text-gray-700 font-medium">{t('loansPage.tabLoans')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-6 md:mb-8 text-left">{t('loansPage.mainTitle')}</h1>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 md:mb-12">
            {[
              { label: t('loansPage.filterAll'), key: 'All' },
              { label: t('loansPage.filterGravov'), key: 'Gravov' },
              { label: t('loansPage.filterAngrav'), key: 'Angrav' },
              { label: t('loansPage.filterMortgage'), key: 'Mortgage' },
              { label: t('loansPage.filterAuto'), key: 'Auto' },
              { label: t('loansPage.filterAparanik'), key: 'Aparanik' },
              { label: t('loansPage.filterOnline'), key: 'Online' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setSelectedFilter(tab.key)}
                className={`px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedFilter === tab.key 
                    ? 'bg-[#6400dc] text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Loans Cards List */}
          <div className="space-y-6 md:space-y-10 mb-16">
            {filteredLoans.map((loan) => (
              <div 
                key={loan.id}
                className="bg-white border border-gray-100 rounded-2xl sm:rounded-[32px] p-5 sm:p-6 md:p-8 shadow-sm hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center"
              >
                {/* Left Image Box */}
                <div className="lg:col-span-4 rounded-2xl sm:rounded-3xl overflow-hidden bg-[#6400dc] flex items-center justify-center aspect-[16/10] shadow-sm">
                  <img 
                    src={loan.image} 
                    alt={loan.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Right Details */}
                <div className="lg:col-span-8 space-y-4 md:space-y-5 text-left">
                  <h3 className="text-xl sm:text-2xl font-black text-neutral-900 tracking-tight">
                    {loan.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    {loan.description}
                  </p>

                  {/* Stats Grid */}
                  {loan.stats.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 pt-2 border-t border-gray-100">
                      {loan.stats.map((stat, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="text-base sm:text-lg md:text-xl font-black text-[#6400dc]">
                            {stat.value}
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-gray-400 font-medium">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-2">
                    {loan.id === 1 ? (
                      <Link 
                        to="/loans/unsecured-consumer-loan" 
                        className="w-full sm:w-auto bg-purple-50 hover:bg-purple-100 text-[#6400dc] font-bold text-xs px-6 py-3 rounded-full transition-all cursor-pointer inline-flex justify-center items-center"
                      >
                        {t('loansPage.detailsBtn')}
                      </Link>
                    ) : loan.id === 6 ? (
                      <Link 
                        to="/loans/8" 
                        className="w-full sm:w-auto bg-purple-50 hover:bg-purple-100 text-[#6400dc] font-bold text-xs px-6 py-3 rounded-full transition-all cursor-pointer inline-flex justify-center items-center"
                      >
                        {t('loansPage.detailsBtn')}
                      </Link>
                    ) : (
                      <Link 
                        to={`/loans/${loan.id}`} 
                        className="w-full sm:w-auto bg-purple-50 hover:bg-purple-100 text-[#6400dc] font-bold text-xs px-6 py-3 rounded-full transition-all cursor-pointer inline-flex justify-center items-center"
                      >
                        {t('loansPage.detailsBtn')}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}