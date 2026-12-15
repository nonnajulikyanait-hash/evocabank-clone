import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const CONTRACTORS_META = [
  {
    id: 1,
    key: 'c1',
    hasProject: false,
    phone: '+374 93 009944',
    website: 'https://art-group.am/hy/home',
    images: [
      'https://www.evoca.am/file_manager/constractors/hipotek%20[Recovered]shin%20web%20(1).png',
      'https://www.evoca.am/file_manager/constractors/hipotek%20[Recovered]shin2%20web%20(1).png',
    ],
  },
  {
    id: 2,
    key: 'c2',
    hasProject: true,
    phone: '+374 95 506506',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/constractors/hipotek%20[Recovered]shin%20web.png',
      'https://www.evoca.am/file_manager/constractors/hipotek%20[Recovered]shin2%20web.png',
    ],
  },
  {
    id: 3,
    key: 'c3',
    hasProject: false,
    phone: '+374 43 100550',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/web%201.jpg',
      'https://www.evoca.am/file_manager/Constractors/web%202.jpg',
    ],
  },
  {
    id: 4,
    key: 'c4',
    hasProject: false,
    phone: '+374 55-200-707 | +374 41-200-700',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/man-invest-web.png',
      'https://www.evoca.am/file_manager/Constractors/man-invest-2-web%20(1).png',
    ],
  },
  {
    id: 5,
    key: 'c5',
    hasProject: false,
    phone: '+374 95 444466',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/asatroy%20web.png',
      'https://www.evoca.am/file_manager/Constractors/asatroy-web2.png',
    ],
  },
  {
    id: 6,
    key: 'c6',
    hasProject: false,
    phone: '+374 91 767606, +374 91 473874',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/hipotekwhite-island-web.png',
      'https://www.evoca.am/file_manager/Constractors/hipotekwhite-island_1-web.png',
    ],
  },
  {
    id: 7,
    key: 'c7',
    hasProject: false,
    phone: '+374 55 094949',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/hipotekpark%20view2%20-%20web%20(2).png',
      'https://www.evoca.am/file_manager/Constractors/hipotekpark%20view2%20-%20web%20(1).png',
    ],
  },
  {
    id: 8,
    key: 'c8',
    hasProject: false,
    phone: '+374 93 779384, +374 91 196767, +374 91 490700',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/optimaweb.png',
      'https://www.evoca.am/file_manager/Constractors/optima2web.png',
    ],
  },
  {
    id: 9,
    key: 'c9',
    hasProject: false,
    phone: '+374 55 386500',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/midis-web.png',
      'https://www.evoca.am/file_manager/Constractors/midis2-web.png',
    ],
  },
  {
    id: 10,
    key: 'c10',
    hasProject: false,
    phone: '+374 98 778177, +374 98 748177',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/hipotekavenue-web.png',
      'https://www.evoca.am/file_manager/Constractors/hipotekavenue2-web.png',
    ],
  },
  {
    id: 11,
    key: 'c11',
    hasProject: false,
    phone: '+374 33 015509',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/karucapatox-web.png',
      'https://www.evoca.am/file_manager/Constractors/karucapatox-web2.png',
    ],
  },
  {
    id: 12,
    key: 'c12',
    hasProject: false,
    phone: '+374 55 200707 | 80 85',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/constractors/1sq-web.png',
      'https://www.evoca.am/file_manager/constractors/1sq-web-2.png',
    ],
  },
  {
    id: 13,
    key: 'c13',
    hasProject: false,
    phone: '+374 44 580606 | +374 55 218332',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/constractors/atarad-web.png',
      'https://www.evoca.am/file_manager/constractors/atarad-web-2.png',
    ],
  },
  {
    id: 14,
    key: 'c14',
    hasProject: false,
    phone: '+374 95 200600',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/constractors/saturn-web.png',
      'https://www.evoca.am/file_manager/constractors/saturn-web-2.png',
    ],
  },
  {
    id: 15,
    key: 'c15',
    hasProject: false,
    phone: '+374 95 064408',
    website: null,
    images: ['https://www.evoca.am/file_manager/constractors/amur1[1][1].jpg'],
  },
  {
    id: 16,
    key: 'c16',
    hasProject: false,
    phone: '+374 96 914141',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/Constractors/karucapatox-pirumyan-400x400.png',
      'https://www.evoca.am/file_manager/Constractors/karucapatox-pirumyan-400x400-2.png',
    ],
  },
  {
    id: 17,
    key: 'c17',
    hasProject: false,
    phone: '+374 96 032303',
    website: null,
    images: [
      'https://www.evoca.am/file_manager/constractors/karlenashen1-web.png',
      'https://www.evoca.am/file_manager/Constractors/karlenashen2-web[1].jpg',
    ],
  },
  {
    id: 18,
    key: 'c18',
    hasProject: false,
    phone: '+374 55 200707 | +374 41 200700',
    website: null,
    images: ['https://www.evoca.am/file_manager/Constractors/maninvest.png'],
  },
];

export default function Karucapatox() {
  const { t } = useTranslation();
  const [openId, setOpenId] = useState(null);

  const contractors = CONTRACTORS_META.map((meta) => ({
    ...meta,
    title: t(`developersPage.items.${meta.key}.title`),
    project: meta.hasProject ? t(`developersPage.items.${meta.key}.project`) : null,
    address: t(`developersPage.items.${meta.key}.address`),
  }));

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Բովանդակության գլխավոր կոնտեյներ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12 text-left">
          {/* Հացի փշրանքներ (Breadcrumbs) */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span aria-hidden="true">🏠</span>
            <span aria-hidden="true">›</span>
            <span className="text-gray-700 font-medium">
              {t('developersPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6">
            {t('developersPage.pageTitle')}
          </h1>

          <div className="space-y-4 text-xs sm:text-sm text-gray-600 mb-10 leading-relaxed">
            <p className="font-semibold text-neutral-800">
              {t('developersPage.leadBold')}
            </p>
            <p>{t('developersPage.leadDescription')}</p>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-neutral-900 mb-6">
            {t('developersPage.infoHeading')}
          </h2>

          {/* Ակորդեոնների ցանկ */}
          <div className="space-y-4">
            {contractors.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
                >
                  {/* Ակորդեոնի գլխամաս (Header) */}
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 bg-white hover:bg-gray-50 transition-colors text-left cursor-pointer font-bold text-neutral-900 text-sm sm:text-base gap-3"
                  >
                    <span>{item.title}</span>
                    <span
                      className={`transform transition-transform duration-300 text-purple-600 font-bold shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      ⌄
                    </span>
                  </button>

                  {/* Ակորդեոնի բովանդակություն (Body) */}
                  {isOpen && (
                    <div className="p-4 sm:p-6 bg-gray-50/50 border-t border-gray-200 space-y-4 text-xs sm:text-sm">
                      {item.project && (
                        <p>
                          <strong className="text-neutral-900">
                            {t('developersPage.labels.project')}{' '}
                          </strong>
                          {item.project}
                        </p>
                      )}
                      <p>
                        <strong className="text-neutral-900">
                          {t('developersPage.labels.address')}{' '}
                        </strong>
                        {item.address}
                      </p>
                      <p>
                        <strong className="text-neutral-900">
                          {t('developersPage.labels.phone')}{' '}
                        </strong>
                        {item.phone}
                      </p>
                      {item.website && (
                        <p className="break-all">
                          <strong className="text-neutral-900">
                            {t('developersPage.labels.website')}{' '}
                          </strong>
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#6400dc] hover:underline"
                          >
                            {item.website}
                          </a>
                        </p>
                      )}

                      {/* Նկարների ցուցադրություն */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                        {item.images.map((imgUrl, idx) => (
                          <div
                            key={idx}
                            className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm h-48"
                          >
                            <img
                              src={imgUrl}
                              alt={t('developersPage.imageAlt', {
                                title: item.title,
                                index: idx + 1,
                              })}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}