import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const CASH_RATES = [
  { code: 'USD', codeClass: 'text-red-600 font-extrabold', buy: '361', sell: '365' },
  { code: 'EUR', codeClass: 'text-blue-800 font-extrabold', buy: '411', sell: '422' },
  { code: 'RUB', codeClass: 'text-blue-900 font-extrabold', buy: '4.16', sell: '4.3' },
];

const NON_CASH_RATES = [
  { code: 'USD', buy: '361', sell: '365.5' },
  { code: 'EUR', buy: '411', sell: '422' },
  { code: 'RUB', buy: '4.24', sell: '4.39' },
];

const GOLD_RATES = [
  { h: 375, p: '18,400' },
  { h: 500, p: '24,600' },
  { h: 583, p: '28,700' },
  { h: 750, p: '36,900' },
  { h: 875, p: '43,000' },
  { h: 900, p: '44,300' },
  { h: 958, p: '47,100' },
  { h: 999, p: '49,100' },
];

function CurrencyAndAddresses() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  const handleMapClick = (e) => {
    e.preventDefault();
    navigate('/qartez');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative bg-white py-8 md:py-12 overflow-hidden border-b border-neutral-100">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Ձախ մաս՝ Փոխարժեքներ / Բացատրություն և 4 թաբերով աղյուսակներ */}
          <div className="lg:col-span-8 flex flex-col space-y-6">
            {/* Վերևի տեքստ (տեղեկատվություն փոխարկման մասին) */}
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed text-left">
              {t('currencyAndAddresses.disclaimer')}
            </p>

            {/* 4 Հատկանիշ-Թաբեր */}
            <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-3 text-xs sm:text-sm font-medium text-neutral-600">
              <button
                type="button"
                onClick={() => setActiveTab(0)}
                className={`pb-2 transition-colors cursor-pointer relative ${
                  activeTab === 0
                    ? 'text-[#6400dc] font-bold border-b-2 border-[#6400dc]'
                    : 'hover:text-neutral-900'
                }`}
              >
                {t('currencyAndAddresses.tabs.cash')}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(1)}
                className={`pb-2 transition-colors cursor-pointer relative ${
                  activeTab === 1
                    ? 'text-[#6400dc] font-bold border-b-2 border-[#6400dc]'
                    : 'hover:text-neutral-900'
                }`}
              >
                {t('currencyAndAddresses.tabs.nonCash')}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(2)}
                className={`pb-2 transition-colors cursor-pointer relative ${
                  activeTab === 2
                    ? 'text-[#6400dc] font-bold border-b-2 border-[#6400dc]'
                    : 'hover:text-neutral-900'
                }`}
              >
                {t('currencyAndAddresses.tabs.gold')}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(3)}
                className={`pb-2 transition-colors cursor-pointer relative ${
                  activeTab === 3
                    ? 'text-[#6400dc] font-bold border-b-2 border-[#6400dc]'
                    : 'hover:text-neutral-900'
                }`}
              >
                {t('currencyAndAddresses.tabs.rubCashIn')}
              </button>
            </div>

            {/* Թաբերի բովանդակություն */}
            <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 shadow-sm text-left">
              {/* Թաբ 0: Կանխիկ */}
              {activeTab === 0 && (
                <div>
                  <div className="grid grid-cols-3 text-xs text-neutral-400 font-semibold mb-4 px-2">
                    <span>{t('currencyAndAddresses.headers.currency')}</span>
                    <span className="text-right">{t('currencyAndAddresses.headers.buy')}</span>
                    <span className="text-right">{t('currencyAndAddresses.headers.sell')}</span>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm">
                    {CASH_RATES.map((row) => (
                      <div
                        key={row.code}
                        className="grid grid-cols-3 items-center px-2 py-1.5 hover:bg-neutral-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-2 font-bold text-neutral-800">
                          <span className={row.codeClass}>{row.code}</span>
                        </div>
                        <span className="text-right text-red-600 font-semibold flex items-center justify-end gap-1">
                          <span className="text-[10px]">▼</span> {row.buy}
                        </span>
                        <span className="text-right text-green-600 font-semibold flex items-center justify-end gap-1">
                          <span className="text-[10px]">▲</span> {row.sell}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Թաբ 1: Անկանխիկ */}
              {activeTab === 1 && (
                <div>
                  <div className="grid grid-cols-3 text-xs text-neutral-400 font-semibold mb-4 px-2">
                    <span>{t('currencyAndAddresses.headers.currency')}</span>
                    <span className="text-right">{t('currencyAndAddresses.headers.buy')}</span>
                    <span className="text-right">{t('currencyAndAddresses.headers.sell')}</span>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm">
                    {NON_CASH_RATES.map((row) => (
                      <div
                        key={row.code}
                        className="grid grid-cols-3 items-center px-2 py-1.5 hover:bg-neutral-50 rounded-lg"
                      >
                        <span className="font-bold text-neutral-800">{row.code}</span>
                        <span className="text-right text-red-600 font-semibold flex items-center justify-end gap-1">
                          <span className="text-[10px]">▼</span> {row.buy}
                        </span>
                        <span className="text-right text-green-600 font-semibold flex items-center justify-end gap-1">
                          <span className="text-[10px]">▲</span> {row.sell}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Թաբ 2: Ոսկու փոխարժեք */}
              {activeTab === 2 && (
                <div>
                  <div className="grid grid-cols-2 text-xs text-neutral-400 font-semibold mb-4 px-2">
                    <span>{t('currencyAndAddresses.headers.hallmark')}</span>
                    <span className="text-right">
                      {t('currencyAndAddresses.headers.goldLimit')}
                    </span>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm">
                    {GOLD_RATES.map((item, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-2 items-center px-2 py-1.5 border-b border-neutral-100 last:border-0"
                      >
                        <span className="font-bold text-neutral-800">{item.h}</span>
                        <span className="text-right font-semibold text-neutral-900">{item.p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Թաբ 3: Ռուբլու կանխիկ մուտք */}
              {activeTab === 3 && (
                <div>
                  <div className="grid grid-cols-2 text-xs text-neutral-400 font-semibold mb-4 px-2">
                    <span>{t('currencyAndAddresses.headers.currency')}</span>
                    <span className="text-right">{t('currencyAndAddresses.headers.limit')}</span>
                  </div>

                  <div className="grid grid-cols-2 items-center px-2 py-2 text-xs sm:text-sm">
                    <span className="font-bold text-neutral-800">RUB</span>
                    <span className="text-right font-semibold text-neutral-900">10%</span>
                  </div>
                </div>
              )}

              {/* Ներքևի թարմացման ժամը և հղումը */}
              <div className="mt-6 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400">
                <span>
                  {t('currencyAndAddresses.updatedAt', { time: '17:09:25' })}
                </span>
                <a href="#all" className="text-[#6400dc] hover:underline font-medium">
                  {t('currencyAndAddresses.otherCurrencies')}
                </a>
              </div>
            </div>
          </div>

          {/* Աջ մաս՝ Մեր հասցեները (Քարտի նկարով և հղումով) */}
          <div className="lg:col-span-4 flex flex-col space-y-4 pt-2 text-left">
            <h3 className="text-xl font-bold text-neutral-900">
              {t('currencyAndAddresses.addresses.title')}
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              {t('currencyAndAddresses.addresses.subtitle')}
            </p>

            {/* Քարտի նկարը */}
            <div className="pt-2">
              <img
                src="https://www.evoca.am/img/addresses.png"
                alt={t('currencyAndAddresses.addresses.mapAlt')}
                className="w-full max-w-[280px] h-auto object-contain drop-shadow-md cursor-pointer"
                onClick={handleMapClick}
              />
            </div>

            {/* «Դիտել քարտեզը» կոճակ */}
            <div>
              <button
                type="button"
                onClick={handleMapClick}
                className="inline-flex items-center space-x-1 text-sm font-bold text-[#6400dc] hover:text-[#5200b3] transition-colors cursor-pointer bg-transparent border-0 p-0"
              >
                <span>{t('currencyAndAddresses.addresses.viewMapBtn')}</span>
                <span className="text-lg leading-none">›</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CurrencyAndAddresses;