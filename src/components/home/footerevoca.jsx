import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';
import EvocaOnlineMobile from './evocaonlinemobile';

const VIEW_INFO_KEYS = ['i1', 'i2', 'i3', 'i4', 'i5', 'i6'];
const TRANSACTION_KEYS = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9'];
const ADDITIONAL_KEYS = ['a1', 'a2', 'a3'];
const ATTENTION_KEYS = ['n1', 'n2'];
const SECURITY_PARAGRAPH_KEYS = ['p1', 'p2', 'p3'];
const ACTIVATION_PARAGRAPH_KEYS = ['p1', 'p2', 'p3', 'p4'];

export default function Footerevoca() {
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Բովանդակության գլխավոր կոնտեյներ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12 text-left">
          {/* Հացի փշրանքներ (Breadcrumbs) */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span aria-hidden="true">🏠</span> {'> '}{' '}
            <span className="text-gray-700 font-medium">
              {t('footerEvocaPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('footerEvocaPage.pageTitle')}
          </h1>

          <div className="space-y-8 text-xs sm:text-sm text-gray-700 leading-relaxed">
            {/* Նկարագիրը և հնարավորությունները */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 mb-4">
                {t('footerEvocaPage.overview.title')}
              </h2>
              <p className="mb-4">{t('footerEvocaPage.overview.intro')}</p>

              <div className="space-y-4">
                <div>
                  <p className="font-bold text-neutral-900 mb-1">
                    {t('footerEvocaPage.overview.viewTitle')}
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-600">
                    {VIEW_INFO_KEYS.map((key) => (
                      <li key={key}>
                        {t(`footerEvocaPage.overview.viewItems.${key}`)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-neutral-900 mb-1">
                    {t('footerEvocaPage.overview.transactionsTitle')}
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-600">
                    {TRANSACTION_KEYS.map((key) => (
                      <li key={key}>
                        {t(`footerEvocaPage.overview.transactionItems.${key}`)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-neutral-900 mb-1">
                    {t('footerEvocaPage.overview.additionalTitle')}
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-600">
                    {ADDITIONAL_KEYS.map((key) => (
                      <li key={key}>
                        {t(`footerEvocaPage.overview.additionalItems.${key}`)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Ուշադրություն */}
            <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 sm:p-6 space-y-3">
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base">
                {t('footerEvocaPage.attention.title')}
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {ATTENTION_KEYS.map((key) => (
                  <li key={key}>
                    {t(`footerEvocaPage.attention.items.${key}`)}
                  </li>
                ))}
                <li>
                  {t('footerEvocaPage.attention.termsPrefix')}{' '}
                  <strong>{t('footerEvocaPage.attention.termsBold')}</strong>
                  {t('footerEvocaPage.attention.termsSuffix')}
                </li>
              </ul>
            </div>

            {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ */}
            <div className="pt-4">
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 mb-6">
                {t('footerEvocaPage.essentialInfo.title')}
              </h2>

              <div className="space-y-4">
                {/* Անվտանգությունը (Accordion) */}
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleSection('security')}
                    aria-expanded={openSection === 'security'}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors font-bold text-neutral-900 text-left text-xs sm:text-sm cursor-pointer"
                  >
                    <span>
                      {t('footerEvocaPage.essentialInfo.security.title')}
                    </span>
                    <span
                      aria-hidden="true"
                      className="transform transition-transform duration-200 text-xs"
                    >
                      {openSection === 'security' ? '▲' : '▼'}
                    </span>
                  </button>
                  {openSection === 'security' && (
                    <div className="p-4 space-y-3 text-gray-600 bg-white border-t border-gray-200 leading-relaxed">
                      {SECURITY_PARAGRAPH_KEYS.map((key) => (
                        <p key={key}>
                          {t(
                            `footerEvocaPage.essentialInfo.security.paragraphs.${key}`
                          )}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Ակտիվացման կարգը (Accordion) */}
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleSection('activation')}
                    aria-expanded={openSection === 'activation'}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors font-bold text-neutral-900 text-left text-xs sm:text-sm cursor-pointer"
                  >
                    <span>
                      {t('footerEvocaPage.essentialInfo.activation.title')}
                    </span>
                    <span
                      aria-hidden="true"
                      className="transform transition-transform duration-200 text-xs"
                    >
                      {openSection === 'activation' ? '▲' : '▼'}
                    </span>
                  </button>
                  {openSection === 'activation' && (
                    <div className="p-4 space-y-3 text-gray-600 bg-white border-t border-gray-200 leading-relaxed">
                      {ACTIVATION_PARAGRAPH_KEYS.map((key) => (
                        <p key={key}>
                          {t(
                            `footerEvocaPage.essentialInfo.activation.paragraphs.${key}`
                          )}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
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