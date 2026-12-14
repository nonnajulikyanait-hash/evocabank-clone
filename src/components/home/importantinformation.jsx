import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function ImportantInformation() {
  const { t } = useTranslation();

  const floatingRatesRows = [
    ["15/07/2019", "6.0%", "0.5%", "0.0%"],
    ["15/01/2020", "6.0%", "0.5%", "0.0%"],
    ["15/07/2020", "6.0%", "0.5%", "0.0%"],
    ["15/01/2021", "6.0%", "0.5%", "0.0%"],
    ["15/07/2021", "7.0%", "0.5%", "0.0%"],
    ["15/12/2021", "8.0%", "0.5%", "0.0%"],
    ["01/08/2022", "9.0%", "1.0%", "0.0%"],
    ["01/02/2023", "9.0%", "1.0%", "0.0%"],
    ["01/08/2023", "9.0%", "1.0%", "0.0%"],
    ["01/02/2024", "9.0%", "1.0%", "0.0%"],
    ["01/08/2024", "9.0%", "1.0%", "0.0%"],
    ["01/02/2025", "8.5%", "1.0%", "0.0%"],
    ["01/08/2025", "8.0%", "1.0%", "0.0%"],
    ["01/02/2026", "7.5%", "1.0%", "0.0%"],
    ["01/08/2026", "7%", "1.0%", "0.0%"]
  ];

  const insuranceRows = [
    [1, "importantInfo.tables.insurance.rows.r1.name", "importantInfo.tables.insurance.rows.r1.address", "+374 10 543134", "info@ingoarmenia.am"],
    [2, "importantInfo.tables.insurance.rows.r2.name", "importantInfo.tables.insurance.rows.r2.address", "+374 10 700 800", "info@efes.am"],
    [3, "importantInfo.tables.insurance.rows.r3.name", "importantInfo.tables.insurance.rows.r3.address", "+374 10 539457", "nairi@nairi-insurance.am"],
    [4, "importantInfo.tables.insurance.rows.r4.name", "importantInfo.tables.insurance.rows.r4.address", "+374 10 591010", "info@liga.am"],
    [5, "importantInfo.tables.insurance.rows.r5.name", "importantInfo.tables.insurance.rows.r5.address", "+374 60 580000", "info@silinsurance.am"],
    [6, "importantInfo.tables.insurance.rows.r6.name", "importantInfo.tables.insurance.rows.r6.address", "+374 11 560404", "info@armeniainsurance.am"],
    [7, "importantInfo.tables.insurance.rows.r7.name", "importantInfo.tables.insurance.rows.r7.address", "+374 60 505757", "info@regoinsurance.am"]
  ];

  const evaluatorRows = [
    [1, "importantInfo.tables.evaluators.rows.r1.name", "importantInfo.tables.evaluators.rows.r1.address", "+374 10 546490", "info@rvmconsult.am"],
    [2, "importantInfo.tables.evaluators.rows.r2.name", "importantInfo.tables.evaluators.rows.r2.address", "+374 10 547160", "buildup@rambler.ru"],
    [3, "importantInfo.tables.evaluators.rows.r3.name", "importantInfo.tables.evaluators.rows.r3.address", "+374 10 544882", "costconsult@mail.ru"],
    [4, "importantInfo.tables.evaluators.rows.r4.name", "importantInfo.tables.evaluators.rows.r4.address", "+374 10 588797", "vm-rp@mail.ru"],
    [5, "importantInfo.tables.evaluators.rows.r5.name", "importantInfo.tables.evaluators.rows.r5.address", "+374 10 506000", "finlaw@inbox.ru"],
    [6, "importantInfo.tables.evaluators.rows.r6.name", "importantInfo.tables.evaluators.rows.r6.address", "+374 10 542750", "info@olivergroup.am"],
    [7, "importantInfo.tables.evaluators.rows.r7.name", "importantInfo.tables.evaluators.rows.r7.address", "+374 41 042287", "apresyan.expert@mail.ru"]
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Purple Sub-header Bar with Active State */}
        <div className="bg-[#6400dc] text-white py-3 px-4 shadow-inner">
          <div className="max-w-7xl mx-auto flex items-center space-x-6 sm:space-x-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <Link to="/loans" className="opacity-80 hover:opacity-100 cursor-pointer">
              {t('importantInfo.subNav.loans')}
            </Link>
            <Link to="/credit-history-and-score" className="opacity-80 hover:opacity-100 cursor-pointer">
              {t('importantInfo.subNav.historyAndScore')}
            </Link>
            <Link to="/important-information" className="border-b-2 border-white pb-1 cursor-pointer font-black">
              {t('importantInfo.subNav.importantInfo')}
            </Link>
          </div>
        </div>

        {/* Breadcrumb & Main Content */}
        <main className="max-w-5xl mx-auto px-4 py-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-gray-600">🏠</Link> {'>'}{' '}
            <span>{t('importantInfo.breadcrumb.individual')}</span> {'>'}{' '}
            <Link to="/loans" className="hover:text-gray-600">{t('importantInfo.breadcrumb.loans')}</Link> {'>'}{' '}
            <span className="text-gray-700 font-medium">{t('importantInfo.breadcrumb.current')}</span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('importantInfo.title')}
          </h1>

          {/* Social Share Buttons */}
          <div className="flex gap-2 mb-8">
            <button className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs font-bold hover:bg-gray-200 cursor-pointer">
              f
            </button>
            <button className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs font-bold hover:bg-gray-200 cursor-pointer">
              in
            </button>
            <button className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs font-bold hover:bg-gray-200 cursor-pointer">
              O
            </button>
          </div>

          {/* Section 1: Ushadrutyun */}
          <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mb-6">
            {t('importantInfo.attentionTitle')}
          </h2>

          <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed mb-12">
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i1')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i2')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i3')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i4')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p className="font-bold">{t('importantInfo.attention.i5')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i6')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i7')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i8')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i9')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p className="font-bold text-red-600">{t('importantInfo.attention.i10')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i11')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i12')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i13')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p className="font-bold">{t('importantInfo.attention.i14')}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#6400dc] mt-2 shrink-0"></span>
              <p>{t('importantInfo.attention.i15')}</p>
            </div>
          </div>

          {/* Section 2: Credit History Info */}
          <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mb-4">
            {t('importantInfo.creditHistorySection.title')}
          </h2>
          <p className="text-xs sm:text-sm font-bold text-gray-800 mb-6">
            {t('importantInfo.creditHistorySection.subtitle')}
          </p>

          <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed mb-12">
            <div>
              <h3 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6400dc]"></span> {t('importantInfo.creditHistorySection.q1Title')}
              </h3>
              <p className="pl-4 text-gray-600 mb-2">{t('importantInfo.creditHistorySection.q1P1')}</p>
              <p className="pl-4 text-gray-600">{t('importantInfo.creditHistorySection.q1P2')}</p>
            </div>
            <div>
              <h3 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6400dc]"></span> {t('importantInfo.creditHistorySection.q2Title')}
              </h3>
              <p className="pl-4 text-gray-600">{t('importantInfo.creditHistorySection.q2P1')}</p>
            </div>
            <div>
              <h3 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6400dc]"></span> {t('importantInfo.creditHistorySection.q3Title')}
              </h3>
              <p className="pl-4 text-gray-600 mb-2">{t('importantInfo.creditHistorySection.q3P1')}</p>
            </div>
            <div>
              <h3 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6400dc]"></span> {t('importantInfo.creditHistorySection.q4Title')}
              </h3>
              <p className="pl-4 text-gray-600">{t('importantInfo.creditHistorySection.q4P1')}</p>
            </div>
            <div>
              <h3 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6400dc]"></span> {t('importantInfo.creditHistorySection.q5Title')}
              </h3>
              <p className="pl-4 text-gray-600">{t('importantInfo.creditHistorySection.q5P1')}</p>
            </div>
            <div>
              <h3 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6400dc]"></span> {t('importantInfo.creditHistorySection.q6Title')}
              </h3>
              <p className="pl-4 text-gray-600">{t('importantInfo.creditHistorySection.q6P1')}</p>
            </div>
            <div>
              <h3 className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6400dc]"></span> {t('importantInfo.creditHistorySection.q7Title')}
              </h3>
              <p className="pl-4 text-gray-600">{t('importantInfo.creditHistorySection.q7P1')}</p>
            </div>
          </div>

          {/* Section 3: Criteria */}
          <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mb-6">
            {t('importantInfo.criteria.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 text-xs sm:text-sm">
            <div>
              <h4 className="font-bold text-neutral-900 mb-3">{t('importantInfo.criteria.positiveTitle')}</h4>
              <ul className="space-y-2 text-gray-600 list-disc pl-5">
                <li>{t('importantInfo.criteria.pos1')}</li>
                <li>{t('importantInfo.criteria.pos2')}</li>
                <li>{t('importantInfo.criteria.pos3')}</li>
                <li>{t('importantInfo.criteria.pos4')}</li>
                <li>{t('importantInfo.criteria.pos5')}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-neutral-900 mb-3">{t('importantInfo.criteria.negativeTitle')}</h4>
              <ul className="space-y-2 text-gray-600 list-disc pl-5">
                <li>{t('importantInfo.criteria.neg1')}</li>
                <li>{t('importantInfo.criteria.neg2')}</li>
                <li>{t('importantInfo.criteria.neg3')}</li>
                <li>{t('importantInfo.criteria.neg4')}</li>
              </ul>
            </div>
          </div>

          {/* Section 4: State Fees */}
          <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mb-6">
            {t('importantInfo.fees.title')}
          </h2>
          <ul className="space-y-3 text-xs sm:text-sm text-gray-700 mb-12 list-disc pl-5">
            <li><strong>{t('importantInfo.fees.f1Label')}</strong> {t('importantInfo.fees.f1Val')}</li>
            <li><strong>{t('importantInfo.fees.f2Label')}</strong> {t('importantInfo.fees.f2Val')}</li>
            <li><strong>{t('importantInfo.fees.f3Label')}</strong> {t('importantInfo.fees.f3Val')}</li>
            <li><strong>{t('importantInfo.fees.f4Label')}</strong> {t('importantInfo.fees.f4Val')}</li>
          </ul>

          {/* Section 5: APR and Formulas */}
          <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mb-6">
            {t('importantInfo.apr.title')}
          </h2>
          <p className="text-xs sm:text-sm text-gray-700 mb-4">
            {t('importantInfo.apr.intro')}
          </p>
          <div className="mb-6 flex justify-center bg-gray-50 p-4 rounded-2xl overflow-x-auto">
            <img src="https://www.evoca.am/file_manager/formula-1.jpg" alt="Formula 1" className="max-w-full object-contain" />
          </div>
          <p className="text-xs sm:text-sm text-gray-700 mb-4">{t('importantInfo.apr.annuityIntro')}</p>
          <div className="mb-6 flex justify-center bg-gray-50 p-4 rounded-2xl overflow-x-auto">
            <img src="https://www.evoca.am/file_manager/formula-2.jpg" alt="Formula 2" className="max-w-full object-contain" />
          </div>
          <div className="mb-6 flex justify-center bg-gray-50 p-4 rounded-2xl overflow-x-auto">
            <img src="https://www.evoca.am/file_manager/formula-3.jpg" alt="Formula 3" className="max-w-full object-contain" />
          </div>
          <div className="mb-6 flex justify-center bg-gray-50 p-4 rounded-2xl overflow-x-auto">
            <img src="https://www.evoca.am/file_manager/formula-4.jpg" alt="Formula 4" className="max-w-full object-contain" />
          </div>
          <p className="text-xs sm:text-sm text-gray-700 mb-12">
            {t('importantInfo.apr.resultPrefix')} <strong>19.95 %</strong>{t('importantInfo.apr.resultSuffix')}
          </p>

          {/* Section 6: Floating Rate Table */}
          <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mb-6">
            {t('importantInfo.tables.floating.title')}
          </h2>
          <div className="overflow-x-auto mb-12">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-[#6400dc] text-white">
                  <th className="p-3 border">{t('importantInfo.tables.floating.date')}</th>
                  <th className="p-3 border">{t('importantInfo.tables.floating.amd')}</th>
                  <th className="p-3 border">{t('importantInfo.tables.floating.usd')}</th>
                  <th className="p-3 border">{t('importantInfo.tables.floating.eur')}</th>
                </tr>
              </thead>
              <tbody>
                {floatingRatesRows.map((row, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="p-3 border">{row[0]}</td>
                    <td className="p-3 border">{row[1]}</td>
                    <td className="p-3 border">{row[2]}</td>
                    <td className="p-3 border">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 7: Insurance Companies Table */}
          <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mb-6">
            {t('importantInfo.tables.insurance.title')}
          </h2>
          <div className="overflow-x-auto mb-12">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[#6400dc] text-white">
                  <th className="p-3 border">#</th>
                  <th className="p-3 border">{t('importantInfo.tables.common.name')}</th>
                  <th className="p-3 border">{t('importantInfo.tables.common.address')}</th>
                  <th className="p-3 border">{t('importantInfo.tables.common.phones')}</th>
                  <th className="p-3 border">{t('importantInfo.tables.common.email')}</th>
                </tr>
              </thead>
              <tbody>
                {insuranceRows.map((row, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="p-3 border">{row[0]}</td>
                    <td className="p-3 border font-bold">{t(row[1])}</td>
                    <td className="p-3 border">{t(row[2])}</td>
                    <td className="p-3 border">{row[3]}</td>
                    <td className="p-3 border text-[#6400dc]">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 8: Evaluators Table */}
          <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mb-6">
            {t('importantInfo.tables.evaluators.title')}
          </h2>
          <div className="overflow-x-auto mb-12">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[#6400dc] text-white">
                  <th className="p-3 border">#</th>
                  <th className="p-3 border">{t('importantInfo.tables.common.name')}</th>
                  <th className="p-3 border">{t('importantInfo.tables.common.address')}</th>
                  <th className="p-3 border">{t('importantInfo.tables.common.phones')}</th>
                  <th className="p-3 border">{t('importantInfo.tables.common.email')}</th>
                </tr>
              </thead>
              <tbody>
                {evaluatorRows.map((row, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="p-3 border">{row[0]}</td>
                    <td className="p-3 border font-bold">{t(row[1])}</td>
                    <td className="p-3 border">{t(row[2])}</td>
                    <td className="p-3 border">{row[3]}</td>
                    <td className="p-3 border text-[#6400dc]">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PDF Link Section */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <h3 className="text-base sm:text-lg font-bold text-neutral-900 mb-4">
              {t('importantInfo.docsTitle')}
            </h3>
            <a
              href="https://www.evoca.am/files/global_files/1/information-summary-loan-pdf.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-purple-50 hover:bg-purple-100 text-[#6400dc] font-bold text-xs sm:text-sm px-6 py-4 rounded-2xl transition"
            >
              <span>📄</span>
              <span>{t('importantInfo.summaryPdf')}</span>
            </a>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}