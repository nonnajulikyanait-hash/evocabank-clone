import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const DOCUMENTS_META = [
  {
    id: 1,
    key: 'complaintGuide',
    href: 'https://www.evoca.am/files/global_files/1/What-to-do-if-you-have-a-complaint.pdf',
  },
  {
    id: 2,
    key: 'generalBankingTerms',
    href: 'https://www.evoca.am/files/global_files/1/provision-terms-for-general-banking-services-arm.pdf',
  },
];

export default function Hxumner() {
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
              {t('cardholderLinksPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('cardholderLinksPage.pageTitle')}
          </h1>

          <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-4">
              {t('cardholderLinksPage.documentsTitle')}
            </h2>

            {/* Փաստաթղթերի ցանկ */}
            <div className="space-y-4">
              {DOCUMENTS_META.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-gray-50 border border-gray-200 rounded-xl hover:border-[#6400dc] transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl shrink-0" aria-hidden="true">
                      📄
                    </span>
                    <span className="font-semibold text-neutral-900 group-hover:text-[#6400dc] transition-colors">
                      {t(`cardholderLinksPage.documents.${doc.key}`)}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 group-hover:text-[#6400dc] font-medium sm:shrink-0 ml-7 sm:ml-0">
                    {t('cardholderLinksPage.downloadPdf')}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}