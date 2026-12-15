import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const GOALS_KEYS = ['g1', 'g2', 'g3'];

const OFFICE_FIELDS = [
  { key: 'chiefMediator', valueKey: 'chiefMediatorValue' },
  { key: 'mediator', valueKey: 'mediatorValue' },
  { key: 'address', valueKey: 'addressValue' },
  { key: 'phone', value: '+374 60 70-11-11' },
  { key: 'fax', value: '+374 10 58-24-21' },
];

export default function Hashtarar() {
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
              {t('financialMediatorPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('financialMediatorPage.pageTitle')}
          </h1>

          <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <p>{t('financialMediatorPage.introParagraph')}</p>

            <p className="font-semibold text-neutral-900">
              {t('financialMediatorPage.freeServicesNote')}
            </p>

            <div>
              <h2 className="text-sm sm:text-base font-bold text-neutral-900 mb-2">
                {t('financialMediatorPage.goalsTitle')}
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                {GOALS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialMediatorPage.goals.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <h2 className="text-sm sm:text-base font-bold text-neutral-900 mb-2">
                {t('financialMediatorPage.officeTitle')}
              </h2>
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-3">
                {OFFICE_FIELDS.map((field) => (
                  <p key={field.key}>
                    <strong className="text-neutral-900">
                      {t(`financialMediatorPage.office.labels.${field.key}`)}{' '}
                    </strong>
                    {field.valueKey
                      ? t(`financialMediatorPage.office.${field.valueKey}`)
                      : field.value}
                  </p>
                ))}
                <p>
                  <strong className="text-neutral-900">
                    {t('financialMediatorPage.office.labels.email')}{' '}
                  </strong>
                  <a
                    href="mailto:info@fsm.am"
                    className="text-[#6400dc] hover:underline font-semibold"
                  >
                    info@fsm.am
                  </a>
                </p>
                <p>
                  <strong className="text-neutral-900">
                    {t('financialMediatorPage.office.labels.website')}{' '}
                  </strong>
                  <a
                    href="https://www.fsm.am"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#6400dc] hover:underline font-semibold"
                  >
                    {t('financialMediatorPage.office.websiteDisplay')}
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-sm sm:text-base font-bold text-neutral-900 mb-2">
                {t('financialMediatorPage.workingHoursTitle')}
              </h2>
              <p>{t('financialMediatorPage.workingHoursDescription')}</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}