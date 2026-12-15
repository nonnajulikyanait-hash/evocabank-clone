import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const DEALERSHIPS_META = [
  {
    id: 1,
    key: 'd1',
    hasCars: false,
    phone: '+37495949466 | +37496949466',
    website: null,
    image: 'https://www.evoca.am/file_manager/Partner%20Car%20Dealerships/auto-web.png',
  },
  {
    id: 2,
    key: 'd2',
    hasCars: true,
    phone: '+37496949410',
    website: null,
    image: 'https://www.evoca.am/file_manager/Partner%20Car%20Dealerships/j%20cars.png',
  },
  {
    id: 3,
    key: 'd3',
    hasCars: true,
    phone: '+37491129797',
    website: null,
    image: 'https://www.evoca.am/file_manager/Partner%20Car%20Dealerships/city%20auto.png',
  },
  {
    id: 4,
    key: 'd4',
    hasCars: true,
    phone: '+37495666266',
    website: null,
    image: 'https://www.evoca.am/file_manager/Partner%20Car%20Dealerships/Original%20Motors.png',
  },
  {
    id: 5,
    key: 'd5',
    hasCars: true,
    phone: '+37441040020',
    website: 'https://tsy.com.am',
    image: 'https://www.evoca.am/file_manager/Partner%20Car%20Dealerships/tesla%20new.png',
  },
  {
    id: 6,
    key: 'd6',
    hasCars: false,
    phone: '+37491330330',
    website: 'https://hongqi.am/',
    image: 'https://www.evoca.am/file_manager/Partner%20Car%20Dealerships/E-auto.png',
  },
  {
    id: 7,
    key: 'd7',
    hasCars: false,
    phone: '+37444551111',
    website: 'https://teslaenergy.am/',
    image: 'https://www.evoca.am/file_manager/tesla.png',
  },
  {
    id: 8,
    key: 'd8',
    hasCars: true,
    phone: '+37493659066',
    website: null,
    image: 'https://www.evoca.am/file_manager/Partner%20Car%20Dealerships/E-mobile.png',
  },
  {
    id: 9,
    key: 'd9',
    hasCars: true,
    phone: '+37491000380',
    website: 'https://www.imotors.am',
    image: 'https://www.evoca.am/file_manager/Partner%20Car%20Dealerships/imotors-web.png',
  },
];

export default function Avtosrahner() {
  const { t } = useTranslation();
  const [openId, setOpenId] = useState(null);

  const dealerships = DEALERSHIPS_META.map((meta) => ({
    ...meta,
    title: t(`partnerDealershipsPage.items.${meta.key}.title`),
    amount: t(`partnerDealershipsPage.items.${meta.key}.amount`),
    term: t(`partnerDealershipsPage.items.${meta.key}.term`),
    rate: t(`partnerDealershipsPage.items.${meta.key}.rate`),
    cars: meta.hasCars ? t(`partnerDealershipsPage.items.${meta.key}.cars`) : null,
    kasko: t(`partnerDealershipsPage.items.${meta.key}.kasko`),
    address: t(`partnerDealershipsPage.items.${meta.key}.address`),
  }));

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Բովանդակության գլխավոր կոնտեյներ */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 md:pt-10 pb-16 text-left">
          {/* Հացի փշրանքներ (Breadcrumbs) */}
          <div className="text-xs text-gray-400 mb-4 md:mb-6 flex items-center gap-2 flex-wrap">
            <span aria-hidden="true">🏠</span>
            <span aria-hidden="true">›</span>
            <span className="text-gray-700 font-medium">
              {t('partnerDealershipsPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6">
            {t('partnerDealershipsPage.pageTitle')}
          </h1>

          {/* Ներածական տեքստեր */}
          <div className="space-y-4 text-xs sm:text-sm text-gray-600 mb-10 leading-relaxed">
            <p className="font-semibold text-neutral-800">
              {t('partnerDealershipsPage.introLead')}
            </p>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-neutral-900 mb-1">
                {t('partnerDealershipsPage.subTitle')}
              </h2>
              <p>{t('partnerDealershipsPage.marketDescription')}</p>
            </div>
            <p>{t('partnerDealershipsPage.loanTermsDescription')}</p>
            <p className="text-neutral-900 font-medium">
              {t('partnerDealershipsPage.belowPrompt')}
            </p>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-neutral-900 mb-6">
            {t('partnerDealershipsPage.infoHeading')}
          </h2>

          {/* Ակորդեոնների ցանկ */}
          <div className="space-y-4">
            {dealerships.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
                >
                  {/* Ակորդեոնի գլխամաս (Header) */}
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 bg-white hover:bg-gray-50 transition-colors text-left cursor-pointer font-bold text-neutral-900 text-sm sm:text-base"
                  >
                    <span>{item.title}</span>
                    <span
                      className={`transform transition-transform duration-300 text-purple-600 font-bold ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      ⌄
                    </span>
                  </button>

                  {/* Ակորդեոնի բովանդակություն (Body) */}
                  {isOpen && (
                    <div className="p-4 sm:p-6 bg-gray-50/50 border-t border-gray-200 space-y-3 text-xs sm:text-sm">
                      <p>
                        <strong className="text-neutral-900">
                          {t('partnerDealershipsPage.labels.amount')}{' '}
                        </strong>
                        {item.amount}
                      </p>
                      <p>
                        <strong className="text-neutral-900">
                          {t('partnerDealershipsPage.labels.term')}{' '}
                        </strong>
                        {item.term}
                      </p>
                      <p>
                        <strong className="text-neutral-900">
                          {t('partnerDealershipsPage.labels.rate')}{' '}
                        </strong>
                        {item.rate}
                      </p>
                      {item.cars && (
                        <p>
                          <strong className="text-neutral-900">
                            {t('partnerDealershipsPage.labels.cars')}{' '}
                          </strong>
                          {item.cars}
                        </p>
                      )}
                      <p>
                        <strong className="text-neutral-900">
                          {t('partnerDealershipsPage.labels.insurance')}{' '}
                        </strong>
                        <span className="text-green-700 font-semibold">{item.kasko}</span>
                      </p>
                      <div>
                        <strong className="text-neutral-900">
                          {t('partnerDealershipsPage.labels.address')}{' '}
                        </strong>
                        <p className="text-gray-600 whitespace-pre-line mt-1">{item.address}</p>
                      </div>
                      <p>
                        <strong className="text-neutral-900">
                          {t('partnerDealershipsPage.labels.phone')}{' '}
                        </strong>
                        {item.phone}
                      </p>
                      {item.website && (
                        <p>
                          <strong className="text-neutral-900">
                            {t('partnerDealershipsPage.labels.website')}{' '}
                          </strong>
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#6400dc] hover:underline"
                          >
                            {item.website}
                          </a>
                        </p>
                      )}

                      {/* Սրահի նկար */}
                      <div className="pt-3">
                        <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm max-w-xs h-40">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain p-2 hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}