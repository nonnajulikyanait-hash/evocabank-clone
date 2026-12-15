import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const CATEGORY_KEYS = [
  { key: 'all', labelKey: 'allNewsPage.categories.all' },
  { key: 'Գլխավոր', labelKey: 'allNewsPage.categories.main' },
  { key: 'Բանկային', labelKey: 'allNewsPage.categories.banking' },
  { key: 'Հարցազրույցներ', labelKey: 'allNewsPage.categories.interviews' },
  { key: 'Պրոդուկտներ', labelKey: 'allNewsPage.categories.products' },
  { key: 'Նորարարություններ', labelKey: 'allNewsPage.categories.innovations' },
  { key: 'Կենսակերպ', labelKey: 'allNewsPage.categories.lifestyle' },
  { key: 'Մրցանակներ', labelKey: 'allNewsPage.categories.awards' },
  { key: 'CSR', labelKey: 'allNewsPage.categories.csr' },
  { key: 'Այլ', labelKey: 'allNewsPage.categories.other' },
];

const ALL_NEWS_META = [
  {
    id: 100,
    category: 'Բանկային',
    date: '2026',
    image: 'https://www.evoca.am/images-cache/news/1/17611221350351/780x585.jpg',
  },
  {
    id: 1,
    category: 'Բանկային',
    date: '26.10.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17930164747919/510x383.png',
  },
  {
    id: 2,
    category: 'Հարցազրույցներ',
    date: '19.10.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17930859918757/510x383.png',
  },
  {
    id: 3,
    category: 'Մրցանակներ',
    date: '08.10.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17915391966329/510x383.png',
  },
  {
    id: 4,
    category: 'Բանկային',
    date: '06.10.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17913736819959/510x383.jpg',
  },
  {
    id: 5,
    category: 'Բանկային',
    date: '06.10.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17912685600228/510x383.png',
  },
  {
    id: 6,
    category: 'Բանկային',
    date: '05.10.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17908437653512/510x383.png',
  },
  {
    id: 7,
    category: 'Նորարարություններ',
    date: '02.10.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17909253326841/510x383.png',
  },
  {
    id: 8,
    category: 'CSR',
    date: '25.09.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17906855928227/510x383.png',
  },
  {
    id: 9,
    category: 'Պրոդուկտներ',
    date: '23.09.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17901528701371/510x383.png',
  },
  {
    id: 10,
    category: 'Կենսակերպ',
    date: '22.09.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17902383376936/510x383.png',
  },
  {
    id: 11,
    category: 'Պրոդուկտներ',
    date: '21.09.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17901523859882/510x383.png',
  },
  {
    id: 12,
    category: 'Կենսակերպ',
    date: '11.09.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17891134831451/510x383.png',
  },
  {
    id: 13,
    category: 'Գլխավոր',
    date: '17.04.2026',
    image: 'https://www.evoca.am/images-cache/news/1/1776423301974/510x383.png',
  },
  {
    id: 14,
    category: 'Հարցազրույցներ',
    date: '13.04.2026',
    image: 'https://www.evoca.am/images-cache/news/1/1776162446379/510x383.png',
  },
  {
    id: 15,
    category: 'Պրոդուկտներ',
    date: '09.04.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17758068998241/510x383.png',
  },
  {
    id: 16,
    category: 'Բանկային',
    date: '31.03.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17757342882486/510x383.png',
  },
  {
    id: 17,
    category: 'Բանկային',
    date: '27.03.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17746129517291/510x383.png',
  },
  {
    id: 18,
    category: 'Բանկային',
    date: '24.03.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17743534930147/510x383.png',
  },
  {
    id: 19,
    category: 'Պրոդուկտներ',
    date: '10.03.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17732233309185/510x383.png',
  },
  {
    id: 20,
    category: 'Պրոդուկտներ',
    date: '06.03.2026',
    image: 'https://www.evoca.am/images-cache/news/1/1773403253997/510x383.png',
  },
  {
    id: 21,
    category: 'Պրոդուկտներ',
    date: '27.02.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17722002491716/510x383.png',
  },
  {
    id: 22,
    category: 'Հարցազրույցներ',
    date: '25.02.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17720089281517/510x383.png',
  },
  {
    id: 23,
    category: 'Բանկային',
    date: '10.02.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17707319421286/510x383.png',
  },
  {
    id: 24,
    category: 'Մրցանակներ',
    date: '10.02.2026',
    image: 'https://www.evoca.am/images-cache/news/1/17707059995106/510x383.jpg',
  },
  {
    id: 25,
    category: 'Պրոդուկտներ',
    date: '12.09.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17576778780897/510x383.png',
  },
  {
    id: 26,
    category: 'Մրցանակներ',
    date: '09.09.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17574945834607/510x383.png',
  },
  {
    id: 27,
    category: 'Պրոդուկտներ',
    date: '08.09.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17573391299753/510x383.png',
  },
  {
    id: 28,
    category: 'Պրոդուկտներ',
    date: '04.09.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17569912369255/510x383.png',
  },
  {
    id: 29,
    category: 'Պրոդուկտներ',
    date: '01.09.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17567286835411/510x383.png',
  },
  {
    id: 30,
    category: 'Բանկային',
    date: '27.08.2025',
    image: 'https://www.evoca.am/images-cache/news/1/175627574177/510x383.png',
  },
  {
    id: 31,
    category: 'Բանկային',
    date: '26.08.2025',
    image: 'https://www.evoca.am/images-cache/news/1/1755691060325/510x383.png',
  },
  {
    id: 32,
    category: 'Բանկային',
    date: '19.08.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17556116751548/510x383.png',
  },
  {
    id: 33,
    category: 'Պրոդուկտներ',
    date: '14.08.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17551746889694/510x383.png',
  },
  {
    id: 34,
    category: 'Բանկային',
    date: '01.08.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17540357468511/510x383.png',
  },
  {
    id: 35,
    category: 'Բանկային',
    date: '30.07.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17543142671349/510x383.png',
  },
  {
    id: 36,
    category: 'Պրոդուկտներ',
    date: '28.07.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17537015540189/510x383.png',
  },
  {
    id: 37,
    category: 'Բանկային',
    date: '26.03.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17429755745448/510x383.png',
  },
  {
    id: 38,
    category: 'Պրոդուկտներ',
    date: '11.03.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17416830305613/510x383.jpg',
  },
  {
    id: 39,
    category: 'Պրոդուկտներ',
    date: '07.03.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17413527732385/510x383.jpg',
  },
  {
    id: 40,
    category: 'Պրոդուկտներ',
    date: '06.03.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17412622497205/510x383.png',
  },
  {
    id: 41,
    category: 'Բանկային',
    date: '20.02.2025',
    image: 'https://www.evoca.am/images-cache/news/1/1740120458201/510x383.png',
  },
  {
    id: 42,
    category: 'Պրոդուկտներ',
    date: '19.02.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17399680512009/510x383.jpg',
  },
  {
    id: 43,
    category: 'Պրոդուկտներ',
    date: '18.02.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17398763342238/510x383.png',
  },
  {
    id: 44,
    category: 'Պրոդուկտներ',
    date: '12.02.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17393570102872/510x383.png',
  },
  {
    id: 45,
    category: 'Պրոդուկտներ',
    date: '07.02.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17389374853499/510x383.png',
  },
  {
    id: 46,
    category: 'Պրոդուկտներ',
    date: '07.02.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17389114240578/510x383.png',
  },
  {
    id: 47,
    category: 'Պրոդուկտներ',
    date: '05.02.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17387624327634/510x383.jpg',
  },
  {
    id: 48,
    category: 'Բանկային',
    date: '04.02.2025',
    image: 'https://www.evoca.am/images-cache/news/1/17386587462914/510x383.png',
  },
  {
    id: 49,
    category: 'Պրոդուկտներ',
    date: '16.06.2023',
    image: 'https://www.evoca.am/images-cache/news/1/16868326578274/510x383.png',
  },
  {
    id: 50,
    category: 'Նորարարություններ',
    date: '2024',
    image: 'https://www.evoca.am/images-cache/news/1/16848286806716/780x585.png',
  },
  {
    id: 51,
    category: 'Բանկային',
    date: '31.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/17304388351704/510x383.png',
  },
  {
    id: 52,
    category: 'Բանկային',
    date: '29.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/17302076777661/510x383.png',
  },
  {
    id: 53,
    category: 'Բանկային',
    date: '24.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/17297753797877/510x383.png',
  },
  {
    id: 54,
    category: 'Բանկային',
    date: '22.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/17296009856437/510x383.png',
  },
  {
    id: 55,
    category: 'Պրոդուկտներ',
    date: '14.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/17289080193428/510x383.png',
  },
  {
    id: 56,
    category: 'Պրոդուկտներ',
    date: '11.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/1728652233604/510x383.png',
  },
  {
    id: 57,
    category: 'Նորարարություններ',
    date: '07.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/17278731436243/510x383.png',
  },
  {
    id: 58,
    category: 'Մրցանակներ',
    date: '03.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/17279621060614/510x383.png',
  },
  {
    id: 59,
    category: 'Բանկային',
    date: '03.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/17279603303089/510x383.png',
  },
  {
    id: 60,
    category: 'Պրոդուկտներ',
    date: '01.10.2024',
    image: 'https://www.evoca.am/images-cache/news/1/17278577580017/510x383.png',
  },
];

export default function BolorNorutyunner() {
  const { t } = useTranslation();
  const location = useLocation();
  const [selectedCategoryKey, setSelectedCategoryKey] = useState('all');

  const getCategoryLabel = (catKey) => {
    const found = CATEGORY_KEYS.find((c) => c.key === catKey);
    return found ? t(found.labelKey) : catKey;
  };

  const allNews = ALL_NEWS_META.map((item) => ({
    ...item,
    categoryLabel: getCategoryLabel(item.category),
    title: t(`allNewsPage.items.n${item.id}.title`),
    content: t(`allNewsPage.items.n${item.id}.content`),
  }));

  const [selectedNewsId, setSelectedNewsId] = useState(() => {
    if (location.state && (location.state.openNewsId || location.state.openId)) {
      const targetId = Number(location.state.openNewsId || location.state.openId);
      const exists = ALL_NEWS_META.some((n) => n.id === targetId);
      if (exists) return targetId;
    }
    return null;
  });

  const selectedNews =
    selectedNewsId !== null
      ? allNews.find((n) => n.id === selectedNewsId) || null
      : null;

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const filteredNews =
    selectedCategoryKey === 'all'
      ? allNews
      : allNews.filter((item) => item.category === selectedCategoryKey);

  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredNews.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (catKey) => {
    setSelectedCategoryKey(catKey);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {selectedNews ? (
          <main className="max-w-4xl mx-auto px-4 py-6 md:py-8 text-left bg-white">
            <button
              type="button"
              onClick={() => setSelectedNewsId(null)}
              className="font-bold text-xs text-gray-500 hover:text-[#6400dc] mb-6 flex items-center gap-1 cursor-pointer"
            >
              {t('allNewsPage.backBtn')}
            </button>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-4">
              {selectedNews.title}
            </h1>
            <span className="text-xs font-bold text-[#6400dc] bg-purple-50 px-3 py-1 rounded-full inline-block mb-4">
              {selectedNews.categoryLabel}
            </span>
            <div className="rounded-2xl overflow-hidden mb-6 max-h-[450px] bg-gray-50 shadow-sm">
              <img
                src={selectedNews.image}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
              {selectedNews.content}
            </p>
          </main>
        ) : (
          <div className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left bg-white">
            <div className="text-xs text-gray-400 mb-3 flex items-center gap-2 flex-wrap">
             <span>🏠</span> &gt; <span>{t('nav.news')}</span> &gt;{' '}
              <span className="text-gray-700 font-medium">
                {getCategoryLabel(selectedCategoryKey)}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
              {getCategoryLabel(selectedCategoryKey)}
            </h1>

            {/* Categories horizontal scroll / wrap */}
            <div className="flex flex-wrap items-center gap-2 border-b border-gray-100 pb-4 md:pb-6 mb-6 md:mb-8 text-xs font-semibold text-gray-600">
              {CATEGORY_KEYS.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleCategoryChange(cat.key)}
                  className={`px-4 py-2 rounded-full transition cursor-pointer ${
                    selectedCategoryKey === cat.key
                      ? 'bg-[#6400dc] text-white font-bold'
                      : 'bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-[#6400dc]'
                  }`}
                >
                  {t(cat.labelKey)}
                </button>
              ))}
            </div>

            {/* News Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
              {currentItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelectedNewsId(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white border border-gray-100 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="h-48 overflow-hidden bg-gray-50">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-5 sm:p-6 space-y-3">
                      <span className="text-xs font-bold text-[#6400dc] border-l-2 border-[#6400dc] pl-2 block">
                        {item.categoryLabel}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-neutral-900 leading-snug group-hover:text-[#6400dc] transition line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2">{item.content}</p>
                    </div>
                  </div>
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs text-gray-400 font-medium">
                    {item.date}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mb-12 md:mb-16 flex-wrap">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs transition cursor-pointer ${
                      currentPage === page
                        ? 'bg-[#6400dc] text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                {currentPage < totalPages && (
                  <button
                    type="button"
                    aria-label={t('allNewsPage.nextPage')}
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold flex items-center justify-center text-xs cursor-pointer"
                  >
                    →
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}