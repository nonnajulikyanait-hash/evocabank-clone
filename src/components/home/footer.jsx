import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const PARTNERS_META = [
  { id: 1, url: 'https://www.evoca.am/img/temp/partners/partner-1.png', link: 'https://www.cba.am/hy/' },
  { id: 2, url: 'https://www.evoca.am/img/temp/partners/partner-2.png', link: 'https://fsm.am/' },
  { id: 3, url: 'https://www.evoca.am/img/temp/partners/partner-6.png', link: 'https://www.fininfo.am/' },
  { id: 4, url: 'https://www.evoca.am/img/temp/partners/partner-3.png', link: 'https://www.abcfinance.am/' },
  { id: 5, url: 'https://www.evoca.am/img/temp/partners/partner-4.png', link: 'https://adgf.am/' },
  { id: 6, url: 'https://www.evoca.am/img/temp/partners/partner-5-new.png', link: 'https://www.arca.am/' },
  { id: 7, url: 'https://www.evoca.am/img/temp/partners/partner-7.png', link: 'https://acra.am/' },
];

const ABOUT_LINKS = [
  { key: 'aboutUs', path: '/mer-masin' },
  { key: 'management', path: '/mer-masin/xekavarutyun' },
  { key: 'shareholders', path: '/mer-masin/bajneterer' },
  { key: 'reports', path: '/hashvetvutyunner' },
  { key: 'legalActs', path: '/iravakan' },
  { key: 'foreclosedProperty', path: '/guyq' },
  { key: 'developers', path: '/karucapatox' },
  { key: 'partnerDealerships', path: '/avtosrahner' },
];

const USEFUL_LINKS = [
  { key: 'clientRights', path: '/iravunqner' },
  { key: 'residencyCriteria', path: '/chapanishner' },
  { key: 'regulation', path: '/kargavorum' },
  { key: 'privacyPolicy', path: '/gaxtniutyun' },
  { key: 'financialMediator', path: '/hashtarar' },
  { key: 'amlPrevention', path: '/kanxargelum' },
  { key: 'cardholderLinks', path: '/hxumner' },
];

const OTHER_LINKS = [
  { key: 'evocaOnline', type: 'route', path: '/footerevoca' },
  { key: 'safeDepositBoxes', type: 'route', path: '/footerpahatuper' },
  { key: 'faq', type: 'route', path: '/footerharcer' },
  { key: 'announcements', type: 'route', path: '/haytararutyunner' },
  { key: 'dibrary', type: 'route', path: '/dibrary' },
  { key: 'booklets', type: 'route', path: '/bukletner' },
  { key: 'feedback', type: 'route', path: '/kap' },
  { key: 'sitemap', type: 'route', path: '/kayqiqartez' },
];

const SOCIAL_LINKS = [
  { key: 'facebook', label: 'f' },
  { key: 'instagram', label: 'ig' },
  { key: 'pinterest', label: 'p' },
  { key: 'youtube', label: 'yt' },
  { key: 'linkedin', label: 'in' },
];

function Footer({ setActiveTab }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleNavClick = (tabName) => {
    if (setActiveTab) {
      setActiveTab(tabName);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRouteChange = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#f1f1f1] border-t border-gray-200 pt-10 sm:pt-12 pb-6 font-sans text-neutral-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Verin bazin (sylunkar) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Sylunk 1: Logo ane Address */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-xl font-bold tracking-wider text-[#6400dc]">
              {t('footer.brandName')}
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-line">
              {t('footer.address')}
            </p>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              {t('footer.cbaSupervision')}
            </p>
            <p className="text-[10px] text-gray-400">
              {t('footer.copyright')}
            </p>
          </div>

          {/* Sylunk 2: Banki masin */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-neutral-900">
              {t('footer.aboutTitle')}
            </h3>
            <ul className="space-y-2 text-xs text-gray-600">
              {ABOUT_LINKS.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => handleRouteChange(item.path)}
                    className="hover:text-[#6400dc] bg-transparent border-0 cursor-pointer p-0 text-left"
                  >
                    {t(`footer.aboutLinks.${item.key}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sylunk 3: Ogtakar hulumner */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-neutral-900">
              {t('footer.usefulTitle')}
            </h3>
            <ul className="space-y-2 text-xs text-gray-600 flex flex-col items-start">
              {USEFUL_LINKS.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => handleRouteChange(item.path)}
                    className="hover:text-[#6400dc] bg-transparent border-0 cursor-pointer p-0 text-left"
                  >
                    {t(`footer.usefulLinks.${item.key}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sylunk 4: Ayl hulumner */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-neutral-900">
              {t('footer.otherTitle')}
            </h3>
            <ul className="space-y-2 text-xs text-gray-600 flex flex-col items-start">
              {OTHER_LINKS.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() =>
                      item.type === 'tab'
                        ? handleNavClick(item.tabName)
                        : handleRouteChange(item.path)
                    }
                    className="hover:text-[#6400dc] bg-transparent border-0 cursor-pointer p-0 text-left"
                  >
                    {t(`footer.otherLinks.${item.key}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sylunk 5: Socials, Apps & Contact */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <div className="flex space-x-3 text-gray-600 text-lg">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.key}
                  href="#"
                  aria-label={t(`footer.socials.${soc.key}`)}
                  className="hover:text-[#6400dc]"
                >
                  {soc.label}
                </a>
              ))}
            </div>

            <div className="space-y-2 pt-2">
              <a href="#" className="block">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt={t('footer.appStoreAlt')}
                  className="h-8"
                />
              </a>
              <a href="#" className="block">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt={t('footer.googlePlayAlt')}
                  className="h-8"
                />
              </a>
            </div>

            <div className="space-y-1 pt-2 text-xs">
              <a
                href="https://www.evoca.am/hy/branches-and-atms"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[#6400dc] font-bold hover:underline"
              >
                {t('footer.branchesAndAtms')}
              </a>
              <p className="font-bold text-neutral-900 pt-1">
                {t('footer.contactUs')}
              </p>
              <p className="font-bold text-neutral-900">+374 10 605555</p>
              <p className="font-bold text-neutral-900">8444</p>
            </div>
          </div>
        </div>

        {/* Legal Text */}
        <div className="border-t border-gray-300 pt-6 pb-6 text-[11px] text-gray-500 leading-relaxed text-left">
          <p>{t('footer.legalDisclaimer')}</p>
        </div>

        {/* Partner Logos */}
        <div className="border-t border-gray-300 pt-6 mt-4 flex items-center justify-center lg:justify-end flex-wrap gap-4 opacity-90">
          {PARTNERS_META.map((partner) => (
            <a
              key={partner.id}
              href={partner.link}
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 flex items-center justify-center cursor-pointer"
            >
              <img
                src={partner.url}
                alt={t('footer.partnerAlt', { id: partner.id })}
                className="max-h-6 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;