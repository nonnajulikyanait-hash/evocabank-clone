import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const QUOTE_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5'];

const VIDEOS = [
  { id: 'v1', url: 'https://www.youtube.com/embed/PvDYyPGb3RU' },
  { id: 'v2', url: 'https://www.youtube.com/embed/PF9JbEC-z-I' },
  { id: 'v3', url: 'https://www.youtube.com/embed/Abpc2dbNEdU' },
  { id: 'v4', url: 'https://www.youtube.com/embed/X9yAx39078s' },
  { id: 'v5', url: 'https://www.youtube.com/embed/ygQS-e1-2I8' },
  { id: 'v6', url: 'https://www.youtube.com/embed/VNVSaTULcBk' },
];

export default function Kariera() {
  const { t } = useTranslation();

  const teamQuotes = QUOTE_KEYS.map((qKey) => {
    const rawWords = t(`careerPage.quotes.${qKey}.words`, { returnObjects: true });
    const words = Array.isArray(rawWords) ? rawWords : [];
    return {
      words,
      name: t(`careerPage.quotes.${qKey}.name`),
      role: t(`careerPage.quotes.${qKey}.role`),
    };
  });

  const videos = VIDEOS.map((v) => ({
    ...v,
    title: t(`careerPage.videos.${v.id}`),
  }));

  const [currentVideoIdx, setCurrentVideoIdx] = useState(0);
  const [currentQuoteIdx, setCurrentQuoteIdx] = useState(0);
  const [resumeFileName, setResumeFileName] = useState('');

  const prevVideo = () => {
    setCurrentVideoIdx((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const nextVideo = () => {
    setCurrentVideoIdx((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  const prevQuote = () => {
    setCurrentQuoteIdx((prev) => (prev === 0 ? teamQuotes.length - 1 : prev - 1));
  };

  const nextQuote = () => {
    setCurrentQuoteIdx((prev) => (prev === teamQuotes.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Purple Sub-header */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 sm:gap-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <Link
              to="/kariera"
              className="border-b-2 border-white pb-1 cursor-pointer font-black"
            >
              {t('careerPage.subNav.culture')}
            </Link>
            <Link
              to="/aravelutyunner"
              className="text-purple-200 hover:text-white transition"
            >
              {t('careerPage.subNav.benefits')}
            </Link>
            <Link
              to="/harcer"
              className="text-purple-200 hover:text-white transition"
            >
              {t('careerPage.subNav.faq')}
            </Link>
            <Link
              to="/yndunum"
              className="text-purple-200 hover:text-white transition"
            >
              {t('careerPage.subNav.hiring')}
            </Link>
          </div>
        </div>

        <main className="space-y-12 sm:space-y-16 pb-16">
          {/* 1. Full-Width Hero Section */}
          <div
            className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] bg-cover bg-center overflow-hidden flex items-center justify-center md:justify-end px-4 sm:px-6 md:px-24"
            style={{
              backgroundImage: `url('https://www.evoca.am/images-cache/menu/1/16195117975601/1920x634.jpg')`,
            }}
          >
            <div className="bg-white/95 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-2xl shadow-xl max-w-lg space-y-4 border border-gray-100">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900">
                {t('careerPage.hero.title')}
              </h1>
              <p className="text-neutral-700 leading-relaxed text-xs sm:text-sm md:text-base">
                {t('careerPage.hero.desc')}
              </p>
            </div>
          </div>

          {/* 2. Ինչու՞ աշխատել Evoca-ում */}
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-6">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 text-center">
                {t('careerPage.whyEvoca.title')}
              </h2>
              <p className="text-center text-neutral-600 italic max-w-2xl mx-auto text-xs sm:text-sm md:text-base">
                {t('careerPage.whyEvoca.quote')}
              </p>
              <div className="rounded-3xl overflow-hidden shadow-xl max-w-4xl mx-auto">
                <img
                  src="https://www.evoca.am/file_manager/Career/evoca-girl.jpg"
                  alt={t('careerPage.whyEvoca.imageAlt')}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3. Culture & Video Swiper (Purple Animated Background) */}
          <div className="container mx-auto px-4">
            <div className="bg-[#6400dc] text-white py-12 sm:py-20 relative overflow-hidden rounded-3xl">
              <img
                src="https://www.evoca.am/img/shape6.png"
                alt=""
                aria-hidden="true"
                className="absolute top-10 left-10 w-16 opacity-40 animate-pulse hidden sm:block"
              />
              <img
                src="https://www.evoca.am/img/shape8.png"
                alt=""
                aria-hidden="true"
                className="absolute bottom-10 right-10 w-24 opacity-40 animate-bounce hidden sm:block"
              />

              <div className="container mx-auto px-4 relative z-10 space-y-8 sm:space-y-10">
                <div className="max-w-3xl mx-auto text-center space-y-4 px-2">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black">
                    {t('careerPage.cultureSection.title')}
                  </h2>
                  <p className="text-purple-100 text-xs sm:text-sm md:text-base leading-relaxed">
                    {t('careerPage.cultureSection.desc')}
                  </p>
                </div>

                {/* Large Video Swiper */}
                <div className="relative max-w-4xl mx-auto flex items-center justify-center gap-2 sm:gap-4 px-2">
                  <button
                    type="button"
                    aria-label={t('careerPage.prevVideo')}
                    onClick={prevVideo}
                    className="bg-white/20 hover:bg-white text-white hover:text-[#6400dc] p-2 sm:p-4 rounded-full transition cursor-pointer text-lg sm:text-xl z-20 shrink-0"
                  >
                    ←
                  </button>

                  <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-2xl overflow-hidden">
                    <div className="aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-black">
                      <iframe
                        src={videos[currentVideoIdx].url}
                        title={videos[currentVideoIdx].title}
                        className="w-full h-full"
                        allowFullScreen
                      />
                    </div>
                    <h3 className="text-neutral-900 font-bold text-center mt-3 text-xs sm:text-base md:text-lg">
                      {videos[currentVideoIdx].title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    aria-label={t('careerPage.nextVideo')}
                    onClick={nextVideo}
                    className="bg-white/20 hover:bg-white text-white hover:text-[#6400dc] p-2 sm:p-4 rounded-full transition cursor-pointer text-lg sm:text-xl z-20 shrink-0"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Team Quotes Cards Swiper */}
          <div className="container mx-auto px-4 py-4 space-y-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 text-center">
              {t('careerPage.teamQuotesTitle')}
            </h2>

            <div className="relative max-w-3xl mx-auto flex items-center justify-center gap-2 sm:gap-6">
              <button
                type="button"
                aria-label={t('careerPage.prevQuote')}
                onClick={prevQuote}
                className="bg-gray-100 hover:bg-[#6400dc] hover:text-white text-gray-700 p-2 sm:p-4 rounded-full transition cursor-pointer text-lg sm:text-xl shrink-0"
              >
                ←
              </button>

              <div className="w-full bg-[#f8f9fa] border border-gray-200 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-center shadow-md space-y-6">
                <div className="flex justify-center flex-wrap gap-3 sm:gap-4">
                  {teamQuotes[currentQuoteIdx].words.map((word, wIdx) => (
                    <span
                      key={wIdx}
                      className="text-[#6400dc] font-black text-xl sm:text-2xl md:text-3xl"
                    >
                      {word}
                    </span>
                  ))}
                </div>
                <div className="pt-6 border-t border-gray-200">
                  <p className="font-extrabold text-neutral-900 text-base sm:text-lg">
                    {teamQuotes[currentQuoteIdx].name}
                  </p>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    {teamQuotes[currentQuoteIdx].role}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label={t('careerPage.nextQuote')}
                onClick={nextQuote}
                className="bg-gray-100 hover:bg-[#6400dc] hover:text-white text-gray-700 p-2 sm:p-4 rounded-full transition cursor-pointer text-lg sm:text-xl shrink-0"
              >
                →
              </button>
            </div>
          </div>

          {/* 5. Application Form */}
          <div className="container mx-auto px-4 max-w-3xl bg-[#f8f9fa] border border-gray-100 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900">
                {t('careerPage.form.title')}
              </h2>
              <p className="text-neutral-600 text-xs sm:text-sm">
                {t('careerPage.form.subtitle')}
              </p>
            </div>

            <form className="space-y-6 text-xs sm:text-sm" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {t('careerPage.form.firstName')} *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-[#6400dc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {t('careerPage.form.lastName')} *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-[#6400dc]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {t('careerPage.form.phone')} *
                  </label>
                  <div className="flex">
                    <span className="bg-gray-100 border border-r-0 border-gray-200 rounded-l-xl px-3 flex items-center text-xs sm:text-sm font-medium">
                      +374
                    </span>
                    <input
                      type="tel"
                      required
                      className="w-full bg-white border border-gray-200 rounded-r-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {t('careerPage.form.email')}
                  </label>
                  <input
                    type="email"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-[#6400dc]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {t('careerPage.form.facebook')}
                  </label>
                  <input
                    type="url"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-[#6400dc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {t('careerPage.form.linkedin')}
                  </label>
                  <input
                    type="url"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-[#6400dc]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {t('careerPage.form.coverLetter')}
                </label>
                <textarea
                  rows="4"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-[#6400dc]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {t('careerPage.form.resumeLabel')} *
                </label>
                <label className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center bg-white hover:border-[#6400dc] transition cursor-pointer block">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setResumeFileName(file ? file.name : '');
                    }}
                  />
                  <span className="text-xs sm:text-sm text-gray-500 font-medium">
                    {resumeFileName || t('careerPage.form.attachFile')}
                  </span>
                </label>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-bold text-neutral-700">
                  {t('careerPage.form.captchaLabel')} *
                </label>
                <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
                  <div className="bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-center">
                    <img
                      src="https://accounts.zoho.com/static/showcaptcha?digest=1_C_c650227a5d5f803deda631352226140fab644e31fffbddd9a8f2c43683e1676dfed64664d53e4e0fc68fdc773c30f2568394c4cb889fe89cac5d77f7187f1ad7"
                      alt={t('careerPage.form.captchaAlt')}
                      className="h-10 object-contain"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder={t('careerPage.form.captchaPlaceholder')}
                    required
                    className="flex-1 w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-[#6400dc]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#6400dc] hover:bg-opacity-90 text-white font-bold py-4 rounded-xl transition shadow-md cursor-pointer text-center text-sm sm:text-base"
              >
                {t('careerPage.form.submitBtn')}
              </button>
            </form>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}