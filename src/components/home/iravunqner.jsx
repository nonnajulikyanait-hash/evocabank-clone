import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

export default function Iravunqner() {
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
              {t('clientRightsPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('clientRightsPage.pageTitle')}
          </h1>

          <div className="space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-2">
                {t('clientRightsPage.greeting')}
              </h2>
              <p>{t('clientRightsPage.introParagraph')}</p>
            </div>

            <p>{t('clientRightsPage.mediatorParagraph')}</p>

            <p>{t('clientRightsPage.arbitrationParagraph')}</p>

            <p>
              <Trans
                i18nKey="clientRightsPage.mediatorContactParagraph"
                components={{
                  fsmLink: (
                    <a
                      href="https://www.fsm.am"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#6400dc] underline font-semibold"
                    />
                  ),
                }}
              />
            </p>

            {/* Ուշադրություն բաժին */}
            <div className="pt-4">
              <h3 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('clientRightsPage.attentionTitle')}
              </h3>
              <ul className="list-disc pl-5 space-y-3">
                <li>
                  <Trans
                    i18nKey="clientRightsPage.attentionItems.copies"
                    components={{
                      cbaLink: (
                        <a
                          href="https://www.cba.am"
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#6400dc] underline font-semibold"
                        />
                      ),
                    }}
                  />
                </li>
                <li>
                  <Trans
                    i18nKey="clientRightsPage.attentionItems.writtenRequest"
                    components={{
                      emailLink: (
                        <a
                          href="mailto:hello@evoca.am"
                          className="text-[#6400dc] underline font-semibold"
                        />
                      ),
                    }}
                  />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}