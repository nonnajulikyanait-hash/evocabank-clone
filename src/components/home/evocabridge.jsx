import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const OFFER_KEYS = ['o1', 'o2', 'o3', 'o4', 'o5'];
const ELIGIBILITY_KEYS = ['e1', 'e2', 'e3', 'e4'];
const DOC_KEYS = ['d1', 'd2', 'd3'];
const PHASE_KEYS = ['p1', 'p2', 'p3'];

export default function Evocabridge() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Manushakaguyn Sub-bar */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 text-xs font-semibold overflow-x-auto whitespace-nowrap">
            <Link
              to="/praktika"
              className="text-purple-200 hover:text-white transition cursor-pointer"
            >
              {t('internshipPage.subNav.workAtEvoca')}
            </Link>
            <Link
              to="/usumnakan"
              className="text-purple-200 hover:text-white transition cursor-pointer"
            >
              {t('internshipPage.subNav.internship')}
            </Link>
            <Link
              to="/evocabridge"
              className="border-b-2 border-white pb-1 cursor-pointer font-black"
            >
              {t('internshipPage.subNav.evocaBridge')}
            </Link>
          </div>
        </div>

        <main className="space-y-12 md:space-y-16 pb-16 md:pb-20 text-left">
          {/* Top Banner with Image */}
          <div className="relative w-full h-[280px] sm:h-[350px] md:h-[450px] overflow-hidden bg-gray-900">
            <img
              src="https://www.evoca.am/images-cache/menu/1/17377293888049/1920x634.jpg"
              alt={t('evocaBridgePage.hero.title')}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 sm:p-8 md:p-16">
              <div className="container mx-auto max-w-6xl space-y-2">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white">
                  {t('evocaBridgePage.hero.title')}
                </h1>
                <p className="text-purple-200 text-xs sm:text-sm md:text-base font-medium">
                  {t('evocaBridgePage.hero.subtitle')}
                </p>
              </div>
            </div>
          </div>

          {/* Main Content Container */}
          <div className="container mx-auto px-4 max-w-4xl space-y-10 md:space-y-12">
            {/* Intro text */}
            <div className="bg-purple-50/50 border border-purple-100 rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 space-y-6">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-neutral-950 leading-snug">
                {t('evocaBridgePage.introHeading')}
              </h2>
              <ul className="space-y-3 text-neutral-700 text-xs sm:text-sm md:text-base">
                {OFFER_KEYS.map((key) => (
                  <li key={key} className="flex items-start gap-3">
                    <span className="text-[#6400dc] font-bold shrink-0">✓</span>
                    <span>{t(`evocaBridgePage.offers.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who can participate */}
            <div className="space-y-6">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-950">
                {t('evocaBridgePage.eligibilityTitle')}
              </h3>
              <ul className="space-y-3 text-neutral-700 text-xs sm:text-sm md:text-base">
                {ELIGIBILITY_KEYS.map((key) => (
                  <li key={key} className="flex items-start gap-3">
                    <span className="text-[#6400dc] font-bold shrink-0">✓</span>
                    <span>{t(`evocaBridgePage.eligibility.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How to apply */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 space-y-6">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-neutral-950 leading-snug">
                {t('evocaBridgePage.apply.beforeEmail')}{' '}
                <a
                  href="mailto:evocabridge@evoca.am"
                  className="text-[#6400dc] underline font-bold"
                >
                  evocabridge@evoca.am
                </a>{' '}
                {t('evocaBridgePage.apply.afterEmail')}
              </h3>
              <ul className="space-y-3 text-neutral-700 text-xs sm:text-sm md:text-base">
                {DOC_KEYS.map((key) => (
                  <li key={key} className="flex items-start gap-3">
                    <span className="text-[#6400dc] font-bold shrink-0">•</span>
                    <span>{t(`evocaBridgePage.apply.docs.${key}`)}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs sm:text-sm text-gray-500 pt-2 border-t border-gray-200">
                {t('evocaBridgePage.apply.selectionNote')}
              </p>
            </div>

            {/* Program Details / Phases */}
            <div className="space-y-6 pt-4">
              <h3 className="text-xl sm:text-2xl font-black text-neutral-950">
                {t('evocaBridgePage.detailsTitle')}
              </h3>
              <p className="text-neutral-700 text-xs sm:text-sm md:text-base font-semibold">
                {t('evocaBridgePage.phasesIntro')}
              </p>

              <div className="space-y-4">
                {PHASE_KEYS.map((key) => (
                  <div
                    key={key}
                    className="border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-2 bg-white shadow-xs"
                  >
                    <h4 className="font-bold text-neutral-950 text-sm sm:text-base">
                      {t(`evocaBridgePage.phases.${key}.title`)}
                    </h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                      {t(`evocaBridgePage.phases.${key}.desc`)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}