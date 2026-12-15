import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';
import EvocaOnlineMobile from './evocaonlinemobile';

const RESIDENT_PERIOD_ROWS = [
  {
    periodKey: 'periods.days14',
    smallKey: 'rates.resident.days14.small',
    mediumKey: 'rates.resident.days14.medium',
    largeKey: 'rates.resident.days14.large',
  },
  {
    periodKey: 'periods.month1',
    smallKey: 'rates.resident.month1.small',
    mediumKey: 'rates.resident.month1.medium',
    largeKey: 'rates.resident.month1.large',
  },
  {
    periodKey: 'periods.months3',
    smallKey: 'rates.resident.months3.small',
    mediumKey: 'rates.resident.months3.medium',
    largeKey: 'rates.resident.months3.large',
  },
  {
    periodKey: 'periods.months6',
    smallKey: 'rates.resident.months6.small',
    mediumKey: 'rates.resident.months6.medium',
    largeKey: 'rates.resident.months6.large',
  },
  {
    periodKey: 'periods.months12',
    smallKey: 'rates.resident.months12.small',
    mediumKey: 'rates.resident.months12.medium',
    largeKey: 'rates.resident.months12.large',
  },
  {
    periodKey: 'periods.longTerm',
    smallKey: 'common.contractual',
    mediumKey: 'common.contractual',
    largeKey: 'common.contractual',
  },
];

const FOREIGN_PERIOD_ROWS = [
  {
    periodKey: 'periods.days14',
    smallKey: 'rates.foreign.days14.small',
    mediumKey: 'rates.foreign.days14.medium',
    largeKey: 'rates.foreign.days14.large',
  },
  {
    periodKey: 'periods.month1',
    smallKey: 'rates.foreign.month1.small',
    mediumKey: 'rates.foreign.month1.medium',
    largeKey: 'rates.foreign.month1.large',
  },
  {
    periodKey: 'periods.months3',
    smallKey: 'rates.foreign.months3.small',
    mediumKey: 'rates.foreign.months3.medium',
    largeKey: 'rates.foreign.months3.large',
  },
  {
    periodKey: 'periods.months6',
    smallKey: 'rates.foreign.months6.small',
    mediumKey: 'rates.foreign.months6.medium',
    largeKey: 'rates.foreign.months6.large',
  },
  {
    periodKey: 'periods.months12',
    smallKey: 'rates.foreign.months12.small',
    mediumKey: 'rates.foreign.months12.medium',
    largeKey: 'rates.foreign.months12.large',
  },
  {
    periodKey: 'periods.longTerm',
    smallKey: 'common.contractual',
    mediumKey: 'common.contractual',
    largeKey: 'common.contractual',
  },
];

const EXTRA_FEE_ROWS = [
  {
    labelKey: 'extraFees.keyLossOrDamage.label',
    valueKey: 'extraFees.keyLossOrDamage.value',
  },
  {
    labelKey: 'extraFees.boxDamage.label',
    valueKey: 'extraFees.boxDamage.value',
  },
  {
    labelKey: 'extraFees.unreturnedKey.label',
    valueKey: 'extraFees.unreturnedKey.value',
  },
  {
    labelKey: 'extraFees.otherAreaStorage.label',
    valueKey: 'extraFees.otherAreaStorage.value',
  },
];

function TariffTable({ title, rows, extraRows, t }) {
  return (
    <div className="pt-6">
      <h2 className="text-sm sm:text-base font-bold text-neutral-900 mb-4">
        {title}
      </h2>
      <div className="overflow-x-auto border border-gray-200 rounded-xl bg-white">
        <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-200 text-neutral-900 font-bold">
              <th className="p-3">
                {t('footerPahatuperPage.table.periodAndSize')}
              </th>
              <th className="p-3">{t('footerPahatuperPage.table.small')}</th>
              <th className="p-3">{t('footerPahatuperPage.table.medium')}</th>
              <th className="p-3">{t('footerPahatuperPage.table.large')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-gray-700">
            {rows.map((row) => (
              <tr key={row.periodKey}>
                <td className="p-3 font-medium bg-gray-50">
                  {t(`footerPahatuperPage.${row.periodKey}`)}
                </td>
                <td className="p-3">
                  {t(`footerPahatuperPage.${row.smallKey}`)}
                </td>
                <td className="p-3">
                  {t(`footerPahatuperPage.${row.mediumKey}`)}
                </td>
                <td className="p-3">
                  {t(`footerPahatuperPage.${row.largeKey}`)}
                </td>
              </tr>
            ))}

            {extraRows.map((extra) => (
              <tr key={extra.labelKey}>
                <td className="p-3 font-medium bg-gray-50">
                  {t(`footerPahatuperPage.${extra.labelKey}`)}
                </td>
                <td colSpan="3" className="p-3 font-bold text-neutral-900">
                  {t(`footerPahatuperPage.${extra.valueKey}`)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function FooterPahatuper() {
  const { t } = useTranslation();

  const titleText = t('footerPahatuperPage.title');

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Բովանդակության գլխավոր կոնտեյներ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12 text-left">
          {/* Հացի փշրանքներ (Breadcrumbs) */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span aria-hidden="true">🏠</span> &gt;{' '}
            <span className="text-gray-700 font-medium">
              {t('footerPahatuperPage.breadcrumb')}
            </span>
          </div>

          {/* Վերնագիր և մեծ նկար */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
                {titleText}
              </h1>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17738350520558/780x585.jpg"
                alt={titleText}
                className="w-full h-auto object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <p>{t('footerPahatuperPage.p1')}</p>
            <p>{t('footerPahatuperPage.p2')}</p>
            <p>{t('footerPahatuperPage.p3')}</p>
            <p className="font-semibold text-neutral-900">
              {t('footerPahatuperPage.p4Sizes')}
            </p>
            <p>{t('footerPahatuperPage.p5Keys')}</p>
            <p>{t('footerPahatuperPage.p6Contract')}</p>
            <p>{t('footerPahatuperPage.p7Over12Months')}</p>
            <p>{t('footerPahatuperPage.p8ServiceHours')}</p>

            {/* Աղյուսակ 1: Սակագներ ռեզիդենտների համար */}
            <TariffTable
              title={t('footerPahatuperPage.residentTableTitle')}
              rows={RESIDENT_PERIOD_ROWS}
              extraRows={EXTRA_FEE_ROWS}
              t={t}
            />

            {/* Աղյուսակ 2: Սակագներ օտարերկրյա քաղաքացիների համար */}
            <TariffTable
              title={t('footerPahatuperPage.foreignTableTitle')}
              rows={FOREIGN_PERIOD_ROWS}
              extraRows={EXTRA_FEE_ROWS}
              t={t}
            />

            {/* Նշում */}
            <div className="pt-2 text-xs text-gray-500">
              <p>
                <strong>{t('footerPahatuperPage.noteLabel')}</strong>{' '}
                {t('footerPahatuperPage.noteText')}
              </p>
            </div>
          </div>
        </div>

        {/* Տեղադրված են EvocaOnlineMobile և Footer բաղադրիչները */}
        <EvocaOnlineMobile />
      </div>

      <Footer />
    </div>
  );
}