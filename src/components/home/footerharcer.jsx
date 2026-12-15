import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';
import EvocaOnlineMobile from './evocaonlinemobile';

const FAQ_KEYS = [
  'q1',
  'q2',
  'q3',
  'q4',
  'q5',
  'q6',
  'q7',
  'q8',
  'q9',
  'q10',
  'q11',
  'q12',
  'q13',
  'q14',
  'q15',
  'q16',
  'q17',
  'q18',
  'q19',
  'q20',
  'q21',
];

export default function FooterHarcer() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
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
              {t('footerHarcerPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('footerHarcerPage.pageTitle')}
          </h1>

          {/* Բաժնի ենթավերնագիր / Կատեգորիա */}
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-6 bg-[#6400dc] rounded-full" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold text-neutral-900">
              {t('footerHarcerPage.categoryTitle')}
            </h2>
          </div>

          {/* Հարցերի և պատասխանների ցանկ (Accordion) */}
          <div className="space-y-4">
            {FAQ_KEYS.map((faqKey, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faqKey}
                  className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between p-4 sm:p-5 bg-gray-50 hover:bg-gray-100 transition-colors text-left font-bold text-neutral-900 text-xs sm:text-sm md:text-base cursor-pointer"
                  >
                    <span>{t(`footerHarcerPage.faqs.${faqKey}.question`)}</span>
                    <span
                      aria-hidden="true"
                      className="text-[#6400dc] font-bold text-lg ml-4 transition-transform duration-200 shrink-0"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="p-4 sm:p-5 bg-white border-t border-gray-200 text-gray-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                      {t(`footerHarcerPage.faqs.${faqKey}.answer`)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Տեղադրված են EvocaOnlineMobile և Footer բաղադրիչները */}
        <EvocaOnlineMobile />
      </div>

      <Footer />
    </div>
  );
}