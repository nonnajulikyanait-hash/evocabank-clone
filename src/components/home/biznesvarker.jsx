import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function BiznesVarker() {
  const { t } = useTranslation();
  const [selectedLoan, setSelectedLoan] = useState(null);

  const loans = [
    {
      id: 1,
      image: 'https://www.evoca.am/images-cache/loans/1/17721008940374/415x261.png',
      title: t('businessLoansPage.loans.l1.title'),
      description: t('businessLoansPage.loans.l1.desc'),
      details: [
        { label: t('businessLoansPage.labels.term'), value: t('businessLoansPage.loans.l1.d1') },
        { label: t('businessLoansPage.labels.limitOrEq'), value: t('businessLoansPage.loans.l1.d2') },
        { label: t('businessLoansPage.labels.annualRate'), value: t('businessLoansPage.loans.l1.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l1.full'),
    },
    {
      id: 2,
      image: 'https://www.evoca.am/images-cache/loans/1/17749381045652/415x261.png',
      title: t('businessLoansPage.loans.l2.title'),
      description: t('businessLoansPage.loans.l2.desc'),
      details: [
        { label: t('businessLoansPage.labels.term'), value: t('businessLoansPage.loans.l2.d1') },
        { label: t('businessLoansPage.labels.limitOrEq'), value: t('businessLoansPage.loans.l2.d2') },
        { label: t('businessLoansPage.labels.subsidyRate'), value: t('businessLoansPage.loans.l2.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l2.full'),
    },
    {
      id: 3,
      image: 'https://www.evoca.am/images-cache/loans/1/17822121684763/415x261.png',
      title: t('businessLoansPage.loans.l3.title'),
      description: t('businessLoansPage.loans.l3.desc'),
      details: [
        { label: t('businessLoansPage.labels.term'), value: t('businessLoansPage.loans.l3.d1') },
        { label: t('businessLoansPage.labels.amount'), value: t('businessLoansPage.loans.l3.d2') },
        { label: t('businessLoansPage.labels.annualNominalRate'), value: t('businessLoansPage.loans.l3.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l3.full'),
    },
    {
      id: 4,
      image: 'https://www.evoca.am/images-cache/loans/1/17848707149538/415x261.png',
      title: t('businessLoansPage.loans.l4.title'),
      description: t('businessLoansPage.loans.l4.desc'),
      details: [
        { label: t('businessLoansPage.labels.collateral'), value: t('businessLoansPage.loans.l4.d1') },
        { label: t('businessLoansPage.labels.speed'), value: t('businessLoansPage.loans.l4.d2') },
      ],
      fullInfo: t('businessLoansPage.loans.l4.full'),
    },
    {
      id: 5,
      image: 'https://www.evoca.am/images-cache/loans/1/16148637167789/415x261.jpg',
      title: t('businessLoansPage.loans.l5.title'),
      description: t('businessLoansPage.loans.l5.desc'),
      details: [
        { label: t('businessLoansPage.labels.limit'), value: t('businessLoansPage.loans.l5.d1') },
        { label: t('businessLoansPage.labels.repaymentTerm'), value: t('businessLoansPage.loans.l5.d2') },
        { label: t('businessLoansPage.labels.rate'), value: t('businessLoansPage.loans.l5.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l5.full'),
    },
    {
      id: 6,
      image: 'https://www.evoca.am/images-cache/loans/1/1614870243661/415x261.jpg',
      title: t('businessLoansPage.loans.l6.title'),
      description: t('businessLoansPage.loans.l6.desc'),
      details: [
        { label: t('businessLoansPage.labels.limit'), value: t('businessLoansPage.loans.l6.d1') },
        { label: t('businessLoansPage.labels.repaymentTerm'), value: t('businessLoansPage.loans.l6.d2') },
        { label: t('businessLoansPage.labels.rate'), value: t('businessLoansPage.loans.l6.d3') },
        { label: t('businessLoansPage.labels.gracePeriod'), value: t('businessLoansPage.loans.l6.d4') },
      ],
      fullInfo: t('businessLoansPage.loans.l6.full'),
    },
    {
      id: 7,
      image: 'https://www.evoca.am/images-cache/loans/1/16148681592638/415x261.jpg',
      title: t('businessLoansPage.loans.l7.title'),
      description: t('businessLoansPage.loans.l7.desc'),
      details: [
        { label: t('businessLoansPage.labels.limit'), value: t('businessLoansPage.loans.l7.d1') },
        { label: t('businessLoansPage.labels.repaymentTerm'), value: t('businessLoansPage.loans.l7.d2') },
        { label: t('businessLoansPage.labels.rate'), value: t('businessLoansPage.loans.l7.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l7.full'),
    },
    {
      id: 8,
      image: 'https://www.evoca.am/images-cache/loans/1/16142658362638/415x261.jpg',
      title: t('businessLoansPage.loans.l8.title'),
      description: t('businessLoansPage.loans.l8.desc'),
      details: [
        { label: t('businessLoansPage.labels.depositLimit'), value: t('businessLoansPage.loans.l8.d1') },
        { label: t('businessLoansPage.labels.bondLimit'), value: t('businessLoansPage.loans.l8.d2') },
      ],
      fullInfo: t('businessLoansPage.loans.l8.full'),
    },
    {
      id: 9,
      image: 'https://www.evoca.am/images-cache/loans/1/16148706367372/415x261.jpg',
      title: t('businessLoansPage.loans.l9.title'),
      description: t('businessLoansPage.loans.l9.desc'),
      details: [
        { label: t('businessLoansPage.labels.unsecuredLimit'), value: t('businessLoansPage.loans.l9.d1') },
        { label: t('businessLoansPage.labels.rateReec'), value: t('businessLoansPage.loans.l9.d2') },
        { label: t('businessLoansPage.labels.rateEec'), value: t('businessLoansPage.loans.l9.d3') },
        { label: t('businessLoansPage.labels.repaymentTerm'), value: t('businessLoansPage.loans.l9.d4') },
      ],
      fullInfo: t('businessLoansPage.loans.l9.full'),
    },
    {
      id: 10,
      image: 'https://www.evoca.am/images-cache/loans/1/1614869229831/415x261.jpg',
      title: t('businessLoansPage.loans.l10.title'),
      description: t('businessLoansPage.loans.l10.desc'),
      details: [
        { label: t('businessLoansPage.labels.limit'), value: t('businessLoansPage.loans.l10.d1') },
        { label: t('businessLoansPage.labels.repaymentTerm'), value: t('businessLoansPage.loans.l10.d2') },
        { label: t('businessLoansPage.labels.rate'), value: t('businessLoansPage.loans.l10.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l10.full'),
    },
    {
      id: 11,
      image: 'https://www.evoca.am/images-cache/loans/1/16148678149192/415x261.jpg',
      title: t('businessLoansPage.loans.l11.title'),
      description: t('businessLoansPage.loans.l11.desc'),
      details: [
        { label: t('businessLoansPage.labels.maxLimit'), value: t('businessLoansPage.loans.l11.d1') },
        { label: t('businessLoansPage.labels.repaymentTerm'), value: t('businessLoansPage.loans.l11.d2') },
        { label: t('businessLoansPage.labels.rate'), value: t('businessLoansPage.loans.l11.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l11.full'),
    },
    {
      id: 12,
      image: 'https://www.evoca.am/images-cache/loans/1/16148665659945/415x261.jpg',
      title: t('businessLoansPage.loans.l12.title'),
      description: t('businessLoansPage.loans.l12.desc'),
      details: [
        { label: t('businessLoansPage.labels.limit'), value: t('businessLoansPage.loans.l12.d1') },
        { label: t('businessLoansPage.labels.repaymentTerm'), value: t('businessLoansPage.loans.l12.d2') },
        { label: t('businessLoansPage.labels.rate'), value: t('businessLoansPage.loans.l12.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l12.full'),
    },
    {
      id: 13,
      image: 'https://www.evoca.am/images-cache/loans/1/16148696068365/415x261.jpg',
      title: t('businessLoansPage.loans.l13.title'),
      description: t('businessLoansPage.loans.l13.desc'),
      details: [
        { label: t('businessLoansPage.labels.limit'), value: t('businessLoansPage.loans.l13.d1') },
        { label: t('businessLoansPage.labels.repaymentTerm'), value: t('businessLoansPage.loans.l13.d2') },
        { label: t('businessLoansPage.labels.rateSubsidy'), value: t('businessLoansPage.loans.l13.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l13.full'),
    },
    {
      id: 14,
      image: 'https://www.evoca.am/images-cache/loans/1/16394873850552/415x261.png',
      title: t('businessLoansPage.loans.l14.title'),
      description: t('businessLoansPage.loans.l14.desc'),
      details: [
        { label: t('businessLoansPage.labels.limit'), value: t('businessLoansPage.loans.l14.d1') },
        { label: t('businessLoansPage.labels.repaymentTerm'), value: t('businessLoansPage.loans.l14.d2') },
        { label: t('businessLoansPage.labels.rate'), value: t('businessLoansPage.loans.l14.d3') },
      ],
      fullInfo: t('businessLoansPage.loans.l14.full'),
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('businessLoansPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('businessLoansPage.breadcrumb.loans')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('businessLoansPage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-8 md:mb-10">
            {t('businessLoansPage.title')}
          </h1>

          {/* Loans List */}
          <div className="space-y-8 md:space-y-12">
            {loans.map((loan) => (
              <div
                key={loan.id}
                className="bg-white border border-gray-100 rounded-2xl sm:rounded-[28px] p-5 sm:p-6 md:p-8 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 hover:shadow-md transition"
              >
                {/* Left side: Image */}
                <div className="lg:w-1/3 flex justify-center bg-gray-50 rounded-2xl p-4 w-full">
                  <img
                    src={loan.image}
                    alt={loan.title}
                    className="max-h-48 sm:max-h-56 object-contain rounded-xl"
                  />
                </div>

                {/* Right side: Info */}
                <div className="lg:w-2/3 space-y-4 w-full">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-neutral-900">
                    {loan.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {loan.description}
                  </p>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 py-4 border-t border-b border-gray-100">
                    {loan.details.map((det, idx) => (
                      <div key={idx}>
                        <div className="text-xs sm:text-sm md:text-lg font-black text-[#6400dc]">
                          {det.value}
                        </div>
                        <div className="text-[11px] text-gray-500 mt-0.5">
                          {det.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Details Button */}
                  <div>
                    <button
                      onClick={() => setSelectedLoan(loan)}
                      className="bg-purple-50 hover:bg-[#6400dc] hover:text-white text-[#6400dc] text-xs font-bold px-6 py-2.5 rounded-xl transition cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>{t('businessLoansPage.moreDetails')}</span>
                      <span>›</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Detail Modal */}
      {selectedLoan && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl space-y-6 text-left max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedLoan(null)}
              className="absolute right-4 top-4 text-gray-400 hover:text-black text-lg cursor-pointer font-bold"
            >
              ✕
            </button>
            <div className="flex justify-center bg-gray-50 p-4 rounded-2xl">
              <img
                src={selectedLoan.image}
                alt={selectedLoan.title}
                className="h-36 sm:h-40 object-contain"
              />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-neutral-900">{selectedLoan.title}</h2>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{selectedLoan.fullInfo}</p>

            <div className="space-y-2 bg-purple-50 p-4 rounded-2xl">
              <h4 className="text-xs font-bold text-[#6400dc]">{t('businessLoansPage.mainTerms')}</h4>
              {selectedLoan.details.map((d, i) => (
                <div key={i} className="text-xs flex justify-between gap-4">
                  <span className="text-gray-600">{d.label}:</span>
                  <span className="font-bold text-neutral-900 text-right">{d.value}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedLoan(null)}
                className="bg-[#6400dc] text-white font-bold px-6 py-2 rounded-xl text-xs transition cursor-pointer"
              >
                {t('businessLoansPage.close')}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}