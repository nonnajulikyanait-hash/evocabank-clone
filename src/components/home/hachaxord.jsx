import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { useTranslation } from 'react-i18next';

import 'swiper/css';
import 'swiper/css/pagination';

const REVIEWS_META = [
  { id: 1, key: 'r1' },
  { id: 2, key: 'r2' },
  { id: 3, key: 'r3' },
  { id: 4, key: 'r4' },
  { id: 5, key: 'r5' },
];

function Hachaxord() {
  const { t } = useTranslation();

  const reviewsData = REVIEWS_META.map((meta) => ({
    ...meta,
    text: t(`reviewsSection.items.${meta.key}.text`),
    author: t(`reviewsSection.items.${meta.key}.author`),
    role: t(`reviewsSection.items.${meta.key}.role`),
  }));

  return (
    <section className="relative bg-white py-12 md:py-16 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 relative">
        {/* Ձախ կողմի շարժվող ձեռքի նկար */}
        <div className="absolute left-0 lg:-left-12 top-1/2 -translate-y-1/2 hidden md:block pointer-events-none animate-bounce duration-1000">
          <img
            src="https://www.evoca.am/img/reviews/hand2.png"
            alt={t('reviewsSection.handLeftAlt')}
            className="w-16 lg:w-20 h-auto object-contain"
          />
        </div>

        {/* Աջ կողմի շարժվող ձեռքի նկար */}
        <div className="absolute right-0 lg:-right-12 top-1/2 -translate-y-1/2 hidden md:block pointer-events-none animate-bounce duration-1000">
          <img
            src="https://www.evoca.am/img/reviews/hand2.png"
            alt={t('reviewsSection.handRightAlt')}
            className="w-16 lg:w-20 h-auto object-contain transform scale-x-[-1]"
          />
        </div>

        {/* Սլայդեր բլոկ */}
        <div className="px-4 sm:px-8 md:px-12">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {reviewsData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="flex flex-col items-center text-center px-2 sm:px-4">
                  {/* 5 Աստղեր */}
                  <div className="flex items-center space-x-1 mb-4 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>

                  {/* Կարծիքի տեքստը մեջբերման նշաններով */}
                  <div className="relative max-w-2xl mb-6">
                    {/* Ձախ մեջբերման նշան */}
                    <span className="absolute -left-4 sm:-left-6 -top-3 text-[#6400dc] text-2xl sm:text-3xl font-serif select-none">
                      ❝
                    </span>

                    <p className="text-neutral-700 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
                      {item.text}
                    </p>

                    {/* Աջ մեջբերման նշան */}
                    <span className="absolute -right-4 sm:-right-6 -bottom-3 text-[#6400dc] text-2xl sm:text-3xl font-serif select-none">
                      ❞
                    </span>
                  </div>

                  {/* Հեղինակ */}
                  <div className="flex flex-col items-center">
                    <h4 className="font-bold text-neutral-900 text-xs sm:text-sm md:text-base">
                      {item.author}
                    </h4>
                    <span className="text-[11px] sm:text-xs text-neutral-500 mt-0.5">
                      {item.role}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Custom styles for Swiper pagination dots */}
      <style jsx global>{`
        .swiper-pagination-bullet {
          background: #d1d5db !important;
          opacity: 1 !important;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          background: #6400dc !important;
          width: 24px;
          border-radius: 4px;
        }
      `}</style>
    </section>
  );
}

export default Hachaxord;