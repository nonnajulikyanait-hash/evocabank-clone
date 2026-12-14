import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import Footer from './footer';

const MEMBER_MEDIA = {
  council: [
    { id: 'varuzhanAvetiqyan', img: 'https://www.evoca.am/images-cache/team_members/1/16776012013335/230x230.png' },
    { id: 'martaEcharri', img: 'https://www.evoca.am/images-cache/team_members/1/17544805530896/230x230.png', hasExtra: true },
    { id: 'vazgenGevorkyan', img: 'https://www.evoca.am/images-cache/team_members/1/17550915579199/230x230.png' },
    { id: 'marinaBouki', img: 'https://www.evoca.am/images-cache/team_members/1/17544805642771/230x230.png' },
    { id: 'joseMariaMoreno', img: 'https://www.evoca.am/images-cache/team_members/1/1675080847328/230x230.png' },
    { id: 'pierreKaziyak', img: 'https://www.evoca.am/images-cache/team_members/1/17544805424545/230x230.png' },
    { id: 'arkadySandler', img: 'https://www.evoca.am/images-cache/team_members/1/17884208691388/230x230.png' },
  ],
  board: [
    { id: 'karenYeghiazaryan', img: 'https://www.evoca.am/images-cache/team_members/1/1660202833495/230x230.png' },
    { id: 'armenHakobyan', img: 'https://www.evoca.am/images-cache/team_members/1/16602027630068/230x230.png' },
    { id: 'tatevikKhachatryan', img: 'https://www.evoca.am/images-cache/team_members/1/16602030244095/230x230.png' },
    { id: 'haykPetrosyan', img: 'https://www.evoca.am/images-cache/team_members/1/16602028118681/230x230.png' },
    { id: 'lilitGaboyan', img: 'https://www.evoca.am/images-cache/team_members/1/16602028538342/230x230.png' },
    { id: 'mherSahakyan', img: 'https://www.evoca.am/images-cache/team_members/1/1660202833495/230x230.png' },
  ],
  audit: [
    { id: 'nazeliYeghoyan', img: 'https://www.evoca.am/images-cache/team_members/1/16282549740688/230x230.png' },
  ],
};

export default function Xekavarutyun() {
  const { t } = useTranslation();
  const [selectedMember, setSelectedMember] = useState(null);

  const buildMembers = (groupKey) =>
    MEMBER_MEDIA[groupKey].map((item) => {
      const memberData = t(`managementPage.members.${groupKey}.${item.id}`, {
        returnObjects: true,
      });
      return {
        ...item,
        name: memberData.name,
        title: memberData.title,
        education: Array.isArray(memberData.education) ? memberData.education : [],
        career: Array.isArray(memberData.career) ? memberData.career : [],
        extra: item.hasExtra ? memberData.extra : null,
      };
    });

  const managementData = {
    council: buildMembers('council'),
    board: buildMembers('board'),
    audit: buildMembers('audit'),
  };

  const renderSection = (sectionKey, titleText, members) => (
    <section className={sectionKey === 'council' ? 'space-y-6' : 'space-y-6 pt-4 sm:pt-6'}>
      <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 border-b pb-3">
        {titleText}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
        {members.map((person) => (
          <div
            key={person.id}
            onClick={() => setSelectedMember(person)}
            className="bg-gray-50 rounded-3xl p-6 border border-gray-100 shadow-xs flex flex-col items-center text-center cursor-pointer hover:shadow-md transition"
          >
            <img
              src={person.img}
              alt={person.name}
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover mb-4 shadow-sm"
            />
            <h3 className="font-bold text-sm sm:text-base text-neutral-900 mb-1">
              {person.name}
            </h3>
            <p className="text-xs text-[#6400dc] font-medium">{person.title}</p>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Sub-header navigation menu for About Us */}
        <div className="bg-[#6400dc] text-white py-3 px-4 md:px-8 shadow-inner">
          <div className="container mx-auto flex gap-6 text-xs font-semibold overflow-x-auto whitespace-nowrap scrollbar-none">
            <Link to="/mer-masin" className="text-purple-200 hover:text-white cursor-pointer shrink-0">
              {t('aboutUsPage.subnav.general')}
            </Link>
            <Link to="/mer-masin/karucvacq" className="text-purple-200 hover:text-white cursor-pointer shrink-0">
              {t('aboutUsPage.subnav.structure')}
            </Link>
            <Link to="/mer-masin/bajneterer" className="text-purple-200 hover:text-white cursor-pointer shrink-0">
              {t('aboutUsPage.subnav.shareholders')}
            </Link>
            <span className="border-b-2 border-white pb-1 cursor-pointer font-black shrink-0">
              {t('aboutUsPage.subnav.management')}
            </span>
            <Link to="/mer-masin/gortsynkerner" className="text-purple-200 hover:text-white cursor-pointer shrink-0">
              {t('aboutUsPage.subnav.partners')}
            </Link>
            <Link to="/mer-masin/mrcanakner" className="text-purple-200 hover:text-white cursor-pointer shrink-0">
              {t('aboutUsPage.subnav.awards')}
            </Link>
            <Link to="/mer-masin/csr" className="text-purple-200 hover:text-white cursor-pointer shrink-0">
              {t('aboutUsPage.subnav.csr')}
            </Link>
            <Link to="/mer-masin/xumb" className="text-purple-200 hover:text-white cursor-pointer shrink-0">
              {t('aboutUsPage.subnav.group')}
            </Link>
          </div>
        </div>

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-10 md:space-y-12 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 flex items-center gap-2 overflow-x-auto whitespace-nowrap">
            <Link to="/mer-masin" className="hover:text-[#6400dc] shrink-0">
              {t('aboutUsPage.breadcrumb.aboutUs')}
            </Link>
            <span>/</span>
            <span className="shrink-0">{t('aboutUsPage.breadcrumb.aboutEvoca')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium shrink-0">
              {t('aboutUsPage.subnav.management')}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 md:mb-8">
            {t('managementPage.title')}
          </h1>

          {/* 1. Բանկի խորհուրդ */}
          {renderSection('council', t('managementPage.sections.council'), managementData.council)}

          {/* 2. Բանկի վարչություն */}
          {renderSection('board', t('managementPage.sections.board'), managementData.board)}

          {/* 3. Բանկի ներքին աուդիտ */}
          {renderSection('audit', t('managementPage.sections.audit'), managementData.audit)}

          {/* Detail Modal when clicked on a member */}
          {selectedMember && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative shadow-2xl space-y-6">
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 text-gray-600 font-bold flex items-center justify-center hover:bg-gray-200 cursor-pointer"
                >
                  ✕
                </button>

                <div className="flex flex-col sm:flex-row items-center gap-6 border-b pb-6 text-center sm:text-left">
                  <img
                    src={selectedMember.img}
                    alt={selectedMember.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover shadow-md shrink-0"
                  />
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-neutral-900 mb-1">
                      {selectedMember.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6400dc] font-bold">
                      {selectedMember.title}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed">
                  {selectedMember.education.length > 0 && (
                    <div>
                      <h4 className="font-extrabold text-[#6400dc] uppercase mb-2">
                        {t('managementPage.modal.education')}
                      </h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {selectedMember.education.map((edu, i) => (
                          <li key={i}>{edu}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedMember.career.length > 0 && (
                    <div>
                      <h4 className="font-extrabold text-[#6400dc] uppercase mb-2">
                        {t('managementPage.modal.career')}
                      </h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {selectedMember.career.map((car, i) => (
                          <li key={i}>{car}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedMember.extra && (
                    <div>
                      <h4 className="font-extrabold text-[#6400dc] uppercase mb-2">
                        {t('managementPage.modal.extra')}
                      </h4>
                      <p>{selectedMember.extra}</p>
                    </div>
                  )}
                </div>

                <div className="text-right pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => setSelectedMember(null)}
                    className="w-full sm:w-auto bg-[#6400dc] text-white px-6 py-2.5 rounded-full font-bold text-xs hover:bg-opacity-90 cursor-pointer"
                  >
                    {t('managementPage.modal.close')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}