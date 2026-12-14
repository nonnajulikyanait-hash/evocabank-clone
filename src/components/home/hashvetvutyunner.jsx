import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const AUDIT_REPORT_FILES = [
  { year: '2025', url: 'https://www.evoca.am/files/audit_reports/1/17775646365838.pdf' },
  { year: '2024', url: 'https://www.evoca.am/files/audit_reports/1/17460197066703.pdf' },
  { year: '2023', url: 'https://www.evoca.am/files/audit_reports/1/17144781486073.pdf' },
  { year: '2022', url: 'https://www.evoca.am/files/audit_reports/1/16826787243136.pdf' },
  { year: '2021', url: 'https://www.evoca.am/files/audit_reports/1/16512155005326.pdf' },
  { year: '2020', url: 'https://www.evoca.am/files/audit_reports/1/1620035951602.pdf' },
  { year: '2019', url: 'https://www.evoca.am/files/audit_reports/1/16153934286757.pdf' },
  { year: '2018', url: 'https://www.evoca.am/files/audit_reports/1/16154514985097.pdf' },
  { year: '2017', url: 'https://www.evoca.am/files/audit_reports/1/16153954693007.pdf' },
  { year: '2016', url: 'https://www.evoca.am/files/audit_reports/1/16153956965747.pdf' },
  { year: '2015', url: 'https://www.evoca.am/files/audit_reports/1/16153959849486.pdf' },
  { year: '2014', url: 'https://www.evoca.am/files/audit_reports/1/16154526891234.pdf' },
  { year: '2013', url: 'https://www.evoca.am/files/audit_reports/1/16154527971472.pdf' },
  { year: '2012', url: 'https://www.evoca.am/files/audit_reports/1/16154528636623.pdf' },
  { year: '2011', url: 'https://www.evoca.am/files/audit_reports/1/16154529291183.pdf' },
  { year: '2010', url: 'https://www.evoca.am/files/audit_reports/1/16154529976312.pdf' },
  { year: '2009', url: 'https://www.evoca.am/files/audit_reports/1/16154530674905.pdf' },
  { year: '2008', url: 'https://www.evoca.am/files/audit_reports/1/16154531385322.pdf' },
  { year: '2007', url: 'https://www.evoca.am/files/audit_reports/1/16154532712077.pdf' },
  { year: '2006', url: 'https://www.evoca.am/files/audit_reports/1/1615453320825.pdf' },
];

export default function Hashvetvutyunner() {
  const { t } = useTranslation();

  const auditReports = AUDIT_REPORT_FILES.map((item) => ({
    ...item,
    title: t('auditReportsPage.reportTitle', { year: item.year }),
  }));

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Reports Sub-header Purple Menu */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 sm:gap-8 text-xs font-semibold overflow-x-auto whitespace-nowrap">
            <Link
              to="/hashvetvutyunner"
              className="border-b-2 border-white pb-1 cursor-pointer font-black"
            >
              {t('navbarPage.megaMenu.aboutUs.auditConclusion')}
            </Link>
            <Link
              to="/finansakan"
              className="text-purple-200 hover:text-white transition cursor-pointer"
            >
              {t('navbarPage.megaMenu.aboutUs.financialStatements')}
            </Link>
            <Link
              to="/nerdroxner"
              className="text-purple-200 hover:text-white transition cursor-pointer"
            >
              {t('navbarPage.megaMenu.aboutUs.forInvestors')}
            </Link>
            <Link
              to="/kisamyakayin"
              className="text-purple-200 hover:text-white transition cursor-pointer"
            >
              {t('navbarPage.megaMenu.aboutUs.semiAnnualReport')}
            </Link>
            <Link
              to="/mermasintarekan"
              className="text-purple-200 hover:text-white transition cursor-pointer"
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
              {t('navbarPage.megaMenu.aboutUs.auditConclusion')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 md:mb-8">
            {t('navbarPage.megaMenu.aboutUs.auditConclusion')}
          </h1>

          {/* Audit Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {auditReports.map((report) => (
              <div key={report.year} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900 mt-4 mb-2">
                  {report.year}
                </h2>
                <a
                  href={report.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#f8f9fa] hover:bg-gray-100 border border-gray-100 rounded-2xl p-4 sm:p-5 flex items-center justify-between transition group shadow-xs"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#6400dc] flex items-center justify-center font-bold text-lg group-hover:bg-[#6400dc] group-hover:text-white transition shrink-0">
                      📄
                    </div>
                    <span className="text-neutral-800 font-bold text-xs sm:text-sm md:text-base group-hover:text-[#6400dc] transition truncate">
                      {report.title}
                    </span>
                  </div>
                  <span className="text-gray-400 group-hover:text-[#6400dc] text-sm font-bold shrink-0 ml-2">
                    ↓
                  </span>
                </a>
              </div>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}