import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { ref, onValue } from 'firebase/database';
import { rtdb } from '../../services/firebase.js';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const fallbackSlides = [
  {
    id: 1,
    titleKey: 'slider.slide1.title',
    descKey: 'slider.slide1.description',
    btnKey: 'slider.learnMore',
    bgColor: 'bg-[#dadada]',
    textColor: 'text-gray-900',
    descColor: 'text-gray-700',
    btnBg: 'bg-[#6400dc] text-white',
    image: 'https://www.evoca.am/images-cache/sliders/1/17480089224912/4012c7541d8db15b5666bb0e4f4bdf7a-576x486.png',
    path: '/qarter',
    cardTitle: 'Evoca Travel Card',
  },
  {
    id: 2,
    titleKey: 'slider.slide2.title',
    descKey: 'slider.slide2.description',
    btnKey: 'slider.learnMore',
    bgColor: 'bg-[#6539aa]',
    textColor: 'text-white',
    descColor: 'text-gray-200',
    btnBg: 'bg-white text-[#6539aa]',
    image: 'https://www.evoca.am/images-cache/sliders/1/17740137222872/7152cafab4609e8483a365f79ecf04cb-577x486.png',
    path: '/evocasalary',
  },
  {
    id: 3,
    titleKey: 'slider.slide3.title',
    descKey: 'slider.slide3.description',
    btnKey: 'slider.learnMore',
    bgColor: 'bg-[#000000]',
    textColor: 'text-white',
    descColor: 'text-gray-300',
    btnBg: 'bg-[#6400dc] text-white',
    image: 'https://www.evoca.am/images-cache/sliders/1/17612202124044/b74e87ec0e83aa10cb128d41f0ada026-577x486.png',
    path: '/norutyunner',
    newsId: 100,
  },
  {
    id: 4,
    titleKey: 'slider.slide4.title',
    descKey: 'slider.slide4.description',
    btnKey: 'slider.learnMore',
    bgColor: 'bg-[#27292b]',
    textColor: 'text-white',
    descColor: 'text-gray-300',
    btnBg: 'bg-[#6400dc] text-white',
    image: 'https://www.evoca.am/images-cache/sliders/1/16856146843579/345dd727d7ee28e2cd6ec180e5d65740-577x486.jpg',
    path: '/qarter',
    cardTitle: 'Visa Vision',
  },
  {
    id: 5,
    titleKey: 'slider.slide5.title',
    descKey: 'slider.slide5.description',
    btnKey: 'slider.learnMore',
    bgColor: 'bg-[#000000]',
    textColor: 'text-white',
    descColor: 'text-gray-300',
    btnBg: 'bg-[#6400dc] text-white',
    image: 'https://www.evoca.am/images-cache/sliders/1/17737433784078/126c54e244e880fd563d8af43979486c-577x485.png',
    path: '/qarter',
    cardTitle: 'Visa Infinite',
  },
  {
    id: 6,
    titleKey: 'slider.slide6.title',
    descKey: 'slider.slide6.description',
    btnKey: 'slider.learnMore',
    bgColor: 'bg-[#E4DFFF]',
    textColor: 'text-gray-900',
    descColor: 'text-gray-700',
    btnBg: 'bg-[#6400dc] text-white',
    image: 'https://www.evoca.am/images-cache/sliders/1/16178037539626/79381d3e68fdf7ec25c5837a19ce5821-577x486.jpg',
    path: '/loans/8',
  },
  {
    id: 7,
    titleKey: 'slider.slide7.title',
    descKey: 'slider.slide7.description',
    btnKey: 'slider.learnMore',
    bgColor: 'bg-[#b6a44f]',
    textColor: 'text-white',
    descColor: 'text-gray-100',
    btnBg: 'bg-black text-white',
    image: 'https://www.evoca.am/images-cache/sliders/1/17262130779724/2fee1054871280f57daf5204f901c563-577x486.png',
    path: '/qarter',
    cardTitle: 'UnionPay Gold',
  },
  {
    id: 8,
    titleKey: 'slider.slide8.title',
    descKey: 'slider.slide8.description',
    btnKey: 'slider.seeTerms',
    bgColor: 'bg-[#FFDCFB]',
    textColor: 'text-gray-900',
    descColor: 'text-gray-800',
    btnBg: 'bg-[#6400dc] text-white',
    image: 'https://www.evoca.am/images-cache/sliders/1/16178037539626/79381d3e68fdf7ec25c5837a19ce5821-577x486.jpg',
    path: '/deposits',
  },
];

export default function EvocaCardSlider() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [slides, setSlides] = useState(fallbackSlides);

  useEffect(() => {
    const unsub = onValue(
      ref(rtdb, 'homeCards'),
      (snap) => {
        const val = snap.val();
        if (!val) return;
        const list = (Array.isArray(val) ? val : Object.values(val)).filter(Boolean);
        if (list.length === 0) return;
        list.sort((a, b) => Number(a.id) - Number(b.id));
        setSlides(list);
      },
      (err) => console.error('homeCards:', err)
    );
    return () => unsub();
  }, []);

  const handleCardClick = (slide) => {
    const id = Number(slide.id);
    if (id === 6) {
      navigate('/loans/8');
    } else if (id === 8) {
      navigate('/deposits');
    } else if (slide.path === '/evocasalary') {
      navigate('/evocasalary');
    } else if (slide.path === '/norutyunner') {
      navigate('/norutyunner', { state: { openNewsId: slide.newsId } });
    } else if (slide.path === '/qarter') {
      navigate('/qarter', { state: { cardTitle: slide.cardTitle || t(slide.titleKey) } });
    } else if (slide.path) {
      navigate(slide.path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="w-full overflow-hidden bg-white pt-2">
      <div className="w-full">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{
            el: '.custom-pagination',
            clickable: true,
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          className="relative w-full rounded-bl-[80px] md:rounded-bl-[160px] overflow-hidden"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className={`${slide.bgColor} px-6 sm:px-12 md:px-24 pt-12 md:pt-16 pb-20 md:pb-24 flex flex-col md:flex-row items-center justify-between min-h-[420px] md:min-h-[500px] transition-colors duration-500`}>

                <div className="max-w-xl text-left space-y-4 md:space-y-6 z-10 w-full">
                  <h1 className={`text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-tight ${slide.textColor}`}>
                    {t(slide.titleKey)}
                  </h1>
                  <p className={`text-xs sm:text-sm md:text-lg font-normal ${slide.descColor} leading-relaxed`}>
                    {t(slide.descKey)}
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => handleCardClick(slide)}
                      className={`${slide.btnBg} font-bold text-xs sm:text-sm px-6 sm:px-8 py-3 sm:py-3.5 rounded-full transition cursor-pointer shadow-md hover:opacity-90`}
                    >
                      {t(slide.btnKey)}
                    </button>
                  </div>
                </div>

                <div className="w-full md:w-1/2 flex justify-center items-center z-10 mt-8 md:mt-0">
                  <img
                    src={slide.image}
                    alt={t(slide.titleKey)}
                    className="max-h-[260px] sm:max-h-[320px] md:max-h-[380px] object-contain drop-shadow-xl"
                  />
                </div>

              </div>
            </SwiperSlide>
          ))}

          <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4">
            <button ref={prevRef} className="text-white hover:opacity-75 transition text-lg md:text-xl font-bold px-2 cursor-pointer">
              ←
            </button>
            <div className="custom-pagination flex items-center gap-2"></div>
            <button ref={nextRef} className="text-white hover:opacity-75 transition text-lg md:text-xl font-bold px-2 cursor-pointer">
              →
            </button>
          </div>
        </Swiper>
      </div>
    </section>
  );
}