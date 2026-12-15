import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const JOBS_META = [
  {
    id: 1,
    deadline: '20.11.2026',
    email: 'cv@evoca.am',
    benefitCount: 9,
    responsibilityCount: 7,
    requirementCount: 9,
  },
  {
    id: 2,
    deadline: '20.11.2026',
    email: 'cv@evoca.am',
    benefitCount: 6,
    responsibilityCount: 3,
    requirementCount: 3,
  },
  {
    id: 3,
    deadline: '02.11.2026',
    email: 'cv@evoca.am',
    benefitCount: 2,
    responsibilityCount: 1,
    requirementCount: 1,
  },
];

const APPLICANT_FEATURES = [
  {
    key: 'motivated',
    img: 'https://www.evoca.am/images-cache/applicant_features/1/16194199747856/120x120.png',
    colSpanClass: '',
  },
  {
    key: 'goalOriented',
    img: 'https://www.evoca.am/images-cache/applicant_features/1/16194205883017/120x120.png',
    colSpanClass: '',
  },
  {
    key: 'fastFlexible',
    img: 'https://www.evoca.am/images-cache/applicant_features/1/16194206332591/120x120.png',
    colSpanClass: '',
  },
  {
    key: 'lovesWork',
    img: 'https://www.evoca.am/images-cache/applicant_features/1/16194207496218/120x120.png',
    colSpanClass: '',
  },
  {
    key: 'innovativeCreative',
    img: 'https://www.evoca.am/images-cache/applicant_features/1/16194208269015/120x120.png',
    colSpanClass: 'col-span-2 md:col-span-1',
  },
];

const buildListFromCount = (prefix, count, t) =>
  Array.from({ length: count }, (_, index) => t(`${prefix}.${index + 1}`));

export default function Praktika() {
  const { t } = useTranslation();
  const [selectedJobId, setSelectedJobId] = useState(null);

  const jobsList = JOBS_META.map((meta) => {
    const jobKey = `j${meta.id}`;
    const title = t(`internshipPage.jobs.${jobKey}.title`);
    return {
      ...meta,
      title,
      location: t(`internshipPage.jobs.${jobKey}.location`),
      description: t(`internshipPage.jobs.${jobKey}.description`),
      benefits: buildListFromCount(
        `internshipPage.jobs.${jobKey}.benefits`,
        meta.benefitCount,
        t
      ),
      responsibilities: buildListFromCount(
        `internshipPage.jobs.${jobKey}.responsibilities`,
        meta.responsibilityCount,
        t
      ),
      requirements: buildListFromCount(
        `internshipPage.jobs.${jobKey}.requirements`,
        meta.requirementCount,
        t
      ),
      subject: title,
    };
  });

  const selectedJob =
    selectedJobId !== null
      ? jobsList.find((job) => job.id === selectedJobId) || null
      : null;

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Manushakaguyn Sub-bar */}
        <div className="bg-[#6400dc] text-white py-3 px-4 sm:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 sm:gap-8 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
            <Link
              to="/praktika"
              className="border-b-2 border-white pb-1 cursor-pointer font-black"
            >
              {t('internshipPage.subNav.workAtEvoca')}
            </Link>
            <Link
              to="/usumnakan"
              className="text-purple-200 hover:text-white transition cursor-pointer"
            >
              {t('internshipPage.subNav.internship')}
            </Link>
            <Link
              to="/evocabridge"
              className="text-purple-200 hover:text-white transition cursor-pointer"
            >
              {t('internshipPage.subNav.evocaBridge')}
            </Link>
          </div>
        </div>

        <main className="space-y-12 sm:space-y-16 pb-20">
          {selectedJob ? (
            /* Ashxatatxeri manramasn ej */
            <div className="container mx-auto px-4 sm:px-6 max-w-4xl pt-8 space-y-6 sm:space-y-8 text-left">
              <button
                type="button"
                onClick={() => setSelectedJobId(null)}
                className="text-[#6400dc] font-bold text-xs sm:text-sm flex items-center gap-2 hover:underline cursor-pointer"
              >
                {t('internshipPage.backToList')}
              </button>

              <div className="space-y-6">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-950">
                  {selectedJob.title}
                </h1>

                <div className="bg-gray-50 p-4 sm:p-6 rounded-2xl border border-gray-100 flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm">
                  <div>
                    <span className="text-gray-400 block text-[10px] sm:text-xs">
                      {t('internshipPage.deadlineLabel')}
                    </span>
                    <strong className="text-neutral-900">{selectedJob.deadline}</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px] sm:text-xs">
                      {t('internshipPage.locationLabel')}
                    </span>
                    <strong className="text-neutral-900">{selectedJob.location}</strong>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                    {t('internshipPage.details.descriptionTitle')}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed">
                    {selectedJob.description}
                  </p>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                    {t('internshipPage.details.benefitsTitle')}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600">
                    {t('internshipPage.details.benefitsIntro')}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-neutral-600">
                    {selectedJob.benefits.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                    {t('internshipPage.details.responsibilitiesTitle')}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-neutral-600">
                    {selectedJob.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                    {t('internshipPage.details.requirementsTitle')}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-neutral-600">
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                    {t('internshipPage.details.howToApplyTitle')}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {t('internshipPage.details.howToApplyBeforeEmail')}{' '}
                    <a
                      href={`mailto:${selectedJob.email}`}
                      className="text-[#6400dc] font-bold underline"
                    >
                      {selectedJob.email}
                    </a>{' '}
                    {t('internshipPage.details.howToApplyMiddle')}{' '}
                    {t('internshipPage.details.howToApplyQuoteOpen')}
                    {selectedJob.subject}
                    {t('internshipPage.details.howToApplyQuoteClose')}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Main "Ashxatanq Evoca-um" view */
            <>
              {/* Top Banner with Image */}
              <div className="relative w-full h-[300px] sm:h-[350px] md:h-[450px] overflow-hidden bg-gray-900">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16194611253542/1920x634.jpg"
                  alt={t('internshipPage.heroBannerAlt')}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 sm:p-8 md:p-16">
                  <div className="container mx-auto text-left">
                    <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white">
                      {t('internshipPage.heroTitle')}
                    </h1>
                  </div>
                </div>
              </div>

              {/* Inčpisi timakic enq menq pntrum */}
              <div className="container mx-auto px-4 sm:px-6 max-w-6xl text-center space-y-8 sm:space-y-12 pt-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-neutral-950">
                  {t('internshipPage.lookingForTitle')}
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8">
                  {APPLICANT_FEATURES.map((feat) => {
                    const label = t(`internshipPage.features.${feat.key}`);
                    return (
                      <div
                        key={feat.key}
                        className={`flex flex-col items-center space-y-3 sm:space-y-4 ${feat.colSpanClass}`}
                      >
                        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-purple-50 rounded-full flex items-center justify-center p-4 shadow-sm">
                          <img
                            src={feat.img}
                            alt={label}
                            className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                          />
                        </div>
                        <span className="font-bold text-xs sm:text-sm text-neutral-800">
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Vacancies Cards List */}
              <div className="container mx-auto px-4 sm:px-6 max-w-4xl space-y-6 sm:space-y-8 pt-8 text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-neutral-950">
                    {t('internshipPage.vacanciesTitle')}
                  </h2>
                  <span className="text-xs sm:text-sm font-bold text-gray-500">
                    {t('internshipPage.vacanciesCount')}
                  </span>
                </div>

                <div className="space-y-6">
                  {jobsList.map((job) => (
                    <div
                      key={job.id}
                      className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 md:p-8 shadow-xs space-y-6 transition hover:border-[#6400dc]"
                    >
                      <h3 className="text-lg sm:text-xl font-bold text-neutral-950">
                        {job.title}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm text-gray-600">
                        <div>
                          <span className="text-gray-400 block text-[10px] sm:text-xs">
                            {t('internshipPage.deadlineLabel')}
                          </span>
                          <strong className="text-neutral-900">{job.deadline}</strong>
                        </div>
                        <div>
                          <span className="text-gray-400 block text-[10px] sm:text-xs">
                            {t('internshipPage.locationLabel')}
                          </span>
                          <strong className="text-neutral-900">{job.location}</strong>
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedJobId(job.id)}
                          className="bg-[#6400dc] hover:bg-opacity-90 text-white font-bold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl transition shadow-sm cursor-pointer w-full sm:w-auto text-center"
                        >
                          {t('internshipPage.seeMoreBtn')}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}