import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel } from 'swiper/modules';
import { useTranslation } from 'react-i18next';
import 'swiper/css';

const CARDS_META = [
  {
    id: 1,
    key: 'c1',
    image: 'https://www.evoca.am/images-cache/cards/1/17479817930565/415x261.jpg',
    bulletCount: 0,
  },
  {
    id: 2,
    key: 'c2',
    image: 'https://www.evoca.am/images-cache/cards/1/17798007931247/415x261.png',
    bulletCount: 0,
  },
  {
    id: 3,
    key: 'c3',
    image: 'https://www.evoca.am/images-cache/cards/1/17815131185095/415x261.png',
    bulletCount: 0,
  },
  {
    id: 4,
    key: 'c4',
    image: 'https://www.evoca.am/images-cache/cards/1/17767720288483/415x261.png',
    bulletCount: 0,
  },
  {
    id: 5,
    key: 'c5',
    image: 'https://www.evoca.am/images-cache/cards/1/17282986912132/415x261.png',
    bulletCount: 0,
  },
  {
    id: 6,
    key: 'c6',
    image: 'https://www.evoca.am/images-cache/cards/1/1772717001933/415x261.png',
    bulletCount: 0,
  },
  {
    id: 7,
    key: 'c7',
    image: 'https://www.evoca.am/images-cache/cards/1/1714986482757/415x261.png',
    bulletCount: 4,
  },
  {
    id: 8,
    key: 'c8',
    image: 'https://www.evoca.am/images-cache/cards/1/17639683196125/415x261.png',
    bulletCount: 0,
  },
  {
    id: 9,
    key: 'c9',
    image: 'https://www.evoca.am/images-cache/cards/1/17249401821904/415x261.png',
    bulletCount: 0,
  },
  {
    id: 10,
    key: 'c10',
    image: 'https://www.evoca.am/images-cache/cards/1/17655348192361/415x261.png',
    bulletCount: 0,
  },
  {
    id: 11,
    key: 'c11',
    image: 'https://www.evoca.am/images-cache/cards/1/17262129422977/415x261.png',
    bulletCount: 0,
  },
  {
    id: 12,
    key: 'c12',
    image: 'https://www.evoca.am/images-cache/cards/1/17485032554482/415x261.png',
    bulletCount: 0,
  },
  {
    id: 13,
    key: 'c13',
    image: 'https://www.evoca.am/images-cache/cards/1/17149865321136/415x261.png',
    bulletCount: 0,
  },
  {
    id: 14,
    key: 'c14',
    image: 'https://www.evoca.am/images-cache/cards/1/17149866652788/415x261.png',
    bulletCount: 0,
  },
  {
    id: 15,
    key: 'c15',
    image: 'https://www.evoca.am/images-cache/cards/1/17485025148319/415x261.png',
    bulletCount: 0,
  },
  {
    id: 16,
    key: 'c16',
    image: 'https://www.evoca.am/images-cache/cards/1/1714986642953/415x261.png',
    bulletCount: 0,
  },
  {
    id: 17,
    key: 'c17',
    image: 'https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png',
    bulletCount: 0,
  },
  {
    id: 18,
    key: 'c18',
    image: 'https://www.evoca.am/images-cache/cards/1/17881574661708/415x261.png',
    bulletCount: 0,
  },
  {
    id: 19,
    key: 'c19',
    image: 'https://www.evoca.am/images-cache/cards/1/17149865475676/415x261.png',
    bulletCount: 0,
  },
  {
    id: 20,
    key: 'c20',
    image: 'https://www.evoca.am/images-cache/cards/1/17404717113297/415x261.png',
    bulletCount: 0,
  },
  {
    id: 21,
    key: 'c21',
    image: 'https://www.evoca.am/images-cache/cards/1/17404717289057/415x261.png',
    bulletCount: 0,
  },
  {
    id: 22,
    key: 'c22',
    image: 'https://www.evoca.am/images-cache/cards/1/17149865646885/415x261.png',
    bulletCount: 0,
  },
];

export default function CardsSliderSection() {
  const { t } = useTranslation();

  const cardsData = CARDS_META.map((meta) => ({
    ...meta,
    title: t(`cardsSliderSection.cards.${meta.key}.title`),
    description: t(`cardsSliderSection.cards.${meta.key}.description`),
    bullets:
      meta.bulletCount > 0
        ? Array.from({ length: meta.bulletCount }, (_, idx) =>
            t(`cardsSliderSection.cards.${meta.key}.bullets.${idx + 1}`)
          )
        : null,
  }));

  const [selectedId, setSelectedId] = useState(5);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const selectedCard = cardsData.find((card) => card.id === selectedId) || cardsData[4];

  return (
    <section className="py-12 md:py-16 px-4 md:px-8 bg-[#f0f7fe] transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
        {/* Left Side: Vertical Swiper without hover background */}
        <div className="w-full lg:w-4/12 flex flex-col items-center relative">
          {/* Top Arrow */}
          <button
            type="button"
            onClick={() => swiperInstance?.slidePrev()}
            className="z-10 p-2 text-[#6400dc] hover:scale-125 transition-transform duration-200 cursor-pointer mb-2"
            aria-label={t('cardsSliderSection.prevCardAria')}
          >
            <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
          </button>

          {/* Vertical Swiper Container - Fully Transparent */}
          <div className="h-[320px] sm:h-[360px] w-full max-w-[280px]">
            <Swiper
              direction="vertical"
              slidesPerView={3}
              spaceBetween={16}
              mousewheel
              modules={[Mousewheel]}
              onSwiper={setSwiperInstance}
              className="h-full w-full"
            >
              {cardsData.map((card) => (
                <SwiperSlide key={card.id}>
                  <div
                    onClick={() => setSelectedId(card.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl cursor-pointer bg-transparent transition-all duration-200 ${
                      selectedCard.id === card.id
                        ? 'border-b-2 border-[#6400dc]'
                        : 'border-b-2 border-transparent opacity-70'
                    }`}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-24 h-15 object-contain"
                    />
                    <span className="text-xs font-bold text-gray-800 mt-1 text-center truncate w-full">
                      {card.title}
                    </span>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Bottom Arrow */}
          <button
            type="button"
            onClick={() => swiperInstance?.slideNext()}
            className="z-10 p-2 text-[#6400dc] hover:scale-125 transition-transform duration-200 cursor-pointer mt-2"
            aria-label={t('cardsSliderSection.nextCardAria')}
          >
            <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </button>
        </div>

        {/* Center: Selected Card Image Display */}
        <div className="w-full lg:w-4/12 flex justify-center items-center py-4">
          <div className="relative">
            <img
              src={selectedCard.image}
              alt={selectedCard.title}
              className="w-[280px] sm:w-[340px] md:w-[380px] h-auto object-contain drop-shadow-2xl transition-all duration-300"
            />
          </div>
        </div>

        {/* Right Side: Card Information & Detail Button */}
        <div className="w-full lg:w-4/12 space-y-4 md:space-y-5 text-left pl-0 lg:pl-4">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
            {selectedCard.title}
          </h3>

          <div className="text-gray-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line space-y-2">
            <p>{selectedCard.description}</p>
            {selectedCard.bullets && (
              <ul className="space-y-1 mt-2">
                {selectedCard.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#6400dc] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              className="bg-[#6400dc] hover:bg-[#5200b8] text-white font-bold text-xs sm:text-sm px-6 sm:px-8 py-3 sm:py-3.5 rounded-full shadow-lg transition-all cursor-pointer"
            >
              {t('cardsSliderSection.detailsBtn')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}