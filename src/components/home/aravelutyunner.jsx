import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const BENEFITS_META = [
  {
    id: 'b1',
    img: 'https://www.evoca.am/images-cache/benefits/1/17431437867453/120x120.png',
  },
  {
    id: 'b2',
    img: 'https://www.evoca.am/images-cache/benefits/1/1743143856123/120x120.png',
  },
  {
    id: 'b3',
    img: 'https://www.evoca.am/images-cache/benefits/1/17431582596354/120x120.png',
  },
  {
    id: 'b4',
    img: 'https://www.evoca.am/images-cache/benefits/1/17431582659146/120x120.png',
  },
  {
    id: 'b5',
    img: 'https://www.evoca.am/images-cache/benefits/1/17431581917652/120x120.png',
  },
  {
    id: 'b6',
    img: 'https://www.evoca.am/images-cache/benefits/1/174314403471/120x120.png',
  },
  {
    id: 'b7',
    img: 'https://www.evoca.am/images-cache/benefits/1/17431442426277/120x120.png',
  },
  {
    id: 'b8',
    img: 'https://www.evoca.am/images-cache/benefits/1/17431443089347/120x120.png',
  },
  {
    id: 'b9',
    img: 'https://www.evoca.am/images-cache/benefits/1/17431453776119/120x120.png',
  },
];

export default function Aravelutyunner() {
  const { t } = useTranslation();
  const [resumeFileName, setResumeFileName] = useState('');

  const benefitsList = BENEFITS_META.map((item) => ({
    ...item,
    title: t(`benefitsPage.list.${item.id}`),
  }));

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Կարիերայի Ենթամենյու */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 sm:gap-8 text-xs font-semibold overflow-x-auto whitespace-nowrap scrollbar-none">
            <Link to="/kariera" className="text-purple-200 hover:text-white transition">
              {t('careerPage.subNav.culture')}
            </Link>
            <Link
              to="/aravelutyunner"
              className="border-b-2 border-white pb-1 cursor-pointer font-black"
            >
              {t('careerPage.subNav.benefits')}
            </Link>
            <Link to="/harcer" className="text-purple-200 hover:text-white transition">
              {t('careerPage.subNav.faq')}
            </Link>
            <Link to="/yndunum" className="text-purple-200 hover:text-white transition">
              {t('careerPage.subNav.hiring')}
            </Link>
          </div>
        </div>

        <main className="space-y-12 md:space-y-16 pb-16">
          {/* 1. Full-Width Hero Banner */}
          <div
            className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] bg-cover bg-center overflow-hidden flex items-end md:items-center justify-start px-4 sm:px-8 md:px-24 pb-6 md:pb-0"
            style={{
              backgroundImage: `url('https://www.evoca.am/images-cache/menu/1/16194612394395/1920x634.jpg')`,
            }}
          >
            <div className="bg-white/95 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-2xl shadow-xl max-w-lg space-y-3 sm:space-y-4 border border-gray-100">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900">
                {t('benefitsPage.hero.title')}
              </h1>
              <p className="text-neutral-700 leading-relaxed text-xs sm:text-sm md:text-base">
                {t('benefitsPage.hero.desc')}
              </p>
            </div>
          </div>

          {/* 2. Մեր առավելությունները Grid */}
          <div className="container mx-auto px-4 max-w-6xl space-y-8 sm:space-y-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-900 text-center">
              {t('benefitsPage.sectionTitle')}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {benefitsList.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col items-center text-center space-y-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm md:text-base font-bold text-neutral-800 max-w-xs">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Application Form */}
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="bg-[#f8f9fa] border border-gray-100 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm space-y-6 sm:space-y-8">
              <div className="text-center space-y-2">
                <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-900">
                  {t('careerPage.form.title')}
                </h2>
                <p className="text-neutral-600 text-xs sm:text-sm">
                  {t('benefitsPage.formSubtitle')}
                </p>
              </div>

              <form className="space-y-4 sm:space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      {t('careerPage.form.firstName')} *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      {t('careerPage.form.lastName')} *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      {t('careerPage.form.phone')} *
                    </label>
                    <div className="flex">
                      <span className="bg-gray-100 border border-r-0 border-gray-200 rounded-l-xl px-3 flex items-center text-sm font-medium">
                        +374
                      </span>
                      <input
                        type="tel"
                        required
                        className="w-full bg-white border border-gray-200 rounded-r-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      {t('careerPage.form.email')}
                    </label>
                    <input
                      type="email"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      {t('careerPage.form.facebook')}
                    </label>
                    <input
                      type="url"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      {t('careerPage.form.linkedin')}
                    </label>
                    <input
                      type="url"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {t('careerPage.form.coverLetter')}
                  </label>
                  <textarea
                    rows="4"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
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
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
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
                      className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#6400dc] hover:bg-opacity-90 text-white font-bold py-3.5 sm:py-4 rounded-xl transition shadow-md cursor-pointer text-center text-xs sm:text-sm"
                >
                  {t('careerPage.form.submitBtn')}
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}