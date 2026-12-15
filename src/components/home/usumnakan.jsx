import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const PARTNER_UNIVERSITIES = [
  {
    id: 'ysu',
    img: 'https://www.evoca.am/images-cache/partner_universities/1/16192503158745/120x120.jpg',
  },
  {
    id: 'aua',
    img: 'https://www.evoca.am/images-cache/partner_universities/1/16192501535211/120x120.jpg',
  },
  {
    id: 'asue',
    img: 'https://www.evoca.am/images-cache/partner_universities/1/16192504505443/120x120.jpg',
  },
  {
    id: 'rau',
    img: 'https://www.evoca.am/images-cache/partner_universities/1/16192505629164/120x120.jpg',
  },
];

const PHASE_IDS = [1, 2, 3, 4, 5];

const FORM_UNI_KEYS = ['ysu', 'aua', 'asue', 'rau'];

export default function Usumnakan() {
  const { t } = useTranslation();

  const [openPhase, setOpenPhase] = useState(1);
  const [resumeFileName, setResumeFileName] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    university: '',
    facebook: '',
    linkedin: '',
    coverLetter: '',
    captcha: '',
  });

  const togglePhase = (id) => {
    setOpenPhase(openPhase === id ? null : id);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t('internshipStudyPage.form.submittedAlert'));
  };

  const renderPhaseContent = (id) => {
    switch (id) {
      case 1:
        return <p>{t('internshipStudyPage.phases.p1.text')}</p>;
      case 2:
        return <p>{t('internshipStudyPage.phases.p2.text')}</p>;
      case 3:
        return (
          <div className="space-y-2">
            <p>{t('internshipStudyPage.phases.p3.intro')}</p>
            <p>
              <strong>{t('internshipStudyPage.phases.p3.stage1Bold')}</strong>{' '}
              {t('internshipStudyPage.phases.p3.stage1Text')}
            </p>
            <p>
              {t('internshipStudyPage.phases.p3.stage2Before')}{' '}
              <strong>{t('internshipStudyPage.phases.p3.stage2Bold')}</strong>
              {t('internshipStudyPage.phases.p3.stage2After')}
            </p>
          </div>
        );
      case 4:
        return (
          <div className="space-y-2">
            <p>{t('internshipStudyPage.phases.p4.para1')}</p>
            <p>{t('internshipStudyPage.phases.p4.para2')}</p>
          </div>
        );
      case 5:
        return <p>{t('internshipStudyPage.phases.p5.text')}</p>;
      default:
        return null;
    }
  };

  const phasesList = PHASE_IDS.map((id) => ({
    id,
    title: t(`internshipStudyPage.phases.p${id}.title`),
    content: renderPhaseContent(id),
  }));

  const formUniversities = FORM_UNI_KEYS.map((key) =>
    t(`internshipStudyPage.form.uniOptions.${key}`)
  );

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Manushakaguyn Sub-bar */}
        <div className="bg-[#6400dc] text-white py-3 px-4 md:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 sm:gap-8 text-xs font-semibold overflow-x-auto whitespace-nowrap scrollbar-none">
            <Link
              to="/praktika"
              className="text-purple-200 hover:text-white transition shrink-0"
            >
              {t('internshipPage.subNav.workAtEvoca')}
            </Link>
            <Link
              to="/usumnakan"
              className="border-b-2 border-white pb-1 cursor-pointer font-black shrink-0"
            >
              {t('internshipPage.subNav.internship')}
            </Link>
            <Link
              to="/evocabridge"
              className="text-purple-200 hover:text-white transition shrink-0"
            >
              {t('internshipPage.subNav.evocaBridge')}
            </Link>
          </div>
        </div>

        <main className="space-y-12 sm:space-y-16 pb-16 md:pb-20">
          {/* Top Banner with Image */}
          <div className="relative w-full h-[280px] sm:h-[350px] md:h-[450px] overflow-hidden bg-gray-900">
            <img
              src="https://www.evoca.am/images-cache/menu/1/1619460987097/1920x634.jpg"
              alt={t('internshipStudyPage.heroTitle')}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 sm:p-8 md:p-16">
              <div className="container mx-auto max-w-6xl">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white">
                  {t('internshipStudyPage.heroTitle')}
                </h1>
              </div>
            </div>
          </div>

          {/* Intro Description */}
          <div className="container mx-auto px-4 max-w-4xl text-center space-y-6 pt-2 sm:pt-4">
            <p className="text-neutral-600 text-sm sm:text-base md:text-lg leading-relaxed">
              {t('internshipStudyPage.intro')}
            </p>
          </div>

          {/* Partner Universities Section */}
          <div className="container mx-auto px-4 max-w-6xl text-center space-y-8 sm:space-y-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-neutral-950 leading-tight">
              {t('internshipStudyPage.partnersTitle')}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {PARTNER_UNIVERSITIES.map((uni) => {
                const name = t(`internshipStudyPage.partners.${uni.id}`);
                return (
                  <div
                    key={uni.id}
                    className="flex flex-col items-center space-y-4 bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-[#6400dc] transition"
                  >
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center p-3 shadow-xs">
                      <img
                        src={uni.img}
                        alt={name}
                        className="w-16 h-16 object-contain"
                      />
                    </div>
                    <span className="font-bold text-xs sm:text-sm text-neutral-800">{name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Practice Phases Accordion */}
          <div className="container mx-auto px-4 max-w-4xl space-y-6 sm:space-y-8 pt-4 sm:pt-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-neutral-950 text-center">
              {t('internshipStudyPage.phasesTitle')}
            </h2>

            <div className="space-y-4">
              {phasesList.map((phase) => (
                <div
                  key={phase.id}
                  className="border border-gray-200 rounded-2xl overflow-hidden shadow-xs bg-white"
                >
                  <button
                    type="button"
                    onClick={() => togglePhase(phase.id)}
                    className="w-full text-left p-4 sm:p-5 md:p-6 flex justify-between items-center gap-4 font-bold text-neutral-900 text-xs sm:text-sm md:text-base hover:text-[#6400dc] transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#6400dc] text-white flex items-center justify-center text-xs font-bold shrink-0">
                        {phase.id}
                      </span>
                      <span>{phase.title}</span>
                    </div>
                    <span
                      className={`text-xl transform transition-transform duration-300 ${
                        openPhase === phase.id ? 'rotate-180 text-[#6400dc]' : 'text-gray-400'
                      }`}
                    >
                      ∨
                    </span>
                  </button>
                  {openPhase === phase.id && (
                    <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-gray-100 text-neutral-600 text-xs sm:text-sm leading-relaxed bg-purple-50/30">
                      {phase.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Application Form Section */}
          <div className="container mx-auto px-4 max-w-3xl pt-8 sm:pt-12">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm space-y-6 sm:space-y-8">
              <div className="space-y-2 text-center">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-neutral-950">
                  {t('internshipStudyPage.form.title')}
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm">
                  {t('internshipStudyPage.form.subtitle')}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-700 block">
                      {t('careerPage.form.firstName')} *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-700 block">
                      {t('careerPage.form.lastName')} *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-700 block">
                      {t('careerPage.form.phone')} *
                    </label>
                    <div className="flex">
                      <span className="bg-gray-100 border border-r-0 border-gray-300 rounded-l-xl px-3 py-3 text-xs text-gray-600 flex items-center font-bold">
                        +374
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder={t('internshipStudyPage.form.phonePlaceholder')}
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-r-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-700 block">
                      {t('careerPage.form.email')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>

                {/* University selection */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-neutral-700 block">
                    {t('internshipStudyPage.form.universityLabel')} *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {formUniversities.map((uni, idx) => (
                      <label
                        key={idx}
                        className="flex items-center gap-3 border border-gray-200 rounded-xl p-3.5 cursor-pointer hover:border-[#6400dc] transition"
                      >
                        <input
                          type="radio"
                          name="university"
                          required
                          value={uni}
                          checked={formData.university === uni}
                          onChange={handleChange}
                          className="accent-[#6400dc]"
                        />
                        <span className="text-xs font-semibold text-neutral-800">{uni}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-700 block">
                      {t('careerPage.form.facebook')}
                    </label>
                    <input
                      type="url"
                      name="facebook"
                      value={formData.facebook}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-700 block">
                      {t('careerPage.form.linkedin')}
                    </label>
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-700 block">
                    {t('careerPage.form.coverLetter')}
                  </label>
                  <textarea
                    name="coverLetter"
                    rows="4"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-700 block">
                    {t('careerPage.form.resumeLabel')} *
                  </label>
                  <label className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#6400dc] transition cursor-pointer block">
                    <span className="text-xs text-gray-500 font-medium block">
                      {resumeFileName || t('internshipStudyPage.form.uploadFileText')}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        setResumeFileName(file ? file.name : '');
                      }}
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-700 block">
                    {t('careerPage.form.captchaLabel')} *
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <input
                      type="text"
                      name="captcha"
                      required
                      placeholder={t('careerPage.form.captchaPlaceholder')}
                      value={formData.captcha}
                      onChange={handleChange}
                      className="w-full sm:w-1/2 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6400dc]"
                    />
                    <div className="bg-gray-100 border border-gray-300 px-6 py-3 rounded-xl font-mono font-bold text-gray-700 tracking-widest w-full sm:w-auto text-center">
                      8 4 9 2
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-center">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#6400dc] hover:bg-opacity-90 text-white font-bold text-sm px-8 py-4 rounded-xl transition shadow-sm cursor-pointer"
                  >
                    {t('careerPage.form.submitBtn')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}