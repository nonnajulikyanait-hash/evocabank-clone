import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const RESIDENT_CRITERIA_KEYS = ['c1', 'c2'];

const NON_RESIDENT_CONDITIONS = [
  { key: 'realEstate', hasDepositThresholds: false },
  { key: 'deposit', hasDepositThresholds: true },
  { key: 'soleProprietor', hasDepositThresholds: false },
  { key: 'shareholder', hasDepositThresholds: false },
];

const DEPOSIT_THRESHOLD_KEYS = ['usd', 'eur', 'rub', 'amd'];

export default function Chapanishner() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Բովանդակության գլխավոր կոնտեյներ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-10 text-left">
          {/* Հացի փշրանքներ (Breadcrumbs) */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span aria-hidden="true">🏠</span>
            <span aria-hidden="true">›</span>
            <span className="text-gray-700 font-medium">
              {t('residencyCriteriaPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('residencyCriteriaPage.pageTitle')}
          </h1>

          <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
            {/* Ո՞վ է համարվում ՀՀ ռեզիդենտ */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-2">
                {t('residencyCriteriaPage.whoIsResident.title')}
              </h2>
              <p className="mb-2">
                {t('residencyCriteriaPage.whoIsResident.intro')}
              </p>
              <p className="font-semibold text-neutral-900 mb-2">
                {t('residencyCriteriaPage.whoIsResident.conditionLead')}
              </p>
              <ul className="list-disc pl-5 space-y-1 mb-3">
                {RESIDENT_CRITERIA_KEYS.map((key) => (
                  <li key={key}>
                    {t(`residencyCriteriaPage.whoIsResident.criteria.${key}`)}
                  </li>
                ))}
              </ul>
              <p>{t('residencyCriteriaPage.whoIsResident.vitalInterestsNote')}</p>
            </div>

            {/* ՀՀ ռեզիդենտ չե՞ք */}
            <div className="pt-4 border-t border-gray-100">
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-2">
                {t('residencyCriteriaPage.nonResident.title')}
              </h2>
              <p className="mb-3">
                {t('residencyCriteriaPage.nonResident.leadLine1')}
                <br />
                <Trans
                  i18nKey="residencyCriteriaPage.nonResident.leadLine2"
                  components={{
                    atLeastOne: <strong />,
                  }}
                />
              </p>

              <ol className="list-decimal pl-5 space-y-4">
                {NON_RESIDENT_CONDITIONS.map((item) => (
                  <li key={item.key}>
                    <strong className="text-neutral-900">
                      {t(`residencyCriteriaPage.nonResident.items.${item.key}.title`)}
                    </strong>
                    {item.hasDepositThresholds ? (
                      <>
                        <p className="text-gray-600 mt-0.5 mb-1">
                          {t(`residencyCriteriaPage.nonResident.items.${item.key}.description`)}
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-gray-600">
                          {DEPOSIT_THRESHOLD_KEYS.map((tKey) => (
                            <li key={tKey}>
                              {t(`residencyCriteriaPage.nonResident.items.deposit.thresholds.${tKey}`)}
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p className="text-gray-600 mt-0.5">
                        {t(`residencyCriteriaPage.nonResident.items.${item.key}.description`)}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}