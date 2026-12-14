import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const FINANCIAL_REPORT_GROUPS = [
  {
    year: '2026',
    items: [
      { kind: 'quarter', q: 1, year: '2026', url: 'https://www.evoca.am/files/financial_indicators/1/17772985879128.pdf' },
      { kind: 'quarter', q: 2, year: '2026', url: 'https://www.evoca.am/files/financial_indicators/1/17845698585063.pdf' },
      { kind: 'quarter', q: 3, year: '2026', url: 'https://www.evoca.am/files/financial_indicators/1/17925024759035.pdf' },
    ],
  },
  {
    year: '2025',
    items: [
      { kind: 'quarter', q: 1, year: '2025', url: 'https://www.evoca.am/files/financial_indicators/1/17452977348942.pdf' },
      { kind: 'quarter', q: 2, year: '2025', url: 'https://www.evoca.am/files/financial_indicators/1/17531169411087.pdf' },
      { kind: 'quarter', q: 3, year: '2025', url: 'https://www.evoca.am/files/financial_indicators/1/1760978850237.pdf' },
      { kind: 'quarter', q: 4, year: '2025', url: 'https://www.evoca.am/files/financial_indicators/1/17710070801957.pdf' },
    ],
  },
  {
    year: '2024',
    items: [
      { kind: 'quarter', q: 1, year: '2024', url: 'https://www.evoca.am/files/financial_indicators/1/17143979754635.pdf' },
      { kind: 'quarter', q: 2, year: '2024', url: 'https://www.evoca.am/files/financial_indicators/1/1721811290941.pdf' },
      { kind: 'quarter', q: 3, year: '2024', url: 'https://www.evoca.am/files/financial_indicators/1/17295285064899.pdf' },
      { kind: 'quarter', q: 4, year: '2024', url: 'https://www.evoca.am/files/financial_indicators/1/17374471571496.pdf' },
    ],
  },
  {
    year: '2023',
    items: [
      { kind: 'quarter', q: 1, year: '2023', url: 'https://www.evoca.am/files/financial_indicators/1/16895961054026.pdf' },
      { kind: 'quarter', q: 2, year: '2023', url: 'https://www.evoca.am/files/financial_indicators/1/16898539869225.pdf' },
      { kind: 'quarter', q: 3, year: '2023', url: 'https://www.evoca.am/files/financial_indicators/1/17036006082447.pdf' },
      { kind: 'quarter', q: 4, year: '2023', url: 'https://www.evoca.am/files/financial_indicators/1/17060119385429.pdf' },
    ],
  },
  {
    year: '2022',
    items: [
      { kind: 'quarter', q: 1, year: '2022', url: 'https://www.evoca.am/files/financial_indicators/1/16504532392049.pdf' },
      { kind: 'quarter', q: 2, year: '2022', url: 'https://www.evoca.am/files/financial_indicators/1/16583151562442.pdf' },
      { kind: 'quarter', q: 3, year: '2022', url: 'https://www.evoca.am/files/financial_indicators/1/16662555236032.pdf' },
      { kind: 'quarter', q: 4, year: '2022', url: 'https://www.evoca.am/files/financial_indicators/1/1674210538693.pdf' },
    ],
  },
  {
    year: '2021',
    items: [
      { kind: 'quarter', q: 1, year: '2021', url: 'https://www.evoca.am/files/financial_indicators/1/16200356945157.pdf' },
      { kind: 'quarter', q: 2, year: '2021', url: 'https://www.evoca.am/files/financial_indicators/1/16273834848155.pdf' },
      { kind: 'quarter', q: 3, year: '2021', url: 'https://www.evoca.am/files/financial_indicators/1/16347293224528.pdf' },
      { kind: 'quarter', q: 4, year: '2021', url: 'https://www.evoca.am/files/financial_indicators/1/16426844012099.pdf' },
    ],
  },
  {
    year: '2020',
    items: [
      { kind: 'quarter', q: 1, year: '2020', url: 'https://www.evoca.am/files/financial_indicators/1/16153988124297.pdf' },
      { kind: 'quarter', q: 2, year: '2020', url: 'https://www.evoca.am/files/financial_indicators/1/1615398812432.pdf' },
      { kind: 'quarter', q: 3, year: '2020', url: 'https://www.evoca.am/files/financial_indicators/1/16153988124323.pdf' },
      { kind: 'quarter', q: 4, year: '2020', url: 'https://www.evoca.am/files/financial_indicators/1/16153988124328.pdf' },
    ],
  },
  {
    year: '2019',
    items: [
      { kind: 'quarter', q: 1, year: '2019', url: 'https://www.evoca.am/files/financial_indicators/1/1615399356215.pdf' },
      { kind: 'quarter', q: 2, year: '2019', url: 'https://www.evoca.am/files/financial_indicators/1/16153993562156.pdf' },
      { kind: 'quarter', q: 3, year: '2019', url: 'https://www.evoca.am/files/financial_indicators/1/16153993562193.pdf' },
      { kind: 'quarter', q: 4, year: '2019', url: 'https://www.evoca.am/files/financial_indicators/1/16153993562197.pdf' },
    ],
  },
  {
    year: '2018',
    items: [
      { kind: 'quarter', q: 1, year: '2018', url: 'https://www.evoca.am/files/financial_indicators/1/16154007342162.pdf' },
      { kind: 'quarter', q: 2, year: '2018', url: 'https://www.evoca.am/files/financial_indicators/1/16154537743463.pdf' },
      { kind: 'quarter', q: 3, year: '2018', url: 'https://www.evoca.am/files/financial_indicators/1/16154537743469.pdf' },
      { kind: 'quarter', q: 4, year: '2018', url: 'https://www.evoca.am/files/financial_indicators/1/16154537743472.pdf' },
    ],
  },
  {
    year: '2017',
    items: [
      { kind: 'quarter', q: 1, year: '2017', url: 'https://www.evoca.am/files/financial_indicators/1/16154587383638.pdf' },
      { kind: 'quarter', q: 2, year: '2017', url: 'https://www.evoca.am/files/financial_indicators/1/16154587383642.pdf' },
      { kind: 'quarter', q: 3, year: '2017', url: 'https://www.evoca.am/files/financial_indicators/1/16154587383646.pdf' },
      { kind: 'quarter', q: 4, year: '2017', url: 'https://www.evoca.am/files/financial_indicators/1/1615458738365.pdf' },
    ],
  },
  {
    year: '2016',
    items: [
      { kind: 'quarter', q: 1, year: '2016', url: 'https://www.evoca.am/files/financial_indicators/1/16154609529116.pdf' },
      { kind: 'quarter', q: 2, year: '2016', url: 'https://www.evoca.am/files/financial_indicators/1/1615460952912.pdf' },
      { kind: 'quarter', q: 3, year: '2016', url: 'https://www.evoca.am/files/financial_indicators/1/1615460952916.pdf' },
      { kind: 'quarter', q: 4, year: '2016', url: 'https://www.evoca.am/files/financial_indicators/1/16154609529164.pdf' },
      { kind: 'annual', year: '2016', url: '#' },
    ],
  },
  {
    year: '2015',
    items: [
      { kind: 'quarter', q: 1, year: '2015', url: 'https://www.evoca.am/files/financial_indicators/1/16154632216899.pdf' },
      { kind: 'quarter', q: 2, year: '2015', url: 'https://www.evoca.am/files/financial_indicators/1/1615463221692.pdf' },
      { kind: 'quarter', q: 3, year: '2015', url: 'https://www.evoca.am/files/financial_indicators/1/16154632216923.pdf' },
      { kind: 'quarter', q: 4, year: '2015', url: 'https://www.evoca.am/files/financial_indicators/1/16154632216967.pdf' },
      { kind: 'annual', year: '2015', url: '#' },
    ],
  },
  {
    year: '2014',
    items: [
      { kind: 'quarter', q: 1, year: '2014', url: 'https://www.evoca.am/files/financial_indicators/1/16156322886074.pdf' },
      { kind: 'quarter', q: 2, year: '2014', url: 'https://www.evoca.am/files/financial_indicators/1/16156322886078.pdf' },
      { kind: 'quarter', q: 3, year: '2014', url: 'https://www.evoca.am/files/financial_indicators/1/16156322886082.pdf' },
      { kind: 'quarter', q: 4, year: '2014', url: 'https://www.evoca.am/files/financial_indicators/1/16156322886086.pdf' },
      { kind: 'annual', year: '2014', url: '#' },
    ],
  },
  {
    year: '2013',
    items: [
      { kind: 'quarter', q: 1, year: '2013', url: 'https://www.evoca.am/files/financial_indicators/1/1615653922582.pdf' },
      { kind: 'quarter', q: 2, year: '2013', url: 'https://www.evoca.am/files/financial_indicators/1/16156539225824.pdf' },
      { kind: 'quarter', q: 3, year: '2013', url: 'https://www.evoca.am/files/financial_indicators/1/16156539225828.pdf' },
      { kind: 'quarter', q: 4, year: '2013', url: 'https://www.evoca.am/files/financial_indicators/1/16156539225832.pdf' },
      { kind: 'annual', year: '2013', url: '#' },
    ],
  },
  {
    year: '2012',
    items: [
      { kind: 'quarter', q: 1, year: '2012', url: 'https://www.evoca.am/files/financial_indicators/1/16156541266361.pdf' },
      { kind: 'quarter', q: 2, year: '2012', url: 'https://www.evoca.am/files/financial_indicators/1/16156541266385.pdf' },
      { kind: 'quarter', q: 3, year: '2012', url: 'https://www.evoca.am/files/financial_indicators/1/16156541266389.pdf' },
      { kind: 'quarter', q: 4, year: '2012', url: 'https://www.evoca.am/files/financial_indicators/1/16156541266392.pdf' },
      { kind: 'annual', year: '2012', url: '#' },
    ],
  },
  {
    year: '2011',
    items: [
      { kind: 'quarter', q: 1, year: '2011', url: 'https://www.evoca.am/files/financial_indicators/1/1615654361989.pdf' },
      { kind: 'quarter', q: 2, year: '2011', url: 'https://www.evoca.am/files/financial_indicators/1/16156543619923.pdf' },
      { kind: 'quarter', q: 3, year: '2011', url: 'https://www.evoca.am/files/financial_indicators/1/16156543619927.pdf' },
      { kind: 'quarter', q: 4, year: '2011', url: 'https://www.evoca.am/files/financial_indicators/1/1615654361993.pdf' },
      { kind: 'annual', year: '2011', url: '#' },
    ],
  },
  {
    year: '2010',
    items: [
      { kind: 'quarter', q: 1, year: '2010', url: 'https://www.evoca.am/files/financial_indicators/1/16156544963741.pdf' },
      { kind: 'quarter', q: 2, year: '2010', url: 'https://www.evoca.am/files/financial_indicators/1/16156544963745.pdf' },
      { kind: 'quarter', q: 3, year: '2010', url: 'https://www.evoca.am/files/financial_indicators/1/1615654496377.pdf' },
      { kind: 'quarter', q: 4, year: '2010', url: 'https://www.evoca.am/files/financial_indicators/1/16156544963773.pdf' },
      { kind: 'annual', year: '2010', url: '#' },
    ],
  },
];

export default function Finansakan() {
  const { t } = useTranslation();

  const financialReports = FINANCIAL_REPORT_GROUPS.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      title:
        item.kind === 'annual'
          ? t('financialStatementsPage.annualTitle', { year: item.year })
          : t('financialStatementsPage.quarterTitle', { q: item.q, year: item.year }),
    })),
  }));

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Reports Sub-header Purple Menu */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 text-xs font-semibold overflow-x-auto whitespace-nowrap">
            <Link
              to="/hashvetvutyunner"
              className="text-purple-200 hover:text-white transition cursor-pointer"
            >
              {t('navbarPage.megaMenu.aboutUs.auditConclusion')}
            </Link>
            <Link
              to="/finansakan"
              className="border-b-2 border-white pb-1 cursor-pointer font-black"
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
              {t('navbarPage.megaMenu.aboutUs.financialStatements')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 md:mb-8">
            {t('navbarPage.megaMenu.aboutUs.financialStatements')}
          </h1>

          {/* Financial Reports List */}
          <div className="space-y-8 md:space-y-10">
            {financialReports.map((group) => (
              <div key={group.year} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900">
                  {group.year}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {group.items.map((item) => (
                    <a
                      key={`${group.year}-${item.kind}-${item.q ?? 'annual'}`}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#f8f9fa] hover:bg-gray-100 border border-gray-100 rounded-2xl p-4 sm:p-5 flex items-center justify-between transition group shadow-xs"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#6400dc] flex items-center justify-center font-bold text-lg group-hover:bg-[#6400dc] group-hover:text-white transition shrink-0">
                          📄
                        </div>
                        <span className="text-neutral-800 font-bold text-xs sm:text-sm md:text-base group-hover:text-[#6400dc] transition truncate">
                          {item.title}
                        </span>
                      </div>
                      <span className="text-gray-400 group-hover:text-[#6400dc] text-sm font-bold shrink-0 ml-2">
                        ↓
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}