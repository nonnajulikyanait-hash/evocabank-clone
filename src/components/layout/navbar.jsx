import React, { useState, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const getLangLabelFromCode = (code) => {
  if (!code) return 'ENG';
  if (code.startsWith('hy')) return 'ՀԱՅ';
  if (code.startsWith('ru')) return 'РУС';
  return 'ENG';
};

const SEARCH_ITEMS = [
  { label: 'Վարկեր', to: '/loans', keywords: 'վարկ loan кредит varker' },
  { label: 'Քարտեր', to: '/qarter', keywords: 'քարտ card visa mastercard карта' },
  { label: 'Ավանդներ', to: '/deposits', keywords: 'ավանդ deposit вклад' },
  { label: 'Հաշիվներ', to: '/accounts', keywords: 'հաշիվ account счет' },
  { label: 'Փոխանցումներ', to: '/transfers', keywords: 'փոխանցում transfer перевод' },
  { label: 'Արժեթղթեր', to: '/securities', keywords: 'արժեթուղթ securities bonds ценные' },
  { label: 'EvocaSALARY', to: '/evocasalary', keywords: 'salary աշխատավարձ зарплата' },
  { label: 'EvocaTOUCH', to: '/evocatouch', keywords: 'touch mobile app հավելված' },
  { label: 'Հասցեներ և մասնաճյուղեր', to: '/qartez', keywords: 'հասցե մասնաճյուղ բանկոմատ branch atm адрес' },
  { label: 'Բիզնես վարկեր', to: '/business-loans', keywords: 'բիզնես business' },
  { label: 'Լիզինգ', to: '/leasing', keywords: 'լիզինգ leasing лизинг' },
  { label: 'Մեր մասին', to: '/mer-masin', keywords: 'մեր մասին about о нас' },
  { label: 'Նորություններ', to: '/norutyunner', keywords: 'նորություն news новости' },
  { label: 'Բլոգ', to: '/blog', keywords: 'բլոգ blog блог' },
  { label: 'Կարիերա', to: '/kariera', keywords: 'կարիերա աշխատանք career job' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  // Dropdown states
  const [isOnlineAppOpen, setIsOnlineAppOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(() =>
    getLangLabelFromCode(i18n.language)
  );

  // Modal states
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  // Search modal state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = useMemo(() => {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return [];
  return SEARCH_ITEMS.filter((i) =>
    `${i.label} ${i.keywords}`.toLowerCase().includes(q)
  );
}, [searchQuery]);

  // Full Screen Mega Menu State
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenuTab, setActiveMenuTab] = useState('Anhat');

  const changeLanguage = (lng, langLabel) => {
    i18n.changeLanguage(lng);
    setCurrentLang(langLabel);
    setIsLangOpen(false);
  };

  const handleCallSubmit = (e) => {
    e.preventDefault();
    alert(`${t('navbarPage.callModal.sentAlert')}: +374 ${phoneNumber}`);
    setIsCallModalOpen(false);
    setPhoneNumber('');
  };

  const isMerMasinPage =
    location.pathname.startsWith('/mer-masin') ||
    location.pathname === '/hashvetvutyunner' ||
    location.pathname === '/haytararutyunner';

  const isKarieraPage =
    location.pathname.startsWith('/kariera') ||
    location.pathname === '/aravelutyunner' ||
    location.pathname === '/harcer' ||
    location.pathname === '/yndunum' ||
    location.pathname === '/praktika' ||
    location.pathname === '/usumnakan' ||
    location.pathname === '/evocabridge';

  const isNorutyunnerPage =
    location.pathname === '/norutyunner' ||
    location.pathname.startsWith('/bolor-norutyunner');

  const isBlogPage =
    location.pathname === '/blog' || location.pathname.startsWith('/blog/');

  const isEditorialPage = isNorutyunnerPage || isBlogPage;

  const isBusinessSection =
    !isMerMasinPage &&
    !isKarieraPage &&
    !isEditorialPage &&
    (location.pathname.startsWith('/business') ||
      location.pathname === '/biznesvarker' ||
      location.pathname === '/leasing' ||
      location.pathname === '/special-offer' ||
      location.pathname === '/business-accounts' ||
      location.pathname === '/business-unallocated-metal-accounts' ||
      location.pathname === '/business-deposits' ||
      location.pathname === '/business-securities' ||
      location.pathname === '/bonds' ||
      location.pathname === '/cda-services' ||
      location.pathname === '/repo-reverse-repo' ||
      location.pathname === '/evocainvest-service' ||
      location.pathname === '/trade-finance' ||
      location.pathname === '/factoring' ||
      location.pathname === '/creditive' ||
      location.pathname === '/inkaso' ||
      location.pathname === '/dijital' ||
      location.pathname === '/terminal' ||
      location.pathname === '/sakagner' ||
      location.pathname === '/hayt' ||
      location.pathname === '/mobilepos' ||
      location.pathname === '/ayl' ||
      location.pathname === '/aylpoxancumner');

  const isLoansPage =
    location.pathname.startsWith('/loans') || location.pathname.startsWith('/varker');
  const isCardsPage =
    location.pathname.startsWith('/cards') || location.pathname.startsWith('/qarter');
  const isDepositsPage =
    location.pathname.startsWith('/deposits') || location.pathname.startsWith('/avandner');
  const isAccountsPage =
    location.pathname.startsWith('/accounts') || location.pathname.startsWith('/hashivner');
  const isTransfersPage =
    location.pathname.startsWith('/transfers') || location.pathname.startsWith('/poxancumner');
  const isSecuritiesPage =
    location.pathname.startsWith('/securities') ||
    location.pathname.startsWith('/arjetghter');
  const isSalaryPage = location.pathname.startsWith('/evocasalary');
  const isTouchPage = location.pathname.startsWith('/evocatouch');

  const isLeasingSub =
    location.pathname === '/leasing' || location.pathname === '/special-offer';
  const isAccountsSub =
    location.pathname === '/business-accounts' ||
    location.pathname === '/business-unallocated-metal-accounts';
  const isSecuritiesSub =
    location.pathname === '/business-securities' ||
    location.pathname === '/bonds' ||
    location.pathname === '/cda-services' ||
    location.pathname === '/repo-reverse-repo' ||
    location.pathname === '/evocainvest-service';
  const isTradeFinanceSub =
    location.pathname === '/trade-finance' ||
    location.pathname === '/factoring' ||
    location.pathname === '/creditive' ||
    location.pathname === '/inkaso';
  const isDijitalSub =
    location.pathname === '/dijital' ||
    location.pathname === '/terminal' ||
    location.pathname === '/sakagner' ||
    location.pathname === '/hayt' ||
    location.pathname === '/mobilepos';
  const isAylSub =
    location.pathname === '/ayl' || location.pathname === '/aylpoxancumner';

  const isAnhatPage =
    !isBusinessSection &&
    !isMerMasinPage &&
    !isKarieraPage &&
    !isEditorialPage;

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50 font-sans">
      {/* Top Bar */}
      <div className="bg-[#f8f9fa] border-b border-gray-100 text-[11px] text-gray-600 py-1.5 px-4 md:px-8">
        <div className="container mx-auto flex justify-between items-center">
          <div className="hidden lg:flex gap-5 font-normal">
            <Link
              to="/"
              className={`pb-1 cursor-pointer transition ${
                isAnhatPage
                  ? 'text-[#6400dc] border-b-2 border-[#6400dc] font-semibold'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.individual')}
            </Link>

            <span
              onClick={() => navigate('/business-loans')}
              className={`cursor-pointer transition ${
                isBusinessSection
                  ? 'text-[#6400dc] border-b-2 border-[#6400dc] font-semibold'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.business')}
            </span>

            <Link
              to="/akntartayinvcharumner"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6400dc] transition cursor-pointer"
            >
              {t('nav.instantPayments')}
            </Link>

            <Link
              to="/mer-masin"
              className={`transition ${
                isMerMasinPage
                  ? 'text-[#6400dc] font-semibold border-b-2 border-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.aboutUs')}
            </Link>

            <Link
              to="/norutyunner"
              className={`transition ${
                isNorutyunnerPage
                  ? 'text-[#6400dc] font-semibold border-b-2 border-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.news')}
            </Link>

            <Link
              to="/blog"
              className={`transition ${
                isBlogPage
                  ? 'text-[#6400dc] font-semibold border-b-2 border-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.blog')}
            </Link>

            <Link
              to="/kariera"
              className={`transition ${
                isKarieraPage
                  ? 'text-[#6400dc] font-semibold border-b-2 border-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.career')}
            </Link>
          </div>

          <div className="flex items-center justify-between w-full lg:w-auto">
            <div className="lg:hidden flex items-center gap-3">
              <Link to="/" className="text-sm font-bold text-neutral-900">
                {t('nav.individual')}
              </Link>
              <span
                onClick={() => navigate('/business-loans')}
                className="text-sm font-bold text-gray-500 cursor-pointer"
              >
                {t('nav.business')}
              </span>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 ml-auto">
              {/* Առցանց հայտեր Dropdown */}
              <div
                className="relative hidden sm:block"
                onMouseEnter={() => setIsOnlineAppOpen(true)}
                onMouseLeave={() => setIsOnlineAppOpen(false)}
              >
                <span className="text-[#6400dc] font-medium cursor-pointer flex items-center gap-1 select-none py-1 text-xs">
                  {t('nav.onlineApps')} ▾
                </span>
                {isOnlineAppOpen && (
                  <div className="absolute right-0 top-full w-52 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50 text-neutral-800 text-xs">
                    <Link
                      to="/smuz-varkavorum"
                      className="block px-4 py-2 hover:bg-purple-50 hover:text-[#6400dc] transition"
                    >
                      {t('navbarPage.onlineAppsMenu.smeLoans')}
                    </Link>
                    <Link
                      to="/qarter"
                      state={{ cardTitle: 'Visa Infinite' }}
                      className="block px-4 py-2 hover:bg-purple-50 hover:text-[#6400dc] transition"
                    >
                      {t('navbarPage.onlineAppsMenu.visaInfinite')}
                    </Link>
                    <Link
                      to="/qarter"
                      state={{ cardTitle: 'Mastercard Gold' }}
                      className="block px-4 py-2 hover:bg-purple-50 hover:text-[#6400dc] transition"
                    >
                      {t('navbarPage.onlineAppsMenu.mastercardGold')}
                    </Link>
                    <Link
                      to="/qarter"
                      state={{ cardTitle: 'Visa Gold' }}
                      className="block px-4 py-2 hover:bg-purple-50 hover:text-[#6400dc] transition"
                    >
                      {t('navbarPage.onlineAppsMenu.visaGold')}
                    </Link>
                  </div>
                )}
              </div>

              {/* Հետադարձ կապ Dropdown */}
              <div
                className="relative hidden md:block"
                onMouseEnter={() => setIsFeedbackOpen(true)}
                onMouseLeave={() => setIsFeedbackOpen(false)}
              >
                <span className="text-[#6400dc] font-medium cursor-pointer flex items-center gap-1 select-none py-1 text-xs">
                  {t('nav.feedback')} ▾
                </span>
                {isFeedbackOpen && (
                  <div className="absolute right-0 top-full w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50 text-neutral-800 text-xs font-semibold">
                    <div className="px-4 py-2 hover:bg-purple-50 hover:text-[#6400dc] transition cursor-pointer">
                      +374 10 605555
                    </div>
                    <div className="px-4 py-2 hover:bg-purple-50 hover:text-[#6400dc] transition cursor-pointer">
                      +374 98 205555
                    </div>
                    <div className="px-4 py-2 hover:bg-purple-50 hover:text-[#6400dc] transition cursor-pointer">
                      +374 99 605555
                    </div>
                    <div className="px-4 py-2 hover:bg-purple-50 hover:text-[#6400dc] transition cursor-pointer border-t border-gray-100 mt-1 pt-2">
                      8444
                    </div>
                    <div
                      onClick={() => {
                        setIsFeedbackOpen(false);
                        setIsCallModalOpen(true);
                      }}
                      className="px-4 py-2 hover:bg-purple-50 hover:text-[#6400dc] transition cursor-pointer text-[#6400dc]"
                    >
                      {t('nav.orderCall')}
                    </div>
                  </div>
                )}
              </div>

              {/* Icons */}
              <div className="flex items-center gap-3 sm:gap-4 text-gray-500 ml-2">
                <Link to="/qartez" className="cursor-pointer inline-flex items-center">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwoY50aiSYY_HihVHo6AXDde2PN9vsQfWiQwCE0ZLCaA&s=10"
                    alt={t('navbarPage.icons.locationAlt')}
                    className="w-4 h-4 sm:w-5 sm:h-5 object-contain opacity-70 hover:opacity-100 transition"
                  />
                </Link>

                <Link
                  to="/footerharcer"
                  className="cursor-pointer inline-flex items-center hidden sm:inline-flex"
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZgomt6LOx3Q5D-yOJFdIXXizAzApLiU8yT4Zm7KzRXg&s=10"
                    alt={t('navbarPage.icons.helpAlt')}
                    className="w-4 h-4 sm:w-5 sm:h-5 object-contain opacity-70 hover:opacity-100 transition"
                  />
                </Link>

                {/* Search Icon */}
                <span
                  onClick={() => setIsSearchOpen(true)}
                  className="cursor-pointer inline-flex items-center"
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI4s9QViADSn4yd8_bLjD2XGOAliNo3bNdcshMRvmTVg&s=10"
                    alt={t('navbarPage.icons.searchAlt')}
                    className="w-4 h-4 sm:w-5 sm:h-5 object-contain opacity-70 hover:opacity-100 transition"
                  />
                </span>

                {/* Language dropdown */}
                <div
                  className="relative hidden sm:block"
                  onMouseEnter={() => setIsLangOpen(true)}
                  onMouseLeave={() => setIsLangOpen(false)}
                >
                  <span className="cursor-pointer inline-flex items-center">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTytoBQmKQaYjpTL6CJlzRNSlEjF-zMFM7LbiFgIMygzQ&s=10"
                      alt={t('navbarPage.icons.languageAlt')}
                      className="w-4 h-4 sm:w-5 sm:h-5 object-contain opacity-70 hover:opacity-100 transition"
                    />
                  </span>

                  {isLangOpen && (
                    <div className="absolute right-0 top-full w-24 bg-[#6400dc] text-white rounded-xl shadow-xl py-2 z-50 text-xs font-bold flex flex-col items-center space-y-1">
                      <div
                        onClick={() => changeLanguage('hy', 'ՀԱՅ')}
                        className={`w-full text-center py-1.5 cursor-pointer hover:bg-white/25 transition ${
                          currentLang === 'ՀԱՅ' ? 'bg-white/10 underline' : ''
                        }`}
                      >
                        ՀԱՅ
                      </div>
                      <div
                        onClick={() => changeLanguage('en', 'ENG')}
                        className={`w-full text-center py-1.5 cursor-pointer hover:bg-white/25 transition ${
                          currentLang === 'ENG' ? 'bg-white/10 underline' : ''
                        }`}
                      >
                        ENG
                      </div>
                      <div
                        onClick={() => changeLanguage('ru', 'РУС')}
                        className={`w-full text-center py-1.5 cursor-pointer hover:bg-white/25 transition ${
                          currentLang === 'РУС' ? 'bg-white/10 underline' : ''
                        }`}
                      >
                        РУС
                      </div>
                    </div>
                  )}
                </div>

                {/* Menu icon - Opens Mega Menu Overlay */}
                <span
                  onClick={() => setIsMenuOpen(true)}
                  className="cursor-pointer inline-flex items-center"
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSskqKoU9CXrPFsrcvFQPYZqweeHfycPcnR-DJtSABUHg&s=10"
                    alt={t('navbarPage.icons.menuAlt')}
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain opacity-70 hover:opacity-100 transition"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto py-3 px-4 md:px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-1.5 cursor-pointer">
          <span className="text-2xl font-black text-[#6400dc] tracking-tighter">evoca</span>
          <span className="w-2 h-2 bg-[#6400dc] rounded-full" />
        </Link>

        {isKarieraPage ? (
          <nav className="hidden lg:flex items-center gap-8 text-[13px] font-bold text-gray-800">
            <Link
              to="/kariera"
              className={`transition ${
                location.pathname === '/kariera' ||
                location.pathname === '/aravelutyunner' ||
                location.pathname === '/harcer' ||
                location.pathname === '/yndunum'
                  ? 'text-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('navbarPage.mainNav.evocaLife')}
            </Link>
            <Link
              to="/praktika"
              className={`transition ${
                location.pathname === '/praktika' ||
                location.pathname === '/usumnakan' ||
                location.pathname === '/evocabridge'
                  ? 'text-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('navbarPage.mainNav.workAndInternship')}
            </Link>
          </nav>
        ) : isMerMasinPage ? (
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-bold text-gray-800">
            <Link
              to="/mer-masin"
              className={`transition ${
                location.pathname === '/mer-masin' ||
                (location.pathname.startsWith('/mer-masin/') &&
                  location.pathname !== '/hashvetvutyunner')
                  ? 'text-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('aboutUsPage.breadcrumb.aboutEvoca')}
            </Link>
            <Link
              to="/hashvetvutyunner"
              className={`transition ${
                location.pathname === '/hashvetvutyunner'
                  ? 'text-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('navbarPage.mainNav.reports')}
            </Link>
            <Link
              to="/haytararutyunner"
              className={`transition ${
                location.pathname === '/haytararutyunner'
                  ? 'text-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('navbarPage.mainNav.announcements')}
            </Link>
          </nav>
        ) : isEditorialPage ? null : isBusinessSection ? (
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-bold text-gray-800 overflow-x-auto whitespace-nowrap">
            <Link
              to="/business-loans"
              className={`transition ${
                location.pathname === '/business-loans'
                  ? 'text-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.loans')}
            </Link>
            <Link
              to="/leasing"
              className={`transition ${
                isLeasingSub ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.leasing')}
            </Link>
            <Link
              to="/business-accounts"
              className={`transition ${
                isAccountsSub ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.accounts')}
            </Link>
            <Link
              to="/business-deposits"
              className={`transition ${
                location.pathname === '/business-deposits'
                  ? 'text-[#6400dc]'
                  : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.deposits')}
            </Link>
            <Link
              to="/business-securities"
              className={`transition ${
                isSecuritiesSub ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.securities')}
            </Link>
            <Link
              to="/trade-finance"
              className={`transition ${
                isTradeFinanceSub ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.tradeFinance')}
            </Link>
            <Link
              to="/dijital"
              className={`transition ${
                isDijitalSub ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.digital')}
            </Link>
            <Link
              to="/ayl"
              className={`transition ${
                location.pathname === '/ayl' ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.other')}
            </Link>
          </nav>
        ) : (
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-bold text-gray-800">
            <Link
              to="/loans"
              className={`transition ${
                isLoansPage ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.loans')}
            </Link>
            <Link
              to="/qarter"
              className={`transition ${
                isCardsPage ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.cards')}
            </Link>
            <Link
              to="/deposits"
              className={`transition ${
                isDepositsPage ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.deposits')}
            </Link>
            <Link
              to="/accounts"
              className={`transition ${
                isAccountsPage ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.accounts')}
            </Link>
            <Link
              to="/transfers"
              className={`transition ${
                isTransfersPage ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.transfers')}
            </Link>
            <Link
              to="/securities"
              className={`transition ${
                isSecuritiesPage ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              {t('nav.securities')}
            </Link>
            <Link
              to="/evocasalary"
              className={`transition ${
                isSalaryPage ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              EvocaSALARY
            </Link>
            <Link
              to="/evocatouch"
              className={`transition ${
                isTouchPage ? 'text-[#6400dc]' : 'hover:text-[#6400dc]'
              }`}
            >
              EvocaTOUCH
            </Link>
          </nav>
        )}

        <Link
          to="/evocaonline"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#6400dc] hover:bg-opacity-90 text-white font-bold text-[11px] px-4 py-2 rounded-full transition shadow-sm cursor-pointer inline-block text-center shrink-0"
        >
          {t('nav.evocaOnline')}
        </Link>
      </div>

      {/* Sub-Bar */}
      {isBusinessSection && (
        <div className="bg-[#6400dc] text-white px-4 md:px-12 text-xs font-bold border-b border-white">
          <div className="container mx-auto pl-2 md:pl-6 flex gap-6 md:gap-8 items-center h-12 overflow-x-auto whitespace-nowrap scrollbar-none">
            {isDijitalSub ? (
              <>
                <Link
                  to="/dijital"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/dijital'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.digital.vpos')}
                </Link>
                <Link
                  to="/terminal"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/terminal'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.digital.pos')}
                </Link>
                <Link
                  to="/sakagner"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/sakagner'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.digital.tariffs')}
                </Link>
                <Link
                  to="/hayt"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/hayt'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.digital.application')}
                </Link>
                <Link
                  to="/mobilepos"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/mobilepos'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.digital.mpos')}
                </Link>
              </>
            ) : isAylSub ? (
              <>
                <Link
                  to="/ayl"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/ayl'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.other.safeBoxes')}
                </Link>
                <Link
                  to="/aylpoxancumner"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/aylpoxancumner'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.other.transfers')}
                </Link>
              </>
            ) : isLeasingSub ? (
              <>
                <Link
                  to="/leasing"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/leasing'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.leasing.evocaLeasing')}
                </Link>
                <Link
                  to="/special-offer"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/special-offer'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.leasing.specialOffer')}
                </Link>
              </>
            ) : isAccountsSub ? (
              <>
                <Link
                  to="/business-accounts"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/business-accounts'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.accounts.openAndMaintain')}
                </Link>
                <Link
                  to="/business-unallocated-metal-accounts"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/business-unallocated-metal-accounts'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.accounts.metalAccounts')}
                </Link>
              </>
            ) : isSecuritiesSub ? (
              <>
                <Link
                  to="/business-securities"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/business-securities'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.securities.investmentServices')}
                </Link>
                <Link
                  to="/bonds"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/bonds'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.securities.bonds')}
                </Link>
                <Link
                  to="/cda-services"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/cda-services'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.securities.cda')}
                </Link>
                <Link
                  to="/repo-reverse-repo"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/repo-reverse-repo'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.securities.repo')}
                </Link>
                <Link
                  to="/evocainvest-service"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/evocainvest-service'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.securities.evocaInvest')}
                </Link>
              </>
            ) : isTradeFinanceSub ? (
              <>
                <Link
                  to="/trade-finance"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/trade-finance'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.tradeFinance.guarantee')}
                </Link>
                <Link
                  to="/factoring"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/factoring'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.tradeFinance.factoring')}
                </Link>
                <Link
                  to="/creditive"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/creditive'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.tradeFinance.letterOfCredit')}
                </Link>
                <Link
                  to="/inkaso"
                  className={`h-full flex items-center transition shrink-0 ${
                    location.pathname === '/inkaso'
                      ? 'border-b-2 border-white text-white font-black'
                      : 'text-purple-200 hover:text-white'
                  }`}
                >
                  {t('subNav.tradeFinance.collection')}
                </Link>
              </>
            ) : (
              <div className="h-full flex items-center border-b-2 border-white text-white font-black shrink-0">
                {location.pathname === '/business-deposits'
                  ? t('subNav.businessDeposits')
                  : t('subNav.businessLoans')}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full-Screen Mega Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col lg:flex-row bg-black overflow-y-auto">
          {/* Left Dark Sidebar */}
          <div className="w-full lg:w-1/3 bg-[#0a0a0c] text-white flex flex-col justify-between p-6 sm:p-12 relative border-b lg:border-b-0 lg:border-r border-white/10 shrink-0">
            <div>
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="inline-block mb-8 sm:mb-16"
              >
                <span className="text-3xl font-black text-white tracking-tighter">evoca</span>
                <span className="w-2.5 h-2.5 bg-[#6400dc] rounded-full inline-block ml-1" />
              </Link>

              <div className="flex flex-col space-y-4 sm:space-y-6 text-lg sm:text-xl font-extrabold">
                <button
                  type="button"
                  onClick={() => setActiveMenuTab('Anhat')}
                  className={`text-left transition cursor-pointer ${
                    activeMenuTab === 'Anhat'
                      ? 'text-[#6400dc]'
                      : 'text-white hover:text-purple-300'
                  }`}
                >
                  {t('nav.individual')}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMenuTab('Business')}
                  className={`text-left transition cursor-pointer ${
                    activeMenuTab === 'Business'
                      ? 'text-[#6400dc]'
                      : 'text-white hover:text-purple-300'
                  }`}
                >
                  {t('nav.business')}
                </button>
                <Link
                  to="/akntartayinvcharumner"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-left text-white hover:text-purple-300 transition"
                >
                  {t('nav.instantPayments')}
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveMenuTab('MerMasin')}
                  className={`text-left transition cursor-pointer ${
                    activeMenuTab === 'MerMasin'
                      ? 'text-[#6400dc]'
                      : 'text-white hover:text-purple-300'
                  }`}
                >
                  {t('nav.aboutUs')}
                </button>
                <Link
                  to="/norutyunner"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-left text-white hover:text-purple-300 transition"
                >
                  {t('nav.news')}
                </Link>
                <Link
                  to="/blog"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-left text-white hover:text-purple-300 transition"
                >
                  {t('nav.blog')}
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveMenuTab('Kariera')}
                  className={`text-left transition cursor-pointer ${
                    activeMenuTab === 'Kariera'
                      ? 'text-[#6400dc]'
                      : 'text-white hover:text-purple-300'
                  }`}
                >
                  {t('nav.career')}
                </button>
              </div>
            </div>
          </div>

          {/* Right Purple Content Panel */}
          <div className="w-full lg:w-2/3 bg-[#6400dc] text-white p-6 sm:p-16 relative overflow-y-auto flex flex-col justify-between text-left">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 sm:top-8 sm:right-8 text-white hover:opacity-80 text-3xl font-bold cursor-pointer"
            >
              ✕
            </button>

            {/* Dynamic Content Based on Active Menu Tab */}
            <div className="mt-8 sm:mt-0">
              {activeMenuTab === 'Anhat' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 text-sm">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">{t('nav.loans')}</h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/loans"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('nav.loans')}
                        </Link>
                        <Link
                          to="/varker"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.loanHistoryScore')}
                        </Link>
                        <Link
                          to="/loans"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.importantInfo')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.deposits')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/deposits"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('nav.deposits')}
                        </Link>
                        <Link
                          to="/deposits"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.importantInfo')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.transfers')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/transfers"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.moneyTransfers')}
                        </Link>
                        <Link
                          to="/transfers"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.paymentSystems')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <Link
                        to="/evocasalary"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-lg sm:text-xl font-black block hover:underline"
                      >
                        EvocaSALARY
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">{t('nav.cards')}</h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/qarter"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('nav.cards')}
                        </Link>
                        <Link
                          to="/qarter"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.cardIssuanceMaintenance')}
                        </Link>
                        <Link
                          to="/qarter"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.socialSecurityCards')}
                        </Link>
                        <Link
                          to="/qarter"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          Evoca Benefits
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.accounts')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/accounts"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.evocaSavingsAccount')}
                        </Link>
                        <Link
                          to="/accounts"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.accountOpeningMaintenance')}
                        </Link>
                        <Link
                          to="/accounts"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.unallocatedMetalAccounts')}
                        </Link>
                        <Link
                          to="/accounts"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.individual.nonResidentRemoteService')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.securities')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/securities"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.investmentServices')}
                        </Link>
                        <Link
                          to="/bonds"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.bonds')}
                        </Link>
                        <Link
                          to="/cda-services"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.cda')}
                        </Link>
                        <Link
                          to="/repo-reverse-repo"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.repo')}
                        </Link>
                        <Link
                          to="/evocainvest-service"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.evocaInvest')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <Link
                        to="/evocatouch"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-lg sm:text-xl font-black block hover:underline"
                      >
                        EvocaTOUCH
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {activeMenuTab === 'Business' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 text-sm">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">{t('nav.loans')}</h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/business-loans"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.business.businessLoans')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.accounts')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/business-accounts"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.accounts.openAndMaintain')}
                        </Link>
                        <Link
                          to="/business-unallocated-metal-accounts"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.accounts.metalAccounts')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('navbarPage.megaMenu.business.securitiesMarket')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/business-securities"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.investmentServices')}
                        </Link>
                        <Link
                          to="/bonds"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.bonds')}
                        </Link>
                        <Link
                          to="/cda-services"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.cda')}
                        </Link>
                        <Link
                          to="/repo-reverse-repo"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.repo')}
                        </Link>
                        <Link
                          to="/evocainvest-service"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.securities.evocaInvest')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.digital')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/dijital"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.business.vposTerminal')}
                        </Link>
                        <Link
                          to="/terminal"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.business.posTerminal')}
                        </Link>
                        <Link
                          to="/sakagner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.digital.tariffs')}
                        </Link>
                        <Link
                          to="/hayt"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.business.terminalApplication')}
                        </Link>
                        <Link
                          to="/mobilepos"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.business.evocaMobilePos')}
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.leasing')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/leasing"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.leasing.evocaLeasing')}
                        </Link>
                        <Link
                          to="/special-offer"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.leasing.specialOffer')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.deposits')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/business-deposits"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.business.classicDeposit')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.tradeFinance')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/trade-finance"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.tradeFinance.guarantee')}
                        </Link>
                        <Link
                          to="/factoring"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.tradeFinance.factoring')}
                        </Link>
                        <Link
                          to="/creditive"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.tradeFinance.letterOfCredit')}
                        </Link>
                        <Link
                          to="/inkaso"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.tradeFinance.collection')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">{t('nav.other')}</h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/ayl"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.other.safeBoxes')}
                        </Link>
                        <Link
                          to="/aylpoxancumner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('subNav.other.transfers')}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeMenuTab === 'MerMasin' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 text-sm">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('nav.aboutUs')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/mer-masin"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('aboutUsPage.subnav.general')}
                        </Link>
                        <Link
                          to="/mer-masin/karucvacq"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('aboutUsPage.subnav.structure')}
                        </Link>
                        <Link
                          to="/mer-masin/bajneterer"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('aboutUsPage.subnav.shareholders')}
                        </Link>
                        <Link
                          to="/mer-masin/xekavarutyun"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('aboutUsPage.subnav.management')}
                        </Link>
                        <Link
                          to="/mer-masin/gortsynkerner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('aboutUsPage.subnav.partners')}
                        </Link>
                        <Link
                          to="/mer-masin/mrcanakner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('aboutUsPage.subnav.awards')}
                        </Link>
                        <Link
                          to="/mer-masin/csr"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('aboutUsPage.subnav.csr')}
                        </Link>
                        <Link
                          to="/mer-masin/xumb"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('aboutUsPage.subnav.group')}
                        </Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('navbarPage.mainNav.reports')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/hashvetvutyunner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.aboutUs.auditConclusion')}
                        </Link>
                        <Link
                          to="/hashvetvutyunner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.aboutUs.financialStatements')}
                        </Link>
                        <Link
                          to="/hashvetvutyunner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.aboutUs.forInvestors')}
                        </Link>
                        <Link
                          to="/hashvetvutyunner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.aboutUs.semiAnnualReport')}
                        </Link>
                        <Link
                          to="/hashvetvutyunner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.aboutUs.annualReport')}
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <Link
                        to="/haytararutyunner"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-lg sm:text-xl font-black block hover:underline"
                      >
                        {t('navbarPage.mainNav.announcements')}
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {activeMenuTab === 'Kariera' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 text-sm">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('navbarPage.mainNav.evocaLife')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/kariera"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.career.culture')}
                        </Link>
                        <Link
                          to="/aravelutyunner"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.career.benefits')}
                        </Link>
                        <Link
                          to="/harcer"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.career.faq')}
                        </Link>
                        <Link
                          to="/yndunum"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.career.howToJoin')}
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg sm:text-xl font-black mb-3">
                        {t('navbarPage.mainNav.workAndInternship')}
                      </h4>
                      <div className="flex flex-col space-y-2 opacity-80 text-xs">
                        <Link
                          to="/praktika"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.career.workAtEvoca')}
                        </Link>
                        <Link
                          to="/usumnakan"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          {t('navbarPage.megaMenu.career.educationalInternship')}
                        </Link>
                        <Link
                          to="/evocabridge"
                          onClick={() => setIsMenuOpen(false)}
                          className="hover:opacity-100"
                        >
                          EvocaBRIDGE
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search Modal Window */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 relative shadow-2xl space-y-6 text-left">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div className="flex items-center gap-3 w-full mr-4">
                <span className="text-gray-400 text-lg">🔍</span>
                <input
                  type="text"
                  autoFocus
                  placeholder={t('navbarPage.searchModal.placeholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-lg font-semibold text-neutral-900 focus:outline-none bg-transparent"
                />
              </div>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="text-gray-400 hover:text-gray-700 text-xl font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto text-sm text-gray-600">
  {searchQuery.trim() === '' ? (
    <p className="text-gray-400 text-center py-6">
      {t('navbarPage.searchModal.emptyPrompt')}
    </p>
  ) : searchResults.length === 0 ? (
    <p className="text-gray-400 text-center py-6">Ոչինչ չի գտնվել</p>
  ) : (
    <div className="space-y-2">
      {searchResults.map((item) => (
        <div
          key={item.to}
          onClick={() => {
            setIsSearchOpen(false);
            setSearchQuery('');
            navigate(item.to);
          }}
          className="p-3 hover:bg-purple-50 rounded-xl cursor-pointer transition flex justify-between items-center"
        >
          <span className="font-semibold text-neutral-900">{item.label}</span>
          <span className="text-xs text-[#6400dc]">➔</span>
        </div>
      ))}
    </div>
  )}
</div>
          </div>
        </div>
      )}

      {/* Hetadardz Zangi Patver Modal */}
      {isCallModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 relative shadow-2xl space-y-6 text-left">
            <button
              type="button"
              onClick={() => setIsCallModalOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-700 text-xl font-bold cursor-pointer"
            >
              ✕
            </button>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-neutral-950">
                {t('navbarPage.callModal.title')}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                {t('navbarPage.callModal.description')}
              </p>
            </div>

            <form onSubmit={handleCallSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-700 block">
                  {t('navbarPage.callModal.phoneLabel')}
                </label>
                <div className="flex">
                  <span className="bg-gray-100 border border-r-0 border-gray-300 rounded-l-xl px-3 py-3 text-xs text-gray-600 flex items-center font-bold">
                    +374
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder={t('navbarPage.callModal.phonePlaceholder')}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full border border-gray-300 rounded-r-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                  />
                </div>
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  className="bg-[#6400dc] hover:bg-opacity-90 text-white font-bold text-xs uppercase px-8 py-3.5 rounded-xl transition shadow-sm cursor-pointer w-full"
                >
                  {t('navbarPage.callModal.submitBtn')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}