import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

export default function BiznesAvandner() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-6 md:py-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('businessDepositsPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('businessDepositsPage.breadcrumb.deposits')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('businessDepositsPage.title')}</span>
          </div>

          {/* Top Banner Section */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 mb-10">
            <div className="lg:w-1/2 space-y-4">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
                {t('businessDepositsPage.title')}
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                {t('businessDepositsPage.bannerDesc')}
              </p>
            </div>
            <div className="lg:w-1/2 w-full flex justify-center">
              <img
                src="https://www.evoca.am/images-cache/menu/1/1615568375393/780x585.jpg"
                alt={t('businessDepositsPage.title')}
                className="rounded-2xl sm:rounded-3xl shadow-sm object-cover w-full max-h-[350px]"
              />
            </div>
          </div>

          {/* Social Icons & Information Sections */}
          <div className="flex gap-8 items-start mb-12">
            {/* Social media side tab */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            <div className="flex-1 space-y-8 text-xs md:text-sm text-gray-700 leading-relaxed w-full">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900 tracking-wide border-b border-gray-100 pb-3">
                {t('businessDepositsPage.necessaryInfo')}
              </h2>

              {/* Ընդհանուր տեղեկատվություն */}
              <div className="space-y-3">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('businessDepositsPage.general.title')}
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li>
                    {t('businessDepositsPage.general.i1Intro')}
                    <ul className="list-disc pl-5 mt-1 space-y-1 text-gray-700">
                      <li>{t('businessDepositsPage.general.i1Sub1')}</li>
                      <li>{t('businessDepositsPage.general.i1Sub2')}</li>
                    </ul>
                  </li>
                  <li>{t('businessDepositsPage.general.i2')}</li>
                  <li>{t('businessDepositsPage.general.i3')}</li>
                  <li>{t('businessDepositsPage.general.i4')}</li>
                </ul>
                <p className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 text-gray-600">
                  <strong className="text-[#6400dc]">{t('businessDepositsPage.general.attLabel')}</strong>{' '}
                  {t('businessDepositsPage.general.attText')}
                </p>
              </div>

              {/* Ավանդի տոկոսագումարների հաշվարկման և վճարման կարգը */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('businessDepositsPage.interest.title')}
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li>{t('businessDepositsPage.interest.i1')}</li>
                  <li>{t('businessDepositsPage.interest.i2')}</li>
                  <li>{t('businessDepositsPage.interest.i3')}</li>
                  <li>
                    {t('businessDepositsPage.interest.i4Intro')}
                    <ul className="list-disc pl-5 mt-1 space-y-1 text-gray-700">
                      <li>
                        <strong>{t('businessDepositsPage.interest.i4Sub1Bold')}</strong>{' '}
                        {t('businessDepositsPage.interest.i4Sub1Text')}
                      </li>
                      <li>
                        <strong>{t('businessDepositsPage.interest.i4Sub2Bold')}</strong>{' '}
                        {t('businessDepositsPage.interest.i4Sub2Text')}
                      </li>
                    </ul>
                  </li>
                </ul>
                <p className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 text-gray-600">
                  <strong className="text-[#6400dc]">{t('businessDepositsPage.interest.attLabel')}</strong>{' '}
                  {t('businessDepositsPage.interest.attBefore')}{' '}
                  <a
                    href="https://www.cba.am"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#6400dc] font-bold underline"
                  >
                    www.cba.am
                  </a>{' '}
                  {t('businessDepositsPage.interest.attAfter')}
                </p>
              </div>

              {/* Ավանդային հաշվի վերաբերյալ տրամադրվող տեղեկատվություն */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('businessDepositsPage.accountInfo.title')}
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li>{t('businessDepositsPage.accountInfo.i1')}</li>
                  <li>{t('businessDepositsPage.accountInfo.i2')}</li>
                  <li>{t('businessDepositsPage.accountInfo.i3')}</li>
                </ul>
              </div>

              {/* Այլ պայմաններ */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('businessDepositsPage.otherTerms.title')}
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li>{t('businessDepositsPage.otherTerms.i1')}</li>
                  <li>{t('businessDepositsPage.otherTerms.i2')}</li>
                  <li>{t('businessDepositsPage.otherTerms.i3')}</li>
                </ul>
              </div>

              {/* Երաշխավորված ավանդների սահմանաչափերը */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('businessDepositsPage.guaranteed.title')}
                </h3>
                <p className="text-gray-600">{t('businessDepositsPage.guaranteed.intro')}</p>
                <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                  <li>
                    <strong>{t('businessDepositsPage.guaranteed.g1Bold')}</strong>{' '}
                    {t('businessDepositsPage.guaranteed.g1Text')}
                  </li>
                  <li>
                    <strong>{t('businessDepositsPage.guaranteed.g2Bold')}</strong>{' '}
                    {t('businessDepositsPage.guaranteed.g2Text')}
                  </li>
                  <li>
                    <strong>{t('businessDepositsPage.guaranteed.g3Bold')}</strong>{' '}
                    {t('businessDepositsPage.guaranteed.g3Text')}
                  </li>
                  <li>
                    <strong>{t('businessDepositsPage.guaranteed.g4Bold')}</strong>{' '}
                    {t('businessDepositsPage.guaranteed.g4Text')}
                  </li>
                </ul>
                <p className="text-xs text-gray-500 italic pt-1">
                  <strong>{t('businessDepositsPage.guaranteed.noteBold')}</strong>{' '}
                  {t('businessDepositsPage.guaranteed.noteText')}
                </p>
              </div>

              {/* ----------------- ՊԱՅՄԱՆՆԵՐ ԵՎ ՍԱԿԱԳՆԵՐ ----------------- */}
              <div className="pt-6 space-y-4">
                <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900 tracking-wide border-b border-gray-100 pb-3">
                  {t('businessDepositsPage.termsAndTariffs.title')}
                </h2>

                <div className="overflow-x-auto rounded-2xl border border-gray-200">
                  <table className="w-full text-center border-collapse text-xs md:text-sm bg-white min-w-[650px]">
                    <thead>
                      <tr className="bg-purple-50 text-[#6400dc] font-bold">
                        <th className="border-b border-r border-gray-200 p-3 text-left">
                          {t('businessDepositsPage.termsAndTariffs.colLimits')}
                        </th>
                        <th className="border-b border-r border-gray-200 p-3" colSpan="5">
                          {t('businessDepositsPage.termsAndTariffs.colRatesByTerm')}
                        </th>
                      </tr>
                      <tr className="bg-gray-50 text-gray-700 font-semibold text-[11px] md:text-xs">
                        <th className="border-b border-r border-gray-200 p-2.5"></th>
                        <th className="border-b border-r border-gray-200 p-2.5">
                          {t('businessDepositsPage.termsAndTariffs.t1')}
                        </th>
                        <th className="border-b border-r border-gray-200 p-2.5">
                          {t('businessDepositsPage.termsAndTariffs.t2')}
                        </th>
                        <th className="border-b border-r border-gray-200 p-2.5">
                          {t('businessDepositsPage.termsAndTariffs.t3')}
                        </th>
                        <th className="border-b border-r border-gray-200 p-2.5">
                          {t('businessDepositsPage.termsAndTariffs.t4')}
                        </th>
                        <th className="border-b border-gray-200 p-2.5">
                          {t('businessDepositsPage.termsAndTariffs.t5')}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="p-3 font-bold text-left border-r border-gray-200">
                          {t('businessDepositsPage.termsAndTariffs.curAmd')}
                        </td>
                        <td className="p-3 border-r border-gray-200">6 %</td>
                        <td className="p-3 border-r border-gray-200">8 %</td>
                        <td className="p-3 border-r border-gray-200">9.5 %</td>
                        <td className="p-3 border-r border-gray-200">10 %</td>
                        <td className="p-3">10.5 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-left border-r border-gray-200">
                          {t('businessDepositsPage.termsAndTariffs.curUsd')}
                        </td>
                        <td className="p-3 border-r border-gray-200">2 %</td>
                        <td className="p-3 border-r border-gray-200">3 %</td>
                        <td className="p-3 border-r border-gray-200">4 %</td>
                        <td className="p-3 border-r border-gray-200">4.5 %</td>
                        <td className="p-3">5 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-left border-r border-gray-200">
                          {t('businessDepositsPage.termsAndTariffs.curEur')}
                        </td>
                        <td className="p-3 border-r border-gray-200">1 %</td>
                        <td className="p-3 border-r border-gray-200">1.5 %</td>
                        <td className="p-3 border-r border-gray-200">2 %</td>
                        <td className="p-3 border-r border-gray-200">2.5 %</td>
                        <td className="p-3">3 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-left border-r border-gray-200">
                          {t('businessDepositsPage.termsAndTariffs.curRub')}
                        </td>
                        <td className="p-3 border-r border-gray-200">5 %</td>
                        <td className="p-3 border-r border-gray-200">5.5 %</td>
                        <td className="p-3 border-r border-gray-200">6 %</td>
                        <td className="p-3 border-r border-gray-200 text-gray-300">-</td>
                        <td className="p-3 text-gray-300">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <ol className="list-decimal pl-5 space-y-2 text-gray-600">
                  <li>{t('businessDepositsPage.termsAndTariffs.n1')}</li>
                  <li>{t('businessDepositsPage.termsAndTariffs.n2')}</li>
                  <li>
                    {t('businessDepositsPage.termsAndTariffs.n3Line1')}
                    <br />
                    {t('businessDepositsPage.termsAndTariffs.n3Line2')}
                  </li>
                  <li>
                    {t('businessDepositsPage.termsAndTariffs.n4Intro')}
                    <div className="overflow-x-auto rounded-xl border border-gray-200 my-3">
                      <table className="w-full text-center border-collapse text-xs bg-white min-w-[450px]">
                        <thead>
                          <tr className="bg-purple-50 text-[#6400dc] font-bold">
                            <th className="border-b border-r border-gray-200 p-2.5 text-left">
                              {t('businessDepositsPage.termsAndTariffs.earlyColCur')}
                            </th>
                            <th className="border-b border-r border-gray-200 p-2.5">
                              {t('businessDepositsPage.termsAndTariffs.earlyColUp365')}
                            </th>
                            <th className="border-b border-gray-200 p-2.5">
                              {t('businessDepositsPage.termsAndTariffs.earlyCol366_1095')}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          <tr>
                            <td className="p-2.5 font-bold text-left border-r border-gray-200">
                              {t('businessDepositsPage.termsAndTariffs.amdShort')}
                            </td>
                            <td className="p-2.5 border-r border-gray-200">0.5 %</td>
                            <td className="p-2.5">8.5 %</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-left border-r border-gray-200">
                              {t('businessDepositsPage.termsAndTariffs.usdShort')}
                            </td>
                            <td className="p-2.5 border-r border-gray-200">0.1 %</td>
                            <td className="p-2.5">3.5 %</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-left border-r border-gray-200">
                              {t('businessDepositsPage.termsAndTariffs.eurShort')}
                            </td>
                            <td className="p-2.5 border-r border-gray-200">0.1 %</td>
                            <td className="p-2.5">1.5 %</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-left border-r border-gray-200">
                              {t('businessDepositsPage.termsAndTariffs.rubShort')}
                            </td>
                            <td className="p-2.5 border-r border-gray-200">0.1 %</td>
                            <td className="p-2.5">5 %</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </li>
                  <li>{t('businessDepositsPage.termsAndTariffs.n5')}</li>
                </ol>
              </div>

              {/* ----------------- ԼՐԱՑՈՒՑԻՉ ՊԱՅՄԱՆՆԵՐ ----------------- */}
              <div className="pt-4 space-y-4">
                <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-900 tracking-wide border-b border-gray-100 pb-3">
                  {t('businessDepositsPage.extraTerms.title')}
                </h2>

                <ol className="list-decimal pl-5 space-y-3 text-gray-600">
                  <li>{t('businessDepositsPage.extraTerms.e1')}</li>
                  <li>
                    {t('businessDepositsPage.extraTerms.e2Intro')}
                    <div className="overflow-x-auto rounded-xl border border-gray-200 my-3">
                      <table className="w-full text-center border-collapse text-xs md:text-sm bg-white min-w-[600px]">
                        <thead>
                          <tr className="bg-purple-50 text-[#6400dc] font-bold">
                            <th className="border-b border-r border-gray-200 p-3 text-left">
                              {t('businessDepositsPage.extraTerms.cardColCur')}
                            </th>
                            <th className="border-b border-r border-gray-200 p-3">
                              Mastercard Standart / Visa Classic
                            </th>
                            <th className="border-b border-r border-gray-200 p-3">
                              Mastercard Gold / Visa Gold
                            </th>
                            <th className="border-b border-gray-200 p-3">VISA Infinite</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          <tr>
                            <td className="p-3 font-bold text-left border-r border-gray-200">
                              {t('businessDepositsPage.termsAndTariffs.amdShort')}
                            </td>
                            <td className="p-3 border-r border-gray-200">500,000 – 25,000,000</td>
                            <td className="p-3 border-r border-gray-200">25,000,001 – 50,000,000</td>
                            <td className="p-3">
                              {t('businessDepositsPage.extraTerms.andMore', { amount: '50,000,001' })}
                            </td>
                          </tr>
                          <tr>
                            <td className="p-3 font-bold text-left border-r border-gray-200">
                              {t('businessDepositsPage.termsAndTariffs.usdShort')}
                            </td>
                            <td className="p-3 border-r border-gray-200">1,000 – 50,000</td>
                            <td className="p-3 border-r border-gray-200">50,001 – 100,000</td>
                            <td className="p-3">
                              {t('businessDepositsPage.extraTerms.andMore', { amount: '100,001' })}
                            </td>
                          </tr>
                          <tr>
                            <td className="p-3 font-bold text-left border-r border-gray-200">
                              {t('businessDepositsPage.termsAndTariffs.eurShort')}
                            </td>
                            <td className="p-3 border-r border-gray-200">1,000 – 40,000</td>
                            <td className="p-3 border-r border-gray-200">40,001 – 100,000</td>
                            <td className="p-3">
                              {t('businessDepositsPage.extraTerms.andMore', { amount: '100,001' })}
                            </td>
                          </tr>
                          <tr>
                            <td className="p-3 font-bold text-left border-r border-gray-200">
                              {t('businessDepositsPage.termsAndTariffs.rubShort')}
                            </td>
                            <td className="p-3 border-r border-gray-200">60,000 – 3,000,000</td>
                            <td className="p-3 border-r border-gray-200">3,000,001 – 7,000,000</td>
                            <td className="p-3">
                              {t('businessDepositsPage.extraTerms.andMore', { amount: '7,000,001' })}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </main>

        {/* Evoca Online & Mobile Section */}
        <EvocaOnlineMobile />
      </div>

      <Footer />
    </div>
  );
}