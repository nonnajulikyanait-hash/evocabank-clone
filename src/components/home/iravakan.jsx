import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const LAWS_META = [
  { id: 'cb-law', key: 'l1' },
  { id: 'civ-code', key: 'l2' },
  { id: 'bank-law', key: 'l3' },
  { id: 'bankruptcy-law', key: 'l4' },
  { id: 'secret-law', key: 'l5' },
  { id: 'deposits-law', key: 'l6' },
  { id: 'credit-law', key: 'l7' },
  { id: 'inv-deposits-law', key: 'l8' },
  { id: 'mortgage-law', key: 'l9' },
  { id: 'privacy-law', key: 'l10' },
];

const REGULATIONS_META = [
  { id: 'reg-1', key: 'r1', isLink: true },
  { id: 'reg-2', key: 'r2', isLink: true },
  { id: 'reg-3', key: 'r3', isLink: true },
  { id: 'reg-4', key: 'r4', isLink: true },
  { id: 'reg-7', key: 'r5', isLink: true },
  { id: 'reg-8-1', key: 'r6', isLink: true },
  { id: 'reg-8-2', key: 'r7', isLink: true },
  { id: 'reg-8-3', key: 'r8', isLink: true },
  { id: 'reg-8-4', key: 'r9', isLink: true },
  { id: 'reg-8-5', key: 'r10', isLink: true },
  { id: 'reg-8-6', key: 'r11', isLink: true },
  { id: 'reg-8-7', key: 'r12', isLink: true },
  { id: 'reg-9', key: 'r13', isLink: true },
  { id: 'reg-11-1', key: 'r14', isLink: true },
  { id: 'reg-20', key: 'r15', isLink: true },
  { id: 'reg-20-1', key: 'r16', isLink: true },
  { id: 'reg-20-2', key: 'r17', isLink: true },
  { id: 'reg-20-3', key: 'r18', isLink: true },
  { id: 'reg-20-4', key: 'r19', isLink: true },
  { id: 'reg-loans-class', key: 'r20', isLink: false },
  { id: 'reg-188', key: 'r21', isLink: false },
  { id: 'reg-205-n', key: 'r22', isLink: false },
];

export default function Iravakan() {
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
              {t('legalActsPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-8 md:mb-10">
            {t('legalActsPage.pageTitle')}
          </h1>

          {/* 1. Օրենքներ բաժին */}
          <div className="mb-10 md:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-4 sm:mb-6 border-b border-gray-100 pb-3">
              {t('legalActsPage.lawsTitle')}
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6400dc] font-medium">
              {LAWS_META.map((law) => (
                <li key={law.id}>
                  <a href={`#${law.id}`} className="hover:underline">
                    {t(`legalActsPage.laws.${law.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Կանոնակարգեր և այլ իրավական ակտեր */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-4 sm:mb-6 border-b border-gray-100 pb-3">
              {t('legalActsPage.regulationsTitle')}
            </h2>
            <ol className="space-y-4 text-xs sm:text-sm text-neutral-700 list-decimal pl-5">
              {REGULATIONS_META.map((reg) => (
                <li key={reg.id} id={reg.isLink ? undefined : reg.id}>
                  {reg.isLink ? (
                    <a
                      href={`#${reg.id}`}
                      className="text-[#6400dc] hover:underline font-medium"
                    >
                      {t(`legalActsPage.regulations.${reg.key}`)}
                    </a>
                  ) : (
                    <span>{t(`legalActsPage.regulations.${reg.key}`)}</span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}