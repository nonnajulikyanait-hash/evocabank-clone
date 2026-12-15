import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const BLOG_CATEGORIES = [
  { key: 'business', labelKey: 'blogPage.categories.business' },
  { key: 'lifestyle', labelKey: 'blogPage.categories.lifestyle' },
  { key: 'investments', labelKey: 'blogPage.categories.investments' },
];

export default function Blog() {
  const { t } = useTranslation();
  const [selectedBlogId, setSelectedBlogId] = useState(null);

  const blogsData = {
    monthlyRecap: {
      id: 1,
      category: t('blogPage.categories.lifestyle'),
      title: t('blogPage.items.b1.title'),
      date: '05.01.2026',
      image: 'https://www.evoca.am/images-cache/blogs/1/17683779856926/780x585.png',
      description: t('blogPage.items.b1.description'),
      content: t('blogPage.items.b1.content'),
    },
    evocaInvestMain: {
      id: 2,
      category: t('blogPage.categories.investments'),
      title: t('blogPage.items.b2.title'),
      date: '17.06.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17186317173483/616x462.jpg',
      description: t('blogPage.items.b2.description'),
      content: t('blogPage.items.b2.content'),
    },
    baghadrichner: [
      {
        id: 3,
        category: t('blogPage.categories.investments'),
        title: t('blogPage.items.b3.title'),
        date: '23.04.2024',
        image: 'https://www.evoca.am/images-cache/blogs/1/17138737784517/450x295.jpg',
        description: t('blogPage.items.b3.description'),
        content: t('blogPage.items.b3.content'),
      },
      {
        id: 4,
        category: t('blogPage.categories.investments'),
        title: t('blogPage.items.b4.title'),
        date: '11.04.2024',
        image: 'https://www.evoca.am/images-cache/blogs/1/17128187874533/450x295.jpg',
        description: t('blogPage.items.b4.description'),
        content: t('blogPage.items.b4.content'),
      },
      {
        id: 5,
        category: t('blogPage.categories.business'),
        title: t('blogPage.items.b5.title'),
        date: '05.01.2024',
        image: 'https://www.evoca.am/images-cache/blogs/1/16691870758279/450x295.jpg',
        description: t('blogPage.items.b5.description'),
        content: t('blogPage.items.b5.content'),
      },
      {
        id: 6,
        category: t('blogPage.categories.lifestyle'),
        title: t('blogPage.items.b6.title'),
        date: '09.02.2022',
        image: 'https://www.evoca.am/images-cache/blogs/1/16443271105456/450x295.jpg',
        description: t('blogPage.items.b6.description'),
        content: t('blogPage.items.b6.content'),
      },
    ],
    amanor: {
      id: 7,
      category: t('blogPage.categories.lifestyle'),
      title: t('blogPage.items.b7.title'),
      date: '21.12.2023',
      image: 'https://www.evoca.am/images-cache/blogs/1/1703162335976/780x585.png',
      badge: t('blogPage.bestBadge'),
      description: t('blogPage.items.b7.description'),
      content: t('blogPage.items.b7.content'),
    },
    takiEreq: [
      {
        id: 8,
        category: t('blogPage.categories.lifestyle'),
        title: t('blogPage.items.b8.title'),
        date: '01.02.2021',
        image: 'https://www.evoca.am/images-cache/blogs/1/16329119822114/438x328.jpg',
        description: t('blogPage.items.b8.description'),
        content: t('blogPage.items.b8.content'),
      },
      {
        id: 9,
        category: t('blogPage.categories.lifestyle'),
        title: t('blogPage.items.b9.title'),
        date: '18.01.2021',
        image: 'https://www.evoca.am/images-cache/blogs/1/16329974590876/438x328.png',
        description: t('blogPage.items.b9.description'),
        content: t('blogPage.items.b9.content'),
      },
      {
        id: 10,
        category: t('blogPage.categories.lifestyle'),
        title: t('blogPage.items.b10.title'),
        date: '22.06.2020',
        image: 'https://www.evoca.am/images-cache/blogs/1/16335957379/438x328.png',
        description: t('blogPage.items.b10.description'),
        content: t('blogPage.items.b10.content'),
      },
    ],
    evocaGuyn: {
      id: 11,
      category: t('blogPage.categories.lifestyle'),
      title: t('blogPage.items.b11.title'),
      date: '2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/16336923273854/1440x650.png',
      description: t('blogPage.items.b11.description'),
      content: t('blogPage.items.b11.content'),
    },
  };

  const allBlogs = [
    blogsData.monthlyRecap,
    blogsData.evocaInvestMain,
    ...blogsData.baghadrichner,
    blogsData.amanor,
    ...blogsData.takiEreq,
    blogsData.evocaGuyn,
  ];

  const selectedBlog =
    selectedBlogId !== null
      ? allBlogs.find((blog) => blog.id === selectedBlogId) || null
      : null;

  const openBlog = (blogId) => {
    setSelectedBlogId(blogId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedBlog) {
    return (
      <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
        <div>
          <Navbar />
          <main className="max-w-4xl mx-auto px-4 py-6 md:py-8 text-left bg-white">
            <button
              type="button"
              onClick={() => setSelectedBlogId(null)}
              className="font-bold text-xs text-gray-500 hover:text-[#6400dc] mb-6 flex items-center gap-1 cursor-pointer"
            >
              {t('blogPage.backBtn')}
            </button>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-4">
              {selectedBlog.title}
            </h1>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="text-xs font-bold text-[#6400dc] bg-purple-50 px-3 py-1 rounded-full inline-block">
                {selectedBlog.category}
              </span>
              <span className="text-xs text-gray-400">{selectedBlog.date}</span>
            </div>
            <div className="rounded-2xl overflow-hidden mb-6 max-h-[450px] bg-gray-50 shadow-sm">
              <img
                src={selectedBlog.image}
                alt={selectedBlog.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-gray-700 leading-relaxed space-y-4 text-xs sm:text-sm">
              {selectedBlog.content}
            </div>
          </main>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
          <div className="text-xs text-gray-400 mb-3 flex items-center gap-2 flex-wrap">
            <span>🏠</span> &gt;{' '}
            <span className="text-gray-700 font-medium">{t('blogPage.pageTitle')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('blogPage.pageTitle')}
          </h1>

          <div className="flex flex-wrap items-center gap-2 border-b border-gray-100 pb-4 md:pb-6 mb-8 md:mb-12 text-xs font-semibold text-gray-600">
            {BLOG_CATEGORIES.map((cat) => (
              <span
                key={cat.key}
                className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 cursor-pointer hover:bg-purple-50 hover:text-[#6400dc]"
              >
                {t(cat.labelKey)}
              </span>
            ))}
            <Link
              to="/arxiv"
              className="ml-auto px-4 py-2 rounded-full bg-gray-100 text-gray-700 cursor-pointer hover:bg-purple-50 hover:text-[#6400dc] transition"
            >
              {t('blogPage.archiveLink')} &gt;
            </Link>
          </div>

          {/* 1. Monthly Recap */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center mb-12 md:mb-16">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-[#6400dc] border-l-2 border-[#6400dc] pl-2 block">
                {blogsData.monthlyRecap.category}
              </span>
              <h2
                onClick={() => openBlog(blogsData.monthlyRecap.id)}
                className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 cursor-pointer hover:text-[#6400dc] transition"
              >
                {blogsData.monthlyRecap.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {blogsData.monthlyRecap.description}
              </p>
              <div className="text-xs text-gray-400 font-medium pt-2">
                {blogsData.monthlyRecap.date}
              </div>
            </div>
            <div
              onClick={() => openBlog(blogsData.monthlyRecap.id)}
              className="lg:col-span-7 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm cursor-pointer group bg-gray-50 h-[280px] sm:h-[350px] lg:h-[380px]"
            >
              <img
                src={blogsData.monthlyRecap.image}
                alt={blogsData.monthlyRecap.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
          </div>

          {/* 2. Բաց մի թող */}
          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-6 md:mb-8">
              {t('blogPage.dontMissTitle')}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
              <div
                onClick={() => openBlog(blogsData.evocaInvestMain.id)}
                className="lg:col-span-7 bg-white border border-gray-100 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="h-60 sm:h-72 lg:h-80 overflow-hidden bg-gray-50">
                    <img
                      src={blogsData.evocaInvestMain.image}
                      alt={blogsData.evocaInvestMain.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-3">
                    <span className="text-xs font-bold text-[#6400dc] border-l-2 border-[#6400dc] pl-2 block">
                      {blogsData.evocaInvestMain.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-neutral-900 group-hover:text-[#6400dc] transition">
                      {blogsData.evocaInvestMain.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {blogsData.evocaInvestMain.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs text-gray-400 font-medium">
                  {blogsData.evocaInvestMain.date}
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {blogsData.baghadrichner.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => openBlog(item.id)}
                    className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="h-32 overflow-hidden bg-gray-50">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                      <div className="p-4 space-y-2">
                        <span className="text-[10px] font-bold text-[#6400dc] border-l-2 border-[#6400dc] pl-1.5 block">
                          {item.category}
                        </span>
                        <h4 className="text-xs font-extrabold text-neutral-900 group-hover:text-[#6400dc] transition line-clamp-2">
                          {item.title}
                        </h4>
                      </div>
                    </div>
                    <div className="px-4 pb-4 text-[10px] text-gray-400 font-medium">
                      {item.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Ամանորի երազանքը */}
          <div
            onClick={() => openBlog(blogsData.amanor.id)}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center mb-12 md:mb-16 bg-white border border-gray-100 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm cursor-pointer group p-4 sm:p-6"
          >
            <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-gray-50 h-[260px] sm:h-[320px] lg:h-[350px]">
              <img
                src={blogsData.amanor.image}
                alt={blogsData.amanor.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-[#6400dc] bg-purple-50 px-3 py-1 rounded-full inline-block">
                {blogsData.amanor.badge}
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 group-hover:text-[#6400dc] transition">
                {blogsData.amanor.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {blogsData.amanor.description}
              </p>
              <div className="text-xs text-gray-400 font-medium pt-2">
                {blogsData.amanor.date}
              </div>
            </div>
          </div>

          {/* 4. Ներքևի 3 նկարով բլոգները */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
            {blogsData.takiEreq.map((item) => (
              <div
                key={item.id}
                onClick={() => openBlog(item.id)}
                className="bg-white border border-gray-100 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="h-48 sm:h-56 overflow-hidden bg-gray-50">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-3">
                    <span className="text-xs font-bold text-[#6400dc] border-l-2 border-[#6400dc] pl-2 block">
                      {item.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-neutral-900 group-hover:text-[#6400dc] transition line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2">{item.description}</p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs text-gray-400 font-medium">
                  {item.date}
                </div>
              </div>
            ))}
          </div>

          {/* 5. Evoca-գույնի հոգեբանական նկարագիրը */}
          <div
            onClick={() => openBlog(blogsData.evocaGuyn.id)}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm cursor-pointer group mb-12 md:mb-16 bg-gray-900 h-[320px] sm:h-[380px] lg:h-[400px]"
          >
            <img
              src={blogsData.evocaGuyn.image}
              alt={blogsData.evocaGuyn.title}
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-700"
            />
            <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-auto bg-white/95 backdrop-blur-md p-5 sm:p-8 rounded-2xl max-w-lg shadow-lg">
              <span className="text-xs font-bold text-[#6400dc] border-l-2 border-[#6400dc] pl-2 block mb-2">
                {blogsData.evocaGuyn.category}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-neutral-900 group-hover:text-[#6400dc] transition mb-2">
                {blogsData.evocaGuyn.title}
              </h3>
              <p className="text-xs text-gray-600 line-clamp-3 sm:line-clamp-none">
                {blogsData.evocaGuyn.description}
              </p>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}