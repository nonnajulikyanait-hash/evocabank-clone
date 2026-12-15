import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const ANNOUNCEMENT_META = [
  { id: 1, date: '10.11.2026' },
  { id: 2, date: '22.06.2026' },
  { id: 3, date: '01.07.2025' },
  { id: 4, date: '19.06.2025' },
  { id: 5, date: '14.04.2025' },
  { id: 6, date: '30.12.2024' },
  { id: 7, date: '01.07.2024' },
  { id: 8, date: '28.06.2024' },
  { id: 9, date: '29.03.2024' },
  { id: 10, date: '08.09.2023' },
  { id: 11, date: '15.08.2023' },
  { id: 12, date: '02.06.2023' },
  { id: 13, date: '27.03.2023' },
  { id: 14, date: '06.02.2023' },
  { id: 15, date: '01.01.2023' },
  { id: 16, date: '18.06.2022' },
];

export default function Haytararutyun() {
  const { t } = useTranslation();
  const [openId, setOpenId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const renderAnnouncementContent = (id) => {
    switch (id) {
      case 1:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>{t('announcementsPage.items.a1.p1Strong')}</strong>{' '}
              {t('announcementsPage.items.a1.p1Rest')}
            </p>
            <p>
              <strong>{t('announcementsPage.items.a1.agendaTitle')}</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>{t('announcementsPage.items.a1.li1')}</li>
              <li>{t('announcementsPage.items.a1.li2')}</li>
            </ul>
          </div>
        );
      case 2:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>{t('announcementsPage.items.a2.p1Strong')}</strong>{' '}
              {t('announcementsPage.items.a2.p1Rest')}
            </p>
            <p>
              <strong>{t('announcementsPage.items.a2.agendaTitle')}</strong>
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>{t('announcementsPage.items.a2.li1')}</li>
              <li>{t('announcementsPage.items.a2.li2')}</li>
              <li>{t('announcementsPage.items.a2.li3')}</li>
              <li>{t('announcementsPage.items.a2.li4')}</li>
              <li>{t('announcementsPage.items.a2.li5')}</li>
              <li>{t('announcementsPage.items.a2.li6')}</li>
              <li>{t('announcementsPage.items.a2.li7')}</li>
            </ol>
          </div>
        );
      case 3:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>{t('announcementsPage.items.a3.p1')}</p>
            <p>{t('announcementsPage.items.a3.p2')}</p>
            <p>
              <strong>{t('announcementsPage.items.a3.warningStrong')}</strong>{' '}
              {t('announcementsPage.items.a3.warningRest')}
            </p>
          </div>
        );
      case 4:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>{t('announcementsPage.items.a4.p1Strong')}</strong>{' '}
              {t('announcementsPage.items.a4.p1Rest')}
            </p>
            <p>
              <strong>{t('announcementsPage.items.a4.agendaTitle')}</strong>
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>{t('announcementsPage.items.a4.li1')}</li>
              <li>{t('announcementsPage.items.a4.li2')}</li>
              <li>{t('announcementsPage.items.a4.li3')}</li>
              <li>{t('announcementsPage.items.a4.li4')}</li>
              <li>{t('announcementsPage.items.a4.li5')}</li>
              <li>{t('announcementsPage.items.a4.li6')}</li>
            </ol>
          </div>
        );
      case 5:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>{t('announcementsPage.items.a5.p1Strong')}</strong>{' '}
              {t('announcementsPage.items.a5.p1Rest')}
            </p>
            <p>
              <strong>{t('announcementsPage.items.a5.agendaTitle')}</strong>
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>{t('announcementsPage.items.a5.li1')}</li>
              <li>{t('announcementsPage.items.a5.li2')}</li>
              <li>{t('announcementsPage.items.a5.li3')}</li>
            </ol>
          </div>
        );
      case 6:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>{t('announcementsPage.items.a6.p1')}</p>
            <p>{t('announcementsPage.items.a6.p2')}</p>
          </div>
        );
      case 7:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>{t('announcementsPage.items.a7.p1')}</p>
            <p>
              <strong>{t('announcementsPage.items.a7.noteTitle')}</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>{t('announcementsPage.items.a7.li1')}</li>
              <li>{t('announcementsPage.items.a7.li2')}</li>
            </ul>
          </div>
        );
      case 8:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>{t('announcementsPage.items.a8.p1Strong')}</strong>{' '}
              {t('announcementsPage.items.a8.p1Rest')}
            </p>
            <p>
              <strong>{t('announcementsPage.items.a8.agendaTitle')}</strong>
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>{t('announcementsPage.items.a8.li1')}</li>
              <li>{t('announcementsPage.items.a8.li2')}</li>
              <li>{t('announcementsPage.items.a8.li3')}</li>
              <li>{t('announcementsPage.items.a8.li4')}</li>
              <li>{t('announcementsPage.items.a8.li5')}</li>
              <li>{t('announcementsPage.items.a8.li6')}</li>
            </ol>
          </div>
        );
      case 9:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>{t('announcementsPage.items.a9.p1')}</p>
            <p>{t('announcementsPage.items.a9.p2')}</p>
            <p>{t('announcementsPage.items.a9.p3')}</p>
          </div>
        );
      case 10:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>{t('announcementsPage.items.a10.p1')}</p>
            <p>{t('announcementsPage.items.a10.p2')}</p>
            <p>{t('announcementsPage.items.a10.p3')}</p>
          </div>
        );
      case 11:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>{t('announcementsPage.items.a11.p1')}</p>
          </div>
        );
      case 12:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>{t('announcementsPage.items.a12.p1Strong')}</strong>{' '}
              {t('announcementsPage.items.a12.p1Rest')}
            </p>
            <p>
              <strong>{t('announcementsPage.items.a12.agendaTitle')}</strong>
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>{t('announcementsPage.items.a12.li1')}</li>
              <li>{t('announcementsPage.items.a12.li2')}</li>
              <li>{t('announcementsPage.items.a12.li3')}</li>
              <li>{t('announcementsPage.items.a12.li4')}</li>
              <li>{t('announcementsPage.items.a12.li5')}</li>
              <li>{t('announcementsPage.items.a12.li6')}</li>
            </ol>
          </div>
        );
      case 13:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>{t('announcementsPage.items.a13.p1')}</p>
          </div>
        );
      case 14:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>{t('announcementsPage.items.a14.p1Strong')}</strong>{' '}
              {t('announcementsPage.items.a14.p1Rest')}
            </p>
            <p>
              <strong>{t('announcementsPage.items.a14.agendaTitle')}</strong>
            </p>
            <p>{t('announcementsPage.items.a14.p2')}</p>
          </div>
        );
      case 15:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>{t('announcementsPage.items.a15.p1')}</p>
            <p>{t('announcementsPage.items.a15.p2')}</p>
          </div>
        );
      case 16:
        return (
          <div className="space-y-3 text-neutral-600 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>{t('announcementsPage.items.a16.p1Strong')}</strong>{' '}
              {t('announcementsPage.items.a16.p1Rest')}
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>{t('announcementsPage.items.a16.li1')}</li>
              <li>{t('announcementsPage.items.a16.li2')}</li>
              <li>{t('announcementsPage.items.a16.li3')}</li>
              <li>{t('announcementsPage.items.a16.li4')}</li>
              <li>{t('announcementsPage.items.a16.li5')}</li>
              <li>{t('announcementsPage.items.a16.li6')}</li>
              <li>{t('announcementsPage.items.a16.li7')}</li>
            </ol>
          </div>
        );
      default:
        return null;
    }
  };

  const announcementsList = ANNOUNCEMENT_META.map((item) => ({
    ...item,
    title: t(`announcementsPage.items.a${item.id}.title`),
    content: renderAnnouncementContent(item.id),
  }));

  const itemsPerPage = 2;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentAnnouncements = announcementsList.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(announcementsList.length / itemsPerPage);

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="space-y-8 md:space-y-12 pb-16 md:pb-20 pt-6 md:pt-8">
          {/* Breadcrumbs */}
          <div className="container mx-auto px-4 max-w-6xl text-xs text-gray-500 flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-[#6400dc]">
              🏠
            </Link>
            <span>/</span>
            <Link to="/mer-masin" className="hover:text-[#6400dc]">
              {t('aboutUsPage.breadcrumb.aboutUs')}
            </Link>
            <span>/</span>
            <span className="text-neutral-800 font-semibold">
              {t('navbarPage.mainNav.announcements')}
            </span>
          </div>

          <div className="container mx-auto px-4 max-w-6xl space-y-6 md:space-y-8">
            {/* Title & Filter Icon Section */}
            <div className="flex justify-between items-center flex-wrap gap-4">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-950">
                {t('navbarPage.mainNav.announcements')}
              </h1>

              <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-xs sm:text-sm text-gray-600">
                <span>📅</span>
                <span className="text-gray-400">{t('announcementsPage.fromDate')}</span>
                <span>-</span>
                <span className="text-gray-400">{t('announcementsPage.toDate')}</span>
              </div>
            </div>

            {/* Main Content Layout with Background Graphics */}
            <div className="relative">
              <div className="absolute -left-16 top-10 w-48 h-48 bg-[#fff3cd]/40 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute left-12 top-32 z-0 hidden lg:block">
                <img
                  src="https://www.evoca.am/img/announcements-img.png"
                  alt={t('announcementsPage.imgAlt')}
                  className="w-72 object-contain opacity-90"
                />
              </div>

              {/* Announcements Accordion List */}
              <div className="relative z-10 lg:ml-80 space-y-4 text-left">
                {currentAnnouncements.map((item) => (
                  <div
                    key={item.id}
                    className="border border-gray-200 rounded-2xl overflow-hidden shadow-xs bg-white transition hover:border-[#6400dc]/50"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.id)}
                      className="w-full text-left p-4 sm:p-5 md:p-6 flex justify-between items-center gap-4 font-bold text-neutral-900 text-xs sm:text-sm md:text-base hover:text-[#6400dc] transition cursor-pointer"
                    >
                      <div className="space-y-1">
                        <span className="text-[11px] sm:text-xs text-gray-400 font-medium block">
                          {item.date}
                        </span>
                        <span>{item.title}</span>
                      </div>
                      <span
                        className={`text-lg sm:text-xl transform transition-transform duration-300 shrink-0 ${
                          openId === item.id ? 'rotate-180 text-[#6400dc]' : 'text-gray-400'
                        }`}
                      >
                        ∨
                      </span>
                    </button>

                    {openId === item.id && (
                      <div className="px-4 sm:px-5 md:px-6 pb-6 pt-2 border-t border-gray-100 bg-[#f8f9fa]/50">
                        {item.content}
                      </div>
                    )}
                  </div>
                ))}

                {/* Pagination */}
                <div className="flex items-center justify-center gap-2 pt-6 sm:pt-8 flex-wrap">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        setCurrentPage(num);
                        setOpenId(null);
                      }}
                      className={`w-9 h-9 rounded-lg font-bold text-xs sm:text-sm transition cursor-pointer flex items-center justify-center ${
                        currentPage === num
                          ? 'bg-[#6400dc] text-white shadow-sm'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label={t('announcementsPage.nextPage')}
                    onClick={() => {
                      if (currentPage < totalPages) {
                        setCurrentPage(currentPage + 1);
                        setOpenId(null);
                      }
                    }}
                    className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 font-bold text-xs sm:text-sm flex items-center justify-center cursor-pointer"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}