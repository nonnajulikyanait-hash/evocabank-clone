import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function EvocaInvest() {
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const toggleSection = (index) => {
    setOpenSection((prev) => (prev === index ? null : index));
  };

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-6 md:py-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('evocaInvestPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('evocaInvestPage.breadcrumb.securitiesMarket')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('evocaInvestPage.breadcrumb.current')}</span>
          </div>

          {/* Top Banner Section */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 mb-10">
            <div className="lg:w-1/2 space-y-4">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
                {t('evocaInvestPage.title')}
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                {t('evocaInvestPage.bannerDesc')}
              </p>
            </div>
            <div className="lg:w-1/2 w-full flex justify-center">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17812684765006/780x585.png"
                alt={t('evocaInvestPage.breadcrumb.current')}
                className="rounded-2xl md:rounded-3xl shadow-sm object-cover w-full max-h-[350px]"
              />
            </div>
          </div>

          {/* Social Icons & Main Content */}
          <div className="flex gap-8 items-start mb-12">
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            <div className="flex-1 space-y-8 text-xs sm:text-sm text-gray-700 leading-relaxed w-full">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-900 mb-2">
                  {t('evocaInvestPage.brandsHeading')}
                </h3>
                <p className="text-gray-600">
                  {t('evocaInvestPage.brandsDesc1')}
                </p>
                <p className="text-gray-600 mt-2 font-medium">
                  {t('evocaInvestPage.brandsDesc2')}
                </p>
              </div>

              {/* Քո ներդրումային գործիքները */}
              <div className="space-y-3">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('evocaInvestPage.instrumentsTitle')}
                </h3>
                <p className="text-gray-600">
                  {t('evocaInvestPage.instrumentsDesc')}
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li>
                    <strong>{t('evocaInvestPage.instStocksBold')}</strong>{' '}
                    {t('evocaInvestPage.instStocksText')}
                  </li>
                  <li>
                    <strong>{t('evocaInvestPage.instBondsBold')}</strong>{' '}
                    {t('evocaInvestPage.instBondsText')}
                  </li>
                  <li>
                    <strong>{t('evocaInvestPage.instEtfBold')}</strong>{' '}
                    {t('evocaInvestPage.instEtfText')}
                  </li>
                </ul>
              </div>

              <p className="text-gray-600 italic">
                {t('evocaInvestPage.strategyQuote')}
              </p>

              {/* Բացիր բրոքերային հաշիվ 3 պարզ քայլով */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                  {t('evocaInvestPage.stepsTitle')}
                </h3>

                <div className="space-y-3 text-gray-600">
                  <p>
                    <strong>{t('evocaInvestPage.step1Title')}</strong>
                    <br />
                    {t('evocaInvestPage.step1Desc')}
                  </p>

                  <p>
                    <strong>{t('evocaInvestPage.step2Title')}</strong>
                    <br />
                    {t('evocaInvestPage.step2Desc')}
                  </p>

                  <p>
                    <strong>{t('evocaInvestPage.step3Title')}</strong>
                    <br />
                    {t('evocaInvestPage.step3Desc')}
                  </p>
                </div>

                <div className="w-full flex justify-center py-4">
                  <img
                    src="https://www.evoca.am/file_manager/other/invest%20steps%20(1).png"
                    alt={t('evocaInvestPage.stepsImgAlt')}
                    className="rounded-2xl shadow-sm object-cover w-full max-w-2xl"
                  />
                </div>
              </div>

              {/* Ինչո՞ւ ընտրել EvocaINVEST */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                  {t('evocaInvestPage.whyTitle')}
                </h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <h4 className="font-bold text-[#6400dc] mb-1 text-sm">
                      {t('evocaInvestPage.why1Title')}
                    </h4>
                    <p className="text-xs text-gray-600">{t('evocaInvestPage.why1Desc')}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <h4 className="font-bold text-[#6400dc] mb-1 text-sm">
                      {t('evocaInvestPage.why2Title')}
                    </h4>
                    <p className="text-xs text-gray-600">{t('evocaInvestPage.why2Desc')}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 sm:col-span-2 md:col-span-1">
                    <h4 className="font-bold text-[#6400dc] mb-1 text-sm">
                      {t('evocaInvestPage.why3Title')}
                    </h4>
                    <p className="text-xs text-gray-600">{t('evocaInvestPage.why3Desc')}</p>
                  </div>
                </div>
              </div>

              {/* Զարգացրու ոչ միայն պորտֆոլիոդ */}
              <div className="bg-purple-50/60 p-5 rounded-2xl border border-purple-100 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-[#6400dc]">
                  {t('evocaInvestPage.telegramTitle')}
                </h3>
                <p className="text-gray-600">{t('evocaInvestPage.telegramIntro')}</p>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  <li>{t('evocaInvestPage.telegramB1')}</li>
                  <li>{t('evocaInvestPage.telegramB2')}</li>
                  <li>{t('evocaInvestPage.telegramB3')}</li>
                  <li>{t('evocaInvestPage.telegramB4')}</li>
                </ul>
              </div>

              {/* ----------------- ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Accordion) ----------------- */}
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-wide pt-6 mb-4">
                {t('evocaInvestPage.necessaryInfo')}
              </h2>

              <div className="space-y-4">
                {/* Accordion 1: EvocaINVEST օգտակար նյութեր */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection(1)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-sm sm:text-base">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openSection === 1 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('evocaInvestPage.usefulMaterialsTitle')}
                    </span>
                  </button>

                  {openSection === 1 && (
                    <div className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-700 space-y-6 bg-gray-50/50">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="aspect-video w-full">
                          <iframe
                            className="w-full h-full rounded-xl shadow-sm"
                            src="https://www.youtube.com/embed/5kUF-3KueZ8"
                            title="Video 1"
                            allowFullScreen
                          />
                        </div>
                        <div className="aspect-video w-full">
                          <iframe
                            className="w-full h-full rounded-xl shadow-sm"
                            src="https://www.youtube.com/embed/wax5BjEOAGQ"
                            title="Video 2"
                            allowFullScreen
                          />
                        </div>
                        <div className="aspect-video w-full">
                          <iframe
                            className="w-full h-full rounded-xl shadow-sm"
                            src="https://www.youtube.com/embed/oxxOZXf2kPA"
                            title="Video 3"
                            allowFullScreen
                          />
                        </div>
                        <div className="aspect-video w-full">
                          <iframe
                            className="w-full h-full rounded-xl shadow-sm"
                            src="https://www.youtube.com/embed/XCz2N5eicHs"
                            title="Video 4"
                            allowFullScreen
                          />
                        </div>
                      </div>
                      <div className="aspect-video w-full max-w-lg mx-auto">
                        <iframe
                          className="w-full h-full rounded-xl shadow-sm"
                          src="https://www.youtube.com/embed/8_C9YpvlZAE"
                          title="Video 5"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ----------------- ՀԱՃԱԽ ՏՐՎՈՂ ՀԱՐՑԵՐ ----------------- */}
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-wide pt-6 mb-4">
                {t('evocaInvestPage.faqTitle')}
              </h2>

              <div className="space-y-4">
                {/* FAQ 1 */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleFaq(1)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-sm sm:text-base">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openFaq === 1 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('evocaInvestPage.faq.q1')}
                    </span>
                  </button>
                  {openFaq === 1 && (
                    <p className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-600 bg-gray-50/50 leading-relaxed">
                      {t('evocaInvestPage.faq.a1')}
                    </p>
                  )}
                </div>

                {/* FAQ 2 */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleFaq(2)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-sm sm:text-base">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openFaq === 2 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('evocaInvestPage.faq.q2')}
                    </span>
                  </button>
                  {openFaq === 2 && (
                    <p className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-600 bg-gray-50/50 leading-relaxed">
                      {t('evocaInvestPage.faq.a2')}
                    </p>
                  )}
                </div>

                {/* FAQ 3 */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleFaq(3)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-sm sm:text-base">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openFaq === 3 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('evocaInvestPage.faq.q3')}
                    </span>
                  </button>
                  {openFaq === 3 && (
                    <p className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-600 bg-gray-50/50 leading-relaxed">
                      {t('evocaInvestPage.faq.a3')}
                    </p>
                  )}
                </div>

                {/* FAQ 4 */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleFaq(4)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-sm sm:text-base">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openFaq === 4 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('evocaInvestPage.faq.q4')}
                    </span>
                  </button>
                  {openFaq === 4 && (
                    <p className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-600 bg-gray-50/50 leading-relaxed">
                      {t('evocaInvestPage.faq.a4')}
                    </p>
                  )}
                </div>

                {/* FAQ 5 */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleFaq(5)}
                    className="w-full flex justify-between items-center p-4 sm:p-5 text-left font-bold text-gray-800 hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-sm sm:text-base">
                      <span
                        className={`text-[#6400dc] text-xs transition-transform duration-200 ${
                          openFaq === 5 ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                      {t('evocaInvestPage.faq.q5')}
                    </span>
                  </button>
                  {openFaq === 5 && (
                    <p className="p-4 sm:p-6 border-t border-gray-100 text-xs md:text-sm text-gray-600 bg-gray-50/50 leading-relaxed">
                      {t('evocaInvestPage.faq.a5')}
                    </p>
                  )}
                </div>
              </div>

              {/* Կարևոր և Հետադարձ կապ */}
              <div className="bg-gray-50 p-5 sm:p-6 rounded-2xl md:rounded-3xl border border-gray-200 space-y-4 mt-8">
                <h3 className="font-bold text-neutral-900 text-sm sm:text-base">
                  {t('evocaInvestPage.importantTitle')}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {t('evocaInvestPage.importantText')}
                </p>

                <h3 className="font-bold text-neutral-900 pt-2 text-sm sm:text-base">
                  {t('evocaInvestPage.feedbackTitle')}
                </h3>
                <form className="space-y-3 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder={t('evocaInvestPage.form.firstName')}
                      className="p-3 bg-white rounded-xl border border-gray-200 text-xs w-full outline-none focus:border-[#6400dc]"
                    />
                    <input
                      type="text"
                      placeholder={t('evocaInvestPage.form.lastName')}
                      className="p-3 bg-white rounded-xl border border-gray-200 text-xs w-full outline-none focus:border-[#6400dc]"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder={t('evocaInvestPage.form.email')}
                    className="p-3 bg-white rounded-xl border border-gray-200 text-xs w-full outline-none focus:border-[#6400dc]"
                  />
                  <div className="flex gap-2">
                    <span className="p-3 bg-white rounded-xl border border-gray-200 text-xs flex items-center">
                      +374
                    </span>
                    <input
                      type="tel"
                      placeholder={t('evocaInvestPage.form.phone')}
                      className="p-3 bg-white rounded-xl border border-gray-200 text-xs w-full outline-none focus:border-[#6400dc]"
                    />
                  </div>
                  <button
                    type="button"
                    className="bg-[#6400dc] text-white font-bold px-6 py-3 rounded-xl text-xs hover:bg-opacity-90 transition cursor-pointer"
                  >
                    {t('evocaInvestPage.form.submit')}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}