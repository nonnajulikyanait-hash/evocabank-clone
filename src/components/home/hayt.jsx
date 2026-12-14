import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../layout/navbar';
import EvocaOnlineMobile from './evocaonlinemobile';
import Footer from './footer';

const INITIAL_FORM_DATA = {
  firstName: '',
  lastName: '',
  phone: '',
  companyName: '',
  hvhh: '',
  creationDate: '',
  street: '',
  region: '',
  city: '',
  zip: '',
  directorFirstName: '',
  directorLastName: '',
  directorPassport: '',
  passportDate: '',
  passportIssuer: '',
  contactPhone: '',
  contactEmail: '',
  legalForm: '',
  terminalType: '',
  pointName: '',
  pointAddress: '',
  website: '',
  avgTurnover: '',
  goodsDescription: '',
  previousPayments: '',
  expectedTurnover: '',
  notes: '',
  agreement: false
};

export default function Hayt() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});

  const legalForms = ['ԱՁ', 'ՍՊԸ', 'ՓԲԸ', 'ԲԲԸ', 'Այլ'];
  const terminalTypes = ['POS', 'ՀԴՄ POS', 'V-POS', 'M-POS'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.companyName.trim()) newErrors.companyName = true;
    if (!formData.hvhh.trim()) newErrors.hvhh = true;
    if (!formData.creationDate) newErrors.creationDate = true;
    if (!formData.directorPassport.trim()) newErrors.directorPassport = true;
    if (!formData.passportDate) newErrors.passportDate = true;
    if (!formData.passportIssuer.trim()) newErrors.passportIssuer = true;
    if (!formData.contactPhone.trim()) newErrors.contactPhone = true;
    if (!formData.legalForm) newErrors.legalForm = true;
    if (!formData.terminalType) newErrors.terminalType = true;
    if (!formData.pointName.trim()) newErrors.pointName = true;
    if (!formData.goodsDescription.trim()) newErrors.goodsDescription = true;
    if (!formData.expectedTurnover.trim()) newErrors.expectedTurnover = true;
    if (!formData.agreement) newErrors.agreement = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      alert(t('terminalApplicationPage.submittedAlert'));
      setFormData(INITIAL_FORM_DATA);
    }
  };

  const renderRequiredError = (field) =>
    errors[field] ? (
      <p className="text-red-500 text-xs mt-1 font-medium">
        {t('terminalApplicationPage.errors.requiredField')}
      </p>
    ) : null;

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-800 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-6 md:py-8 text-left">
          {/* Breadcrumbs */}
          <div className="text-xs text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
            <span>🏠</span>
            <span>/</span>
            <span>{t('terminalApplicationPage.breadcrumb.business')}</span>
            <span>/</span>
            <span>{t('terminalApplicationPage.breadcrumb.digital')}</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">{t('terminalApplicationPage.title')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 mb-6 md:mb-8">
            {t('terminalApplicationPage.title')}
          </h1>

          <div className="flex gap-8 items-start mb-12">
            {/* Սոց․ ցանցերի կոճակներ */}
            <div className="hidden md:flex flex-col gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 sticky top-28">
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">f</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm font-bold">in</span>
              <span className="cursor-pointer hover:text-[#6400dc] text-sm">📷</span>
            </div>

            {/* Հայտի Ձևաթուղթ (Form) */}
            <div className="flex-1 bg-white border border-gray-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-10 shadow-xs w-full">
              <h2 className="text-base sm:text-lg md:text-xl font-bold text-[#6400dc] mb-6 sm:mb-8 pb-4 border-b border-gray-100">
                {t('terminalApplicationPage.formHeading')}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6 text-xs sm:text-sm">
                {/* Անուն Ազգանուն */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.fullName')}
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder={t('terminalApplicationPage.placeholders.firstName')}
                        className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder={t('terminalApplicationPage.placeholders.lastName')}
                        className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                      />
                    </div>
                  </div>
                </div>

                {/* Հեռախոսի համար */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.phone')}
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:border-[#6400dc]">
                    <span className="bg-gray-50 px-3 py-3 border-r border-gray-200 text-gray-500 font-medium">
                      🇦🇲 +374
                    </span>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t('terminalApplicationPage.placeholders.phone')}
                      className="w-full p-3 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Կազմակերպության անվանում * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.companyName')} *
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.companyName
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('companyName')}
                </div>

                {/* ՀՎՀՀ * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.hvhh')} *
                  </label>
                  <input
                    type="text"
                    name="hvhh"
                    value={formData.hvhh}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.hvhh
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('hvhh')}
                </div>

                {/* Կազմակերպության ստեղծման ամսաթիվ * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.creationDate')} *
                  </label>
                  <input
                    type="date"
                    name="creationDate"
                    value={formData.creationDate}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.creationDate
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('creationDate')}
                </div>

                {/* Իրավաբանական հասցե */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.legalAddress')}
                  </label>
                  <div className="space-y-3">
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      placeholder={t('terminalApplicationPage.placeholders.street')}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="region"
                        value={formData.region}
                        onChange={handleChange}
                        placeholder={t('terminalApplicationPage.placeholders.region')}
                        className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                      />
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder={t('terminalApplicationPage.placeholders.city')}
                        className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                      />
                    </div>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      placeholder={t('terminalApplicationPage.placeholders.zip')}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>

                {/* Տնօրենի Անուն Ազգանուն */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.directorFullName')}
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="directorFirstName"
                      value={formData.directorFirstName}
                      onChange={handleChange}
                      placeholder={t('terminalApplicationPage.placeholders.firstName')}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                    />
                    <input
                      type="text"
                      name="directorLastName"
                      value={formData.directorLastName}
                      onChange={handleChange}
                      placeholder={t('terminalApplicationPage.placeholders.lastName')}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                    />
                  </div>
                </div>

                {/* Տնօրենի անձնագրի համարը * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.directorPassport')} *
                  </label>
                  <input
                    type="text"
                    name="directorPassport"
                    value={formData.directorPassport}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.directorPassport
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('directorPassport')}
                </div>

                {/* Անձնագրի տրման ամսաթիվը * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.passportDate')} *
                  </label>
                  <input
                    type="date"
                    name="passportDate"
                    value={formData.passportDate}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.passportDate
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('passportDate')}
                </div>

                {/* Ում կողմից է տրված * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.passportIssuer')} *
                  </label>
                  <input
                    type="text"
                    name="passportIssuer"
                    value={formData.passportIssuer}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.passportIssuer
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('passportIssuer')}
                </div>

                {/* Խնդրում ենք նշել իրավասու կոնտակտային անձի հեռախոսահամարները * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.contactPhone')} *
                  </label>
                  <input
                    type="text"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.contactPhone
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('contactPhone')}
                </div>

                {/* Խնդրում ենք նշել իրավասու կոնտակտային անձի էլ․ փոստի հասցեն */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.contactEmail')}
                  </label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                  />
                </div>

                {/* Կազմակերպության իրավական ձևը * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.legalForm')} *
                  </label>
                  <div className="flex flex-wrap gap-4 pt-1">
                    {legalForms.map((item) => (
                      <label key={item} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="legalForm"
                          value={item}
                          checked={formData.legalForm === item}
                          onChange={handleChange}
                          className="accent-[#6400dc]"
                        />
                        <span>{t(`terminalApplicationPage.options.legalForms.${item}`)}</span>
                      </label>
                    ))}
                  </div>
                  {renderRequiredError('legalForm')}
                </div>

                {/* Պահանջվող տերմինալի ձևը * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.terminalType')} *
                  </label>
                  <div className="flex flex-wrap gap-4 pt-1">
                    {terminalTypes.map((item) => (
                      <label key={item} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="terminalType"
                          value={item}
                          checked={formData.terminalType === item}
                          onChange={handleChange}
                          className="accent-[#6400dc]"
                        />
                        <span>{t(`terminalApplicationPage.options.terminalTypes.${item}`)}</span>
                      </label>
                    ))}
                  </div>
                  {renderRequiredError('terminalType')}
                </div>

                {/* Առևտրային և սպասարկման կետի անվանում * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.pointName')} *
                  </label>
                  <input
                    type="text"
                    name="pointName"
                    value={formData.pointName}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.pointName
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('pointName')}
                </div>

                {/* Առևտրային և սպասարկման կետի հասցե */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.pointAddress')}
                  </label>
                  <input
                    type="text"
                    name="pointAddress"
                    value={formData.pointAddress}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                  />
                </div>

                {/* Ինտերնետային կայքի անվանում (V-POS-ի դեպքում) */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.website')}
                  </label>
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                  />
                </div>

                {/* Վերջին տարվա, ամսվա միջին շրջանառությունը ՀՀ դրամով */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.avgTurnover')}
                  </label>
                  <input
                    type="text"
                    name="avgTurnover"
                    value={formData.avgTurnover}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                  />
                </div>

                {/* Կազմակերպության կողմից վաճառվող ապրանքների կամ ծառայությունների համառոտ նկարագիրը * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.goodsDescription')} *
                  </label>
                  <textarea
                    rows="3"
                    name="goodsDescription"
                    value={formData.goodsDescription}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.goodsDescription
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('goodsDescription')}
                </div>

                {/* Նախկին վճարումներ */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.previousPayments')}
                  </label>
                  <textarea
                    rows="3"
                    name="previousPayments"
                    value={formData.previousPayments}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                  />
                </div>

                {/* Կանխատեսվող ամսական իրացում * */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.expectedTurnover')} *
                  </label>
                  <input
                    type="text"
                    name="expectedTurnover"
                    value={formData.expectedTurnover}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl focus:outline-none ${
                      errors.expectedTurnover
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-gray-200 focus:border-[#6400dc]'
                    }`}
                  />
                  {renderRequiredError('expectedTurnover')}
                </div>

                {/* Նշումների համար */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">
                    {t('terminalApplicationPage.labels.notes')}
                  </label>
                  <textarea
                    rows="3"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#6400dc]"
                  />
                </div>

                {/* Համաձայնության Checkbox * */}
                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreement"
                      checked={formData.agreement}
                      onChange={handleChange}
                      className="mt-1 accent-[#6400dc]"
                    />
                    <span
                      className={`text-xs text-gray-600 leading-relaxed ${
                        errors.agreement ? 'text-red-500 font-medium' : ''
                      }`}
                    >
                      {t('terminalApplicationPage.labels.agreement')}
                    </span>
                  </label>
                  {errors.agreement && (
                    <p className="text-red-500 text-xs mt-1 font-medium">
                      {t('terminalApplicationPage.errors.agreementRequired')}
                    </p>
                  )}
                </div>

                {/* Ուղարկել Կոճակ */}
                <div className="pt-4 flex justify-center">
                  <button
                    type="submit"
                    className="bg-[#6400dc] hover:bg-opacity-90 text-white font-bold text-xs sm:text-sm px-10 py-3 rounded-full transition shadow-md cursor-pointer"
                  >
                    {t('terminalApplicationPage.submitButton')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>

        <EvocaOnlineMobile />
      </div>

      <Footer />
    </div>
  );
}