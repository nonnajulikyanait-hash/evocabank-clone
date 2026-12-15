import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const STEP_IDS = [1, 2, 3, 4, 5];

export default function Yndunum() {
  const { t } = useTranslation();
  const [openStep, setOpenStep] = useState(null);
  const [resumeFileName, setResumeFileName] = useState('');

  const toggleStep = (id) => {
    setOpenStep(openStep === id ? null : id);
  };

  const renderStepContent = (id) => {
    switch (id) {
      case 1:
        return (
          <p>
            {t('hiringPage.steps.s1.beforeEmail')}{' '}
            <a href="mailto:cv@evocabank.am" className="text-[#6400dc] font-bold underline">
              cv@evocabank.am
            </a>{' '}
            {t('hiringPage.steps.s1.afterEmail')}
          </p>
        );
      case 2:
        return (
          <div className="space-y-3">
            <p>{t('hiringPage.steps.s2.intro')}</p>
            <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-neutral-700">
              <li>
                <strong>{t('hiringPage.steps.s2.stage1Label')}</strong>{' '}
                {t('hiringPage.steps.s2.stage1Text')}
              </li>
              <li>
                <strong>{t('hiringPage.steps.s2.stage2Label')}</strong>{' '}
                {t('hiringPage.steps.s2.stage2Text')}
              </li>
              <li>
                <strong>{t('hiringPage.steps.s2.stage3Label')}</strong>{' '}
                {t('hiringPage.steps.s2.stage3Text')}
              </li>
            </ul>
          </div>
        );
      case 3:
        return <p>{t('hiringPage.steps.s3.text')}</p>;
      case 4:
        return <p>{t('hiringPage.steps.s4.text')}</p>;
      case 5:
        return <p>{t('hiringPage.steps.s5.text')}</p>;
      default:
        return null;
    }
  };

  const hiringSteps = STEP_IDS.map((id) => ({
    id,
    title: t(`hiringPage.steps.s${id}.title`),
    content: renderStepContent(id),
  }));

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Կարիերայի Ենթամենյու */}
        <div className="bg-[#6400dc] text-white py-3 px-4 md:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 sm:gap-8 text-xs font-semibold overflow-x-auto whitespace-nowrap scrollbar-none">
            <Link to="/kariera" className="text-purple-200 hover:text-white transition shrink-0">
              {t('careerPage.subNav.culture')}
            </Link>
            <Link
              to="/aravelutyunner"
              className="text-purple-200 hover:text-white transition shrink-0"
            >
              {t('careerPage.subNav.benefits')}
            </Link>
            <Link to="/harcer" className="text-purple-200 hover:text-white transition shrink-0">
              {t('careerPage.subNav.faq')}
            </Link>
            <Link
              to="/yndunum"
              className="border-b-2 border-white pb-1 cursor-pointer font-black shrink-0"
            >
              {t('careerPage.subNav.hiring')}
            </Link>
          </div>
        </div>

        <main className="space-y-12 sm:space-y-16 pb-12 sm:pb-16">
          {/* 1. Full-Width Hero Section */}
          <div
            className="relative w-full h-[350px] sm:h-[450px] md:h-[600px] bg-cover bg-center overflow-hidden flex items-end md:items-center justify-start p-6 sm:p-10 md:px-24 pb-8 md:pb-0"
            style={{
              backgroundImage: `url('https://www.evoca.am/images-cache/menu/1/16194613464502/1920x634.jpg')`,
            }}
          >
            <div className="bg-white/95 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-2xl shadow-xl max-w-lg space-y-4 border border-gray-100">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 leading-tight">
                {t('hiringPage.heroTitle')}
              </h1>
            </div>
          </div>

          {/* 2. Աշխատանքի ընդունվելու փուլեր (Interactive Accordion Timeline) */}
          <div className="container mx-auto px-4 max-w-4xl space-y-6 sm:space-y-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900 text-center">
              {t('hiringPage.stepsTitle')}
            </h2>

            <div className="space-y-4 relative">
              {hiringSteps.map((step) => (
                <div
                  key={step.id}
                  className="flex flex-col sm:flex-row items-start gap-4 border border-gray-200 rounded-2xl overflow-hidden shadow-xs bg-[#f8f9fa] transition p-4 sm:p-0"
                >
                  {/* Step Number Circle */}
                  <div className="bg-[#6400dc] text-white font-extrabold w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 sm:m-4 text-base sm:text-lg shadow-sm">
                    {step.id}
                  </div>

                  {/* Accordion Content Box */}
                  <div className="flex-1 my-auto sm:pr-4 sm:py-3 w-full">
                    <button
                      type="button"
                      onClick={() => toggleStep(step.id)}
                      className="w-full text-left py-2 flex justify-between items-center gap-4 font-bold text-neutral-900 text-xs sm:text-sm md:text-base hover:text-[#6400dc] transition cursor-pointer"
                    >
                      <span>{step.title}</span>
                      <span
                        className={`text-xl transform transition-transform duration-300 ${
                          openStep === step.id ? 'rotate-180 text-[#6400dc]' : 'text-gray-400'
                        }`}
                      >
                        ∨
                      </span>
                    </button>

                    {openStep === step.id && (
                      <div className="pt-3 pb-2 text-neutral-600 text-xs sm:text-sm leading-relaxed border-t border-gray-200 mt-2">
                        {step.content}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Application Form */}
          <div className="container mx-auto px-4 max-w-3xl bg-[#f8f9fa] border border-gray-100 rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm space-y-6 sm:space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-neutral-900">
                {t('careerPage.form.title')}
              </h2>
              <p className="text-neutral-600 text-xs sm:text-sm">
                {t('hiringPage.formSubtitle')}
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <span className="text-sm text-gray-500 font-medium">
                    {resumeFileName || t('careerPage.form.attachFile')}
                  </span>
                </label>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-bold text-neutral-700">
                  {t('careerPage.form.captchaLabel')} *
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-center w-full sm:w-auto">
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
                    className="w-full sm:flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#6400dc] hover:bg-opacity-90 text-white font-bold py-4 rounded-xl transition shadow-md cursor-pointer text-center"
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