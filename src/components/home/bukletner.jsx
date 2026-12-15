import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';
import EvocaOnlineMobile from './evocaonlinemobile';

const BOOKLETS = [
  {
    id: 1,
    titleKey: 'items.parkingLoan',
    image:
      'https://www.evoca.am/file_manager/Booklets/Images/Car%20Parking_Web_Visual.png',
    pdfUrl: 'https://www.evoca.am/file_manager/parking%20loan.pdf',
  },
  {
    id: 2,
    titleKey: 'items.carLoan',
    image:
      'https://www.evoca.am/file_manager/Booklets/Images/%D4%B1%D5%BE%D5%BF%D5%B8%D5%B5%D5%B6%D5%A1%D5%B5%D5%AB-%D5%B1%D5%A5%D5%BC%D6%84%D5%A2%D5%A5%D6%87%D5%B4%D5%A1%D5%B6-%D5%B6%D5%BA%D5%A1%D5%B5%D5%AF%D5%B8%D5%BE-%D5%BE%D5%A1%D6%87%D5%AF.png',
    pdfUrl: 'https://www.evoca.am/file_manager/Booklets/car-loan_Booklet.pdf',
  },
  {
    id: 3,
    titleKey: 'items.propertySecuredLoans',
    image:
      'https://www.evoca.am/file_manager/Booklets/2026/%D4%B1%D5%86%D5%87%D4%B1%D5%90%D4%BA-%D4%B5%D5%8E-%D5%87%D4%B1%D5%90%D4%BF%D4%B1%D4%BF%D4%B1%D5%86-%D4%B3%D5%88%D5%92%D5%85%D5%94%D4%BB-%D4%B3%D5%90%D4%B1%D5%8E%D5%88%D5%8E-%D5%8E%D4%B1%D5%90%D4%BF%D4%B5%D5%99.png',
    pdfUrl:
      'https://www.evoca.am/file_manager/Booklets/2026/%D4%B1%D5%B6%D5%B7%D5%A5%D6%87%D5%AA%20%D6%87%20%D5%B7%D5%A1%D6%87%D5%AA%D5%A1%20%D5%A3%D5%B8%D6%87%D5%B5%D6%85%D5%A1%20%D5%A3%D5%87%D5%A1%20%D5%BE%D5%A1%D6%87%D5%B5%D6%8F.pdf',
  },
  {
    id: 4,
    titleKey: 'items.mortgageLoans',
    image:
      'https://www.evoca.am/file_manager/Booklets/Images/5-mortgage-loans.jpg',
    pdfUrl:
      'https://www.evoca.am/file_manager/Booklets/2024/%D5%80%D5%B8%D5%A9%D5%A5%D5%87%D5%A1%D5%BA%D5%A5%D5%AB%D5%B6-%D5%BE%D5%A1%D6%87%D5%B5%D6%8F-04.10.24.pdf',
  },
  {
    id: 5,
    titleKey: 'items.businessLoans',
    image:
      'https://www.evoca.am/file_manager/Booklets/Images/6-business-loans.jpg',
    pdfUrl:
      'https://www.evoca.am/file_manager/Booklets/%D4%B2%D5%AB%D5%A6%D5%B6%D5%A5%D5%BD-%D5%8E%D5%A1%D6%87%D5%AF%D5%B5%D6%87-19-08-2022%20.pdf',
  },
  {
    id: 6,
    titleKey: 'items.goldSecuredLoans',
    image:
      'https://www.evoca.am/file_manager/Booklets/Images/10-gold-secured-loans.jpg',
    pdfUrl:
      'https://www.evoca.am/file_manager/Booklets/%D5%88%D5%BD%D5%AF%D5%B8%D6%87%20%D5%A3%D5%87%D5%A1%20%D5%BE%D5%A1%D6%87%D5%B5%D6%8F.pdf',
  },
  {
    id: 7,
    titleKey: 'items.safeDepositBoxes',
    image:
      'https://www.evoca.am/file_manager/Booklets/Images/11-safe-deposit-boxes.jpg',
    pdfUrl:
      'https://www.evoca.am/file_manager/Booklets/%D5%8A%D5%A1%D5%B5%D5%B8%D6%87%D6%8F%D5%A5%D6%8F19-08-2022.pdf',
  },
  {
    id: 8,
    titleKey: 'items.factoring',
    image:
      'https://www.evoca.am/file_manager/Booklets/Images/12-factoring.jpg',
    pdfUrl:
      'https://www.evoca.am/file_manager/Booklets/2026/%D6%86%D5%A1%D5%AF%D5%B4%D5%B8%D6%87%D5%B1%D5%AB%D5%B6%D5%B1.pdf',
  },
];

export default function Bukletner() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Բովանդակության գլխավոր կոնտեյներ */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-10 text-left">
          {/* Հացի փշրանքներ (Breadcrumbs) */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span aria-hidden="true">🏠</span> {'> '}{' '}
            <span className="text-gray-700 font-medium">
              {t('bukletnerPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-8 md:mb-10">
            {t('bukletnerPage.pageTitle')}
          </h1>

          {/* Բուկլետների քարտերի ցանց */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {BOOKLETS.map((item) => {
              const title = t(`bukletnerPage.${item.titleKey}`);
              return (
                <a
                  key={item.id}
                  href={item.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-[#6400dc] transition-all group flex flex-col justify-between"
                >
                  <div className="p-6 bg-gray-50 flex items-center justify-center h-56 sm:h-64">
                    <img
                      src={item.image}
                      alt={title}
                      className="max-h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-neutral-900 group-hover:text-[#6400dc] transition-colors">
                      {title}
                    </h3>
                    <span className="text-xs sm:text-sm font-semibold text-[#6400dc] whitespace-nowrap flex items-center gap-1 shrink-0">
                      {t('bukletnerPage.pdfLabel')} ⬇
                    </span>
                  </div>
                </a>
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