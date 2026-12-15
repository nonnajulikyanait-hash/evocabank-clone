import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const SECTION_1_PARAGRAPHS = [
  { key: 'p1', hasLink: false },
  { key: 'p2', hasLink: false },
  { key: 'p3', hasLink: true },
  { key: 'p4', hasLink: false },
  { key: 'p5', hasLink: false },
  { key: 'p6', hasLink: false },
];

const DIRECT_DATA_PURPOSES_KEYS = [
  'u1',
  'u2',
  'u3',
  'u4',
  'u5',
  'u6',
  'u7',
  'u8',
  'u9',
  'u10',
  'u11',
];

const SECTION_2_GENERAL_ITEMS_KEYS = ['g1', 'g2', 'g3', 'g4'];
const SECTION_3_ITEMS_KEYS = ['i1', 'i2', 'i3', 'i4'];
const SECTION_4_ITEMS_KEYS = ['c1', 'c2'];
const SECTION_5_PURPOSES_KEYS = ['sp1', 'sp2', 'sp3'];
const SECTION_6_ITEMS_KEYS = ['s1', 's2', 's3'];
const SECTION_7_ITEMS_KEYS = ['ck1', 'ck2'];
const SECTION_9_RIGHTS_KEYS = ['r1', 'r2', 'r3', 'r4'];
const SECTION_10_ITEMS_KEYS = ['ch1', 'ch2'];

export default function Gaxtniutyun() {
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
              {t('privacyPolicyPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('privacyPolicyPage.pageTitle')}
          </h1>

          <div className="space-y-8 text-xs sm:text-sm text-gray-700 leading-relaxed">
            {/* 1. Ընդհանուր դրույթներ */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s1.title')}
              </h2>
              <div className="space-y-3">
                {SECTION_1_PARAGRAPHS.map((para) => (
                  <p key={para.key}>
                    {para.hasLink ? (
                      <Trans
                        i18nKey={`privacyPolicyPage.sections.s1.paragraphs.${para.key}`}
                        components={{
                          websiteLink: (
                            <a
                              href="https://www.evocabank.am"
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#6400dc] underline font-semibold"
                            />
                          ),
                        }}
                      />
                    ) : (
                      t(`privacyPolicyPage.sections.s1.paragraphs.${para.key}`)
                    )}
                  </p>
                ))}
              </div>
            </div>

            {/* 2. Տեղեկատվության հավաքագրում և օգտագործում */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s2.title')}
              </h2>
              <div className="space-y-3">
                <p>{t('privacyPolicyPage.sections.s2.intro')}</p>

                <div className="pl-4 space-y-2">
                  <p className="font-semibold text-neutral-900">
                    {t('privacyPolicyPage.sections.s2.direct.title')}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-gray-600">
                    {DIRECT_DATA_PURPOSES_KEYS.map((key) => (
                      <li key={key}>
                        {t(`privacyPolicyPage.sections.s2.direct.purposes.${key}`)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pl-4 space-y-2 pt-2">
                  <p className="font-semibold text-neutral-900">
                    {t('privacyPolicyPage.sections.s2.automated.title')}
                  </p>
                  <p className="text-gray-600">
                    {t('privacyPolicyPage.sections.s2.automated.description')}
                  </p>
                </div>

                <ul className="list-disc pl-5 space-y-2 text-gray-600 pt-2">
                  {SECTION_2_GENERAL_ITEMS_KEYS.map((key) => (
                    <li key={key}>
                      {t(`privacyPolicyPage.sections.s2.generalItems.${key}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3. Տեղեկատվության հասանելիություն */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s3.title')}
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                {SECTION_3_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`privacyPolicyPage.sections.s3.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Ընտրության հնարավորություն */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s4.title')}
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                {SECTION_4_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`privacyPolicyPage.sections.s4.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. Առցանց հարցումներ */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s5.title')}
              </h2>
              <div className="space-y-2 text-gray-600">
                <p>{t('privacyPolicyPage.sections.s5.intro')}</p>
                <p>{t('privacyPolicyPage.sections.s5.purposesLead')}</p>
                <ul className="list-disc pl-8 space-y-1">
                  {SECTION_5_PURPOSES_KEYS.map((key) => (
                    <li key={key}>
                      {t(`privacyPolicyPage.sections.s5.purposes.${key}`)}
                    </li>
                  ))}
                </ul>
                <p>{t('privacyPolicyPage.sections.s5.optOutNote')}</p>
              </div>
            </div>

            {/* 6. Տեղեկատվության անվտանգության ապահովում */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s6.title')}
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                {SECTION_6_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`privacyPolicyPage.sections.s6.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 7. Քուքիների (Cookies) քաղաքականություն */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s7.title')}
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                {SECTION_7_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`privacyPolicyPage.sections.s7.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 8. Տեղեկատվության պահպանման ժամկետները */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s8.title')}
              </h2>
              <p className="text-gray-600">
                {t('privacyPolicyPage.sections.s8.description')}
              </p>
            </div>

            {/* 9. Ձեր իրավունքները */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s9.title')}
              </h2>
              <p className="text-gray-600 mb-2">
                {t('privacyPolicyPage.sections.s9.intro')}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_9_RIGHTS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`privacyPolicyPage.sections.s9.rights.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 10. Գաղտնիության քաղաքականության փոփոխություններ */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s10.title')}
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                {SECTION_10_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`privacyPolicyPage.sections.s10.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 11. Հետադարձ կապ */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('privacyPolicyPage.sections.s11.title')}
              </h2>
              <p className="text-gray-600">
                {t('privacyPolicyPage.sections.s11.description')}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}