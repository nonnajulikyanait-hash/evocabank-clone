import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const SECTION_1_ITEMS_KEYS = ['i1', 'i2', 'i3'];
const SECTION_2_ITEMS_KEYS = ['i1', 'i2', 'i3', 'i4'];
const SECTION_3_ITEMS_KEYS = ['i1', 'i2', 'i3'];
const SECTION_4_BODIES_KEYS = ['b1', 'b2', 'b3', 'b4', 'b5'];
const SECTION_4_MEASURES_KEYS = ['m1', 'm2', 'm3', 'm4'];
const SECTION_5_ITEMS_KEYS = ['i1', 'i2', 'i3', 'i4'];
const SECTION_6_ITEMS_KEYS = ['i1', 'i2', 'i3'];
const SECTION_7_ITEMS_KEYS = ['i1', 'i2'];
const SECTION_8_ITEMS_KEYS = ['i1', 'i2'];
const SECTION_9_ITEMS_KEYS = ['i1', 'i2', 'i3'];
const DOC_LINKS_KEYS = ['policy', 'wolfsberg'];

export default function Kanxargelum() {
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
              {t('financialCrimePreventionPage.breadcrumb')}
            </span>
          </div>

          {/* Վերնագիր և մեծ նկար */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
              {t('financialCrimePreventionPage.pageTitle')}
            </h1>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17387447069114/780x585.png"
                alt={t('financialCrimePreventionPage.heroImageAlt')}
                className="w-full h-auto object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>

          <div className="space-y-8 text-xs sm:text-sm text-gray-700 leading-relaxed">
            {/* Հայտարարություն */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
                {t('financialCrimePreventionPage.statement.title')}
              </h2>
              <p>{t('financialCrimePreventionPage.statement.p1')}</p>
              <p className="mt-3">{t('financialCrimePreventionPage.statement.p2')}</p>
            </div>

            {/* 1. Ճանաչիր քո հաճախորդին */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s1.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s1.intro')}</p>
              <p className="font-semibold text-neutral-900 mb-1">
                {t('financialCrimePreventionPage.sections.s1.subLead')}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_1_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s1.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Փողերի լվացման դեմ պայքարի միջոցառումներ */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s2.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s2.intro')}</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_2_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s2.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Ահաբեկչության ֆինանսավորման դեմ պայքար */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s3.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s3.intro')}</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_3_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s3.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Պատժամիջոցներից խուսափում */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s4.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s4.intro')}</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600 mb-3">
                {SECTION_4_BODIES_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s4.bodies.${key}`)}
                  </li>
                ))}
              </ul>
              <p className="font-semibold text-neutral-900 mb-1">
                {t('financialCrimePreventionPage.sections.s4.subLead')}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_4_MEASURES_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s4.measures.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. Խարդախությունների կանխարգելում */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s5.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s5.intro')}</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_5_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s5.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 6. Ուսուցում և իրազեկում */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s6.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s6.intro')}</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_6_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s6.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 7. Ներքին հսկողության համակարգ և ռիսկերի կառավարում */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s7.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s7.intro')}</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_7_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s7.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 8. Կանոնակարգող մարմինների հետ համագործակցություն */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s8.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s8.intro')}</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_8_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s8.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 9. Գլոբալ չափորոշիչների հետ համապատասխանություն */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s9.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s9.intro')}</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {SECTION_9_ITEMS_KEYS.map((key) => (
                  <li key={key}>
                    {t(`financialCrimePreventionPage.sections.s9.items.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 10. Հաճախորդների պատասխանատվություն */}
            <div>
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.sections.s10.title')}
              </h3>
              <p className="mb-2">{t('financialCrimePreventionPage.sections.s10.p1')}</p>
              <p>
                <Trans
                  i18nKey="financialCrimePreventionPage.sections.s10.p2"
                  components={{
                    ifmEmail: (
                      <a
                        href="mailto:ifm@evoca.am"
                        className="text-[#6400dc] underline font-semibold"
                      />
                    ),
                  }}
                />
              </p>
            </div>

            {/* Կապ մեզ հետ */}
            <div className="pt-2">
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base mb-2">
                {t('financialCrimePreventionPage.contactSection.title')}
              </h3>
              <p className="mb-3">
                <Trans
                  i18nKey="financialCrimePreventionPage.contactSection.p1"
                  components={{
                    ifmEmail: (
                      <a
                        href="mailto:ifm@evoca.am"
                        className="text-[#6400dc] underline font-semibold"
                      />
                    ),
                  }}
                />
              </p>
              <p>{t('financialCrimePreventionPage.contactSection.p2')}</p>
            </div>

            {/* Փաստաթղթեր */}
            <div className="pt-4 border-t border-gray-100">
              <p className="font-bold text-neutral-900 mb-3">
                {t('financialCrimePreventionPage.documentsSection.intro')}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-[#6400dc] font-medium">
                {DOC_LINKS_KEYS.map((key) => (
                  <li key={key}>
                    <a href="#" className="hover:underline">
                      {t(`financialCrimePreventionPage.documentsSection.links.${key}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}