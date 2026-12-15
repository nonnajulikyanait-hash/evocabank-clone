import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const PROPERTIES_META = [
  {
    id: 1,
    key: 'p1',
    image: 'https://www.evoca.am/file_manager/Alienated-Property/solak.png',
  },
  {
    id: 2,
    key: 'p2',
    image: 'https://www.evoca.am/file_manager/Alienated-Property/baghramyan-53.jpg',
  },
  {
    id: 3,
    key: 'p3',
    image: 'https://www.evoca.am/file_manager/Alienated-Property/proshyan.jpg',
  },
  {
    id: 4,
    key: 'p4',
    image: 'https://www.evoca.am/file_manager/Alienated-Property/marmarik.jpg',
  },
  {
    id: 5,
    key: 'p5',
    image: 'https://www.evoca.am/file_manager/Alienated-Property/karmir-hovit_0.jpg',
  },
  {
    id: 6,
    key: 'p6',
    image: 'https://www.evoca.am/file_manager/Alienated-Property/Gyumri.jpg',
  },
];

export default function Guyq() {
  const { t } = useTranslation();

  const properties = PROPERTIES_META.map((meta) => ({
    ...meta,
    address: t(`foreclosedPropertyPage.items.${meta.key}.address`),
    description: t(`foreclosedPropertyPage.items.${meta.key}.description`),
    area: t(`foreclosedPropertyPage.items.${meta.key}.area`),
  }));

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Բովանդակության գլխավոր կոնտեյներ */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 text-left">
          {/* Հացի փշրանքներ (Breadcrumbs) */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span aria-hidden="true">🏠</span>
            <span aria-hidden="true">›</span>
            <span className="text-gray-700 font-medium">
              {t('foreclosedPropertyPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('foreclosedPropertyPage.pageTitle')}
          </h1>

          {/* Աղյուսակ */}
          <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    <th className="py-4 px-6 w-[35%]">
                      {t('foreclosedPropertyPage.table.address')}
                    </th>
                    <th className="py-4 px-6 w-[25%]">
                      {t('foreclosedPropertyPage.table.description')}
                    </th>
                    <th className="py-4 px-6 w-[15%]">
                      {t('foreclosedPropertyPage.table.area')}
                    </th>
                    <th className="py-4 px-6 w-[25%]">
                      {t('foreclosedPropertyPage.table.image')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                  {properties.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 px-6 font-semibold text-neutral-900 leading-snug">
                        {item.address}
                      </td>
                      <td className="py-4 px-6 text-gray-600">{item.description}</td>
                      <td className="py-4 px-6 font-medium text-neutral-800">{item.area}</td>
                      <td className="py-4 px-6">
                        <div className="w-28 sm:w-32 h-20 sm:h-24 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm">
                          <img
                            src={item.image}
                            alt={item.address}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/150?text=No+Image';
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}