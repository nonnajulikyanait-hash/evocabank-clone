import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const LAWS_KEYS = [
  'l1',
  'l2',
  'l3',
  'l4',
  'l5',
  'l6',
  'l7',
  'l8',
  'l9',
  'l10',
  'l11',
  'l12',
  'l13',
  'l14',
  'l15',
];

const CBA_ACTS_KEYS = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'];

export default function Kargavorum() {
  const { t } = useTranslation();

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
              {t('regulationPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('regulationPage.pageTitle')}
          </h1>

          <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <p className="font-semibold text-neutral-900 text-sm sm:text-base">
              {t('regulationPage.introLead')}
            </p>

            {/* ՀՀ Օրենքներով */}
            <div>
              <p className="font-bold text-neutral-900 mb-2">
                {t('regulationPage.lawsTitle')}
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-gray-600">
                {LAWS_KEYS.map((key) => (
                  <li key={key}>{t(`regulationPage.laws.${key}`)}</li>
                ))}
              </ul>
            </div>

            {/* ՀՀ Կենտրոնական Բանկի նորմատիվ իրավական ակտերով */}
            <div>
              <p className="font-bold text-neutral-900 mb-2">
                {t('regulationPage.cbaActsTitle')}
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-gray-600">
                {CBA_ACTS_KEYS.map((key) => (
                  <li key={key}>{t(`regulationPage.cbaActs.${key}`)}</li>
                ))}
              </ul>
            </div>

            {/* Բանկի Խորհրդի կողմից հաստատված ներքին իրավական ակտերով */}
            <div>
              <p className="font-bold text-neutral-900 mb-1">
                {t('regulationPage.boardActsNote')}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}