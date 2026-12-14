import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const ANNUAL_REPORT_FILES = [
  { id: '2021', year: '2021', url: 'https://www.evoca.am/files/global_files/1/16316811943203.pdf' },
  { id: '2020', year: '2020', url: 'https://www.evoca.am/files/global_files/1/16463095572524.pdf' },
  { id: '2022', year: '2022', url: 'https://www.evoca.am/files/global_files/1/16826828593213.pdf' },
  { id: '2023', year: '2023', url: 'https://www.evoca.am/files/global_files/1/2023-Annual-Report.pdf' },
  { id: '2024-1', year: '2024', url: 'https://www.evoca.am/files/global_files/1/2024-annual-report.pdf' },
  { id: '2024-2', year: '2024', url: 'https://www.evoca.am/files/global_files/1/annual-report-2024.pdf' },
  { id: '2025', year: '2025', url: 'https://www.evoca.am/files/global_files/1/Annual-report-2025.pdf' },
];

export default function MermasinTarekan() {
  const { t } = useTranslation();

  const annualReports = ANNUAL_REPORT_FILES.map((item) => ({
    ...item,
    title: t('annualReportsPage.reportTitle', { year: item.year }),
  }));

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Reports Sub-header Purple Menu */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 sm:gap-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <Link
              to="/hashvetvutyunner"
              className="text-purple-200 hover:text-white transition"
            >
              {t('navbarPage.megaMenu.aboutUs.auditConclusion')}
            </Link>
            <Link
              to="/finansakan"
              className="text-purple-200 hover:text-white transition"
            >
              {t('navbarPage.megaMenu.aboutUs.financialStatements')}
            </Link>
            <Link
              to="/nerdroxner"
              className="text-purple-200 hover:text-white transition"
            >
              {t('navbarPage.megaMenu.aboutUs.forInvestors')}
            </Link>
            <Link
              to="/kisamyakayin"
              className="text-purple-200 hover:text-white transition"
            >
              {t('navbarPage.megaMenu.aboutUs.semiAnnualReport')}
            </Link>
            <Link
              to="/mermasintarekan"
              className="border-b-2 border-white pb-1 cursor-pointer font-black"
            >
              {t('navbarPage.megaMenu.aboutUs.annualReport')}
            </Link>
          </div>
        </div>

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-8 md:space-y-12 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 flex items-center gap-2 flex-wrap">
            <Link to="/mer-masin" className="hover:text-[#6400dc]">
              {t('aboutUsPage.breadcrumb.aboutUs')}
            </Link>
            <span>/</span>
            <span>{t('navbarPage.mainNav.reports')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">
              {t('navbarPage.megaMenu.aboutUs.annualReport')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 md:mb-8">
            {t('navbarPage.megaMenu.aboutUs.annualReport')}
          </h1>

          <div className="space-y-6">
            <h2 className="text-lg sm:text-xl font-extrabold text-neutral-900">
              {t('semiAnnualPage.documentsHeading')}
            </h2>

            {/* Annual Reports List */}
            <div className="space-y-4">
              {annualReports.map((report) => (
                <a
                  key={report.id}
                  href={report.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#f8f9fa] hover:bg-gray-100 border border-gray-100 rounded-2xl p-4 sm:p-5 flex items-center justify-between transition group shadow-xs gap-4"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#6400dc] flex items-center justify-center font-bold text-lg group-hover:bg-[#6400dc] group-hover:text-white transition shrink-0">
                      📄
                    </div>
                    <span className="text-neutral-800 font-bold text-xs sm:text-sm md:text-base group-hover:text-[#6400dc] transition">
                      {report.title}
                    </span>
                  </div>
                  <span className="text-gray-400 group-hover:text-[#6400dc] text-sm font-bold shrink-0">
                    ↓
                  </span>
                </a>
              ))}
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}S