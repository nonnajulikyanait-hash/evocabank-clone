import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';
import EvocaOnlineMobile from './evocaonlinemobile';

const INDIVIDUAL_GROUPS = [
  {
    key: 'loans',
    titleKey: 'individual.loans.title',
    items: [
      { key: 'loansMain', path: '/anhatvarker' },
      { key: 'creditHistory', path: '/credit-history-and-score' },
      { key: 'importantInfo', path: '/important-information' },
    ],
  },
  {
    key: 'cards',
    titleKey: 'individual.cards.title',
    items: [
      { key: 'cardsMain', path: '/qarter' },
      { key: 'cardIssuance', path: '/qarter' },
      { key: 'socialCards', path: '/qarter' },
      { key: 'evocaBenefits', path: '/qarter' },
    ],
  },
  {
    key: 'deposits',
    titleKey: 'individual.deposits.title',
    items: [
      { key: 'depositsMain', path: '/deposits' },
      { key: 'importantInfo', path: '/deposits' },
    ],
  },
  {
    key: 'accounts',
    titleKey: 'individual.accounts.title',
    items: [
      { key: 'savingsAccount', path: '/accounts' },
      { key: 'accountOpening', path: '/accounts' },
      { key: 'metalAccounts', path: '/accounts' },
      { key: 'nonResidentRemote', path: '/accounts' },
    ],
  },
  {
    key: 'transfers',
    titleKey: 'individual.transfers.title',
    items: [
      { key: 'moneyTransfers', path: '/transfers' },
      { key: 'paymentSystems', path: '/transfers' },
    ],
  },
  {
    key: 'securities',
    titleKey: 'individual.securities.title',
    items: [
      { key: 'investmentServices', path: '/securities' },
      { key: 'bonds', path: '/bonds' },
      { key: 'cdaServices', path: '/cda-services' },
      { key: 'repoTransactions', path: '/repo-reverse-repo' },
      { key: 'evocaInvest', path: '/evocainvest-service' },
    ],
  },
];

const INDIVIDUAL_DIRECT_LINKS = [
  { key: 'evocaSalary', path: '/evocasalary' },
  { key: 'evocaTouch', path: '/evocatouch' },
];

const BUSINESS_GROUPS = [
  {
    key: 'loans',
    titleKey: 'business.loans.title',
    items: [{ key: 'businessLoansMain', path: '/business-loans' }],
  },
  {
    key: 'leasing',
    titleKey: 'business.leasing.title',
    items: [
      { key: 'evocaLeasing', path: '/leasing' },
      { key: 'specialOffer', path: '/special-offer' },
    ],
  },
  {
    key: 'accounts',
    titleKey: 'business.accounts.title',
    items: [
      { key: 'accountOpening', path: '/business-accounts' },
      { key: 'metalAccounts', path: '/business-unallocated-metal-accounts' },
    ],
  },
  {
    key: 'deposits',
    titleKey: 'business.deposits.title',
    items: [{ key: 'classicDeposit', path: '/business-deposits' }],
  },
  {
    key: 'securitiesMarket',
    titleKey: 'business.securitiesMarket.title',
    items: [
      { key: 'investmentServices', path: '/business-securities' },
      { key: 'bonds', path: '/bonds' },
      { key: 'cdaServices', path: '/cda-services' },
      { key: 'repoTransactions', path: '/repo-reverse-repo' },
      { key: 'evocaInvest', path: '/evocainvest-service' },
    ],
  },
  {
    key: 'tradeFinance',
    titleKey: 'business.tradeFinance.title',
    items: [
      { key: 'guarantee', path: '/trade-finance' },
      { key: 'factoringFinancing', path: '/factoring' },
      { key: 'letterOfCredit', path: '/creditive' },
      { key: 'collection', path: '/inkaso' },
    ],
  },
  {
    key: 'digital',
    titleKey: 'business.digital.title',
    items: [
      { key: 'vPosTerminal', path: '/dijital' },
      { key: 'posTerminal', path: '/terminal' },
      { key: 'tariffs', path: '/sakagner' },
      { key: 'terminalApplication', path: '/hayt' },
      { key: 'mobilePos', path: '/mobilepos' },
    ],
  },
  {
    key: 'other',
    titleKey: 'business.other.title',
    items: [
      { key: 'safeDepositBoxes', path: '/footerpahatuper' },
      { key: 'transfers', path: '/aylpoxancumner' },
    ],
  },
  {
    key: 'instantPayments',
    titleKey: 'business.instantPayments.title',
    items: [{ key: 'instantPaymentsMain', path: '/akntartayinvcharumner' }],
  },
];

const COLUMN3_SECTIONS = [
  {
    key: 'aboutUs',
    headerKey: 'aboutUs.header',
    items: [
      { key: 'aboutEvoca', path: '/mer-masin' },
      { key: 'general', path: '/mer-masin' },
      { key: 'structure', path: '/mer-masin/karucvacq' },
      { key: 'shareholders', path: '/mer-masin/bajneterer' },
      { key: 'management', path: '/mer-masin/xekavarutyun' },
      { key: 'partners', path: '/mer-masin/gortsynkerner' },
      { key: 'awards', path: '/mer-masin/mrcanakner' },
      { key: 'csr', path: '/mer-masin/csr' },
      { key: 'evocaGroup', path: '/mer-masin/xumb' },
    ],
  },
  {
    key: 'tariffs',
    headerKey: 'tariffs.header',
    items: [
      { key: 'loansIndividuals', path: '/sakagner' },
      { key: 'loansLegalEntities', path: '/sakagner' },
      { key: 'commissionTariffs', path: '/sakagner' },
      { key: 'depositTariffs', path: '/sakagner' },
      { key: 'archive', path: '/arxiv' },
    ],
  },
  {
    key: 'reports',
    headerKey: 'reports.header',
    items: [
      { key: 'auditOpinion', path: '/hashvetvutyunner' },
      { key: 'financialReports', path: '/finansakan' },
      { key: 'forInvestors', path: '/nerdroxner' },
      { key: 'semiAnnualReport', path: '/kisamyakayin' },
      { key: 'annualReport', path: '/mermasintarekan' },
    ],
  },
  {
    key: 'otherSections',
    headerKey: 'otherSections.header',
    items: [
      { key: 'announcements', path: '/haytararutyunner' },
      { key: 'news', path: '/norutyunner' },
      { key: 'blog', path: '/blog' },
      { key: 'career', path: '/kariera' },
      { key: 'evocaLife', path: '/aravelutyunner' },
      { key: 'faq', path: '/harcer' },
      { key: 'howToGetHired', path: '/yndunum' },
      { key: 'jobsAndInternships', path: '/praktika' },
      { key: 'evocaBridge', path: '/evocabridge' },
    ],
  },
];

export default function Kayqiqartez() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleRouteChange = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Բովանդակության գլխավոր կոնտեյներ */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12 text-left">
          {/* Հացի փշրանքներ (Breadcrumbs) */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span aria-hidden="true">🏠</span> {'> '}{' '}
            <span className="text-gray-700 font-medium">
              {t('kayqiqartezPage.breadcrumb')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-8 md:mb-10">
            {t('kayqiqartezPage.pageTitle')}
          </h1>

          {/* Քարտեզի բովանդակություն */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 text-xs sm:text-sm">
            {/* Սյուն 1: Անհատ */}
            <div className="space-y-6">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-[#6400dc] mb-3 pb-2 border-b border-gray-200">
                  {t('kayqiqartezPage.individual.header')}
                </h2>
              </div>

              {INDIVIDUAL_GROUPS.map((group) => (
                <div key={group.key}>
                  <h3 className="font-bold text-neutral-900 mb-2">
                    {t(`kayqiqartezPage.${group.titleKey}`)}
                  </h3>
                  <ul className="space-y-1.5 text-gray-600">
                    {group.items.map((item) => (
                      <li key={`${group.key}-${item.key}-${item.path}`}>
                        <button
                          type="button"
                          onClick={() => handleRouteChange(item.path)}
                          className="hover:text-[#6400dc] bg-transparent border-0 cursor-pointer p-0 text-left"
                        >
                          {t(
                            `kayqiqartezPage.individual.${group.key}.items.${item.key}`
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="space-y-2">
                {INDIVIDUAL_DIRECT_LINKS.map((link) => (
                  <button
                    key={link.key}
                    type="button"
                    onClick={() => handleRouteChange(link.path)}
                    className="block font-bold text-neutral-900 hover:text-[#6400dc] bg-transparent border-0 cursor-pointer p-0 text-left"
                  >
                    {t(`kayqiqartezPage.individual.directLinks.${link.key}`)}
                  </button>
                ))}
              </div>
            </div>

            {/* Սյուն 2: Բիզնես */}
            <div className="space-y-6">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-[#6400dc] mb-3 pb-2 border-b border-gray-200">
                  {t('kayqiqartezPage.business.header')}
                </h2>
              </div>

              {BUSINESS_GROUPS.map((group) => (
                <div key={group.key}>
                  <h3 className="font-bold text-neutral-900 mb-2">
                    {t(`kayqiqartezPage.${group.titleKey}`)}
                  </h3>
                  <ul className="space-y-1.5 text-gray-600">
                    {group.items.map((item) => (
                      <li key={`${group.key}-${item.key}-${item.path}`}>
                        <button
                          type="button"
                          onClick={() => handleRouteChange(item.path)}
                          className="hover:text-[#6400dc] bg-transparent border-0 cursor-pointer p-0 text-left"
                        >
                          {t(
                            `kayqiqartezPage.business.${group.key}.items.${item.key}`
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Սյուն 3: Մեր մասին, Սակագներ, Հաշվետվություններ և այլն */}
            <div className="space-y-6">
              {COLUMN3_SECTIONS.map((section) => (
                <div key={section.key}>
                  <h2 className="text-lg sm:text-xl font-black text-[#6400dc] mb-3 pb-2 border-b border-gray-200">
                    {t(`kayqiqartezPage.${section.headerKey}`)}
                  </h2>
                  <ul className="space-y-1.5 text-gray-600">
                    {section.items.map((item) => (
                      <li key={`${section.key}-${item.key}-${item.path}`}>
                        <button
                          type="button"
                          onClick={() => handleRouteChange(item.path)}
                          className="hover:text-[#6400dc] bg-transparent border-0 cursor-pointer p-0 text-left"
                        >
                          {t(
                            `kayqiqartezPage.${section.key}.items.${item.key}`
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Տեղադրված են EvocaOnlineMobile և Footer բաղադրիչները */}
        <EvocaOnlineMobile />
      </div>

      <Footer />
    </div>
  );
}