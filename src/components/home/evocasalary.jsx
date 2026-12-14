import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function EvocaSalary() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState({});

  const toggleFaq = (index) => {
    setOpenFaq((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const faqList = [
    {
      question: t('salaryPage.faq.q1'),
      answer: t('salaryPage.faq.a1'),
    },
    {
      question: t('salaryPage.faq.q2'),
      answer: t('salaryPage.faq.a2'),
    },
    {
      question: t('salaryPage.faq.q3'),
      answer: t('salaryPage.faq.a3'),
    },
    {
      question: t('salaryPage.faq.q4'),
      answer: t('salaryPage.faq.a4'),
    },
    {
      question: t('salaryPage.faq.q5'),
      answer: t('salaryPage.faq.a5'),
    },
    {
      question: t('salaryPage.faq.q6'),
      answer: t('salaryPage.faq.a6'),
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
            <span>{t('salaryPage.breadcrumb.individual')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('salaryPage.breadcrumb.salary')}</span>
          </div>

          {/* Banner Section */}
          <div className="bg-[#f5efff] rounded-2xl md:rounded-[32px] overflow-hidden p-6 sm:p-8 md:p-12 mb-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
            <div className="space-y-4 md:w-1/2">
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-neutral-900 leading-tight tracking-tight">
                {t('salaryPage.title')}
              </h1>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {t('salaryPage.bannerDesc')}
              </p>
            </div>
            <div className="md:w-1/2 flex justify-center w-full">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17738355890361/780x585.png"
                alt={t('salaryPage.breadcrumb.salary')}
                className="rounded-xl md:rounded-2xl max-h-64 md:max-h-80 object-cover shadow-md w-full max-w-md"
              />
            </div>
          </div>

          {/* Intro Text */}
          <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed mb-12">
            <p>{t('salaryPage.intro')}</p>

            {/* 1. Mastercard Gold */}
            <div className="bg-purple-50 p-5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl border border-purple-100 space-y-3">
              <h3 className="font-bold text-[#6400dc] text-sm sm:text-base md:text-lg">
                {t('salaryPage.cards.goldTitle')}
              </h3>
              <ul className="space-y-1.5 pl-4 list-disc">
                <li>{t('salaryPage.cards.gold1')}</li>
                <li>{t('salaryPage.cards.gold2')}</li>
                <li>{t('salaryPage.cards.gold3')}</li>
                <li>{t('salaryPage.cards.gold4')}</li>
              </ul>
            </div>

            {/* 2. Travel Card */}
            <div className="bg-purple-50 p-5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl border border-purple-100 space-y-3">
              <h3 className="font-bold text-[#6400dc] text-sm sm:text-base md:text-lg">
                {t('salaryPage.cards.travelTitle')}
              </h3>
              <ul className="space-y-1.5 pl-4 list-disc">
                <li>{t('salaryPage.cards.travel1')}</li>
                <li>{t('salaryPage.cards.travel2')}</li>
                <li>{t('salaryPage.cards.travel3')}</li>
                <li>{t('salaryPage.cards.travel4')}</li>
              </ul>
            </div>

            {/* 3. Benefits */}
            <div className="bg-purple-50 p-5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl border border-purple-100 space-y-3">
              <h3 className="font-bold text-[#6400dc] text-sm sm:text-base md:text-lg">
                {t('salaryPage.cards.benefitsTitle')}
              </h3>
              <p>{t('salaryPage.cards.benefitsDesc')}</p>
              <ul className="space-y-1.5 pl-4 list-disc">
                <li>{t('salaryPage.cards.benefit1')}</li>
                <li>{t('salaryPage.cards.benefit2')}</li>
                <li>{t('salaryPage.cards.benefit3')}</li>
              </ul>
            </div>

            {/* 4. Loans */}
            <div className="bg-purple-50 p-5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl border border-purple-100 space-y-4">
              <h3 className="font-bold text-[#6400dc] text-sm sm:text-base md:text-lg">
                {t('salaryPage.cards.loansTitle')}
              </h3>

              <div className="space-y-2">
                <p className="font-semibold text-gray-900">{t('salaryPage.loans.overdraftTitle')}</p>
                <ul className="pl-4 space-y-1 list-disc">
                  <li>{t('salaryPage.loans.overdraft1')}</li>
                  <li>{t('salaryPage.loans.overdraft2')}</li>
                  <li>{t('salaryPage.loans.overdraft3')}</li>
                </ul>
              </div>

              <div className="space-y-2 pt-2">
                <p className="font-semibold text-gray-900">{t('salaryPage.loans.autoTitle')}</p>
                <ul className="pl-4 space-y-1 list-disc">
                  <li>{t('salaryPage.loans.auto1')}</li>
                  <li>{t('salaryPage.loans.auto2')}</li>
                  <li>{t('salaryPage.loans.auto3')}</li>
                  <li>{t('salaryPage.loans.auto4')}</li>
                </ul>
              </div>

              <div className="space-y-2 pt-2">
                <p className="font-semibold text-gray-900">{t('salaryPage.loans.realEstateTitle')}</p>
                <ul className="pl-4 space-y-1 list-disc">
                  <li>{t('salaryPage.loans.realEstate1')}</li>
                  <li>{t('salaryPage.loans.realEstate2')}</li>
                  <li>{t('salaryPage.loans.realEstate3')}</li>
                </ul>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="space-y-6 mb-16">
            <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900">
              {t('salaryPage.faqTitle')}
            </h2>

            <div className="space-y-4">
              {faqList.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex justify-between items-center p-4 text-left font-bold text-neutral-800 hover:bg-purple-50 transition cursor-pointer text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-2 text-[#6400dc]">
                      <span>⌄</span> {faq.question}
                    </span>
                    <span className="text-xs text-gray-400 font-normal shrink-0 ml-2">
                      {openFaq[index] ? t('salaryPage.close') : t('salaryPage.open')}
                    </span>
                  </button>
                  {openFaq[index] && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 text-xs md:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <EvocaOnlineMobile />
        </main>
      </div>

      <Footer />
    </div>
  );
}