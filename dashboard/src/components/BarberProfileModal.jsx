import { useEffect, useLayoutEffect, useMemo, useState, useRef } from 'react';
import { Scissors, Check } from 'lucide-react';
import { getCountryCallingCode, parsePhoneNumberFromString } from 'libphonenumber-js';
import ReactCountryFlag from 'react-country-flag';

const WHATSAPP_COUNTRIES = [
  { code: 'PS', label: 'فلسطين' },
  { code: 'IL', label: 'إسرائيل' },
  { code: 'JO', label: 'الأردن' },
  { code: 'SA', label: 'السعودية' },
  { code: 'AE', label: 'الإمارات' },
  { code: 'EG', label: 'مصر' },
  { code: 'LB', label: 'لبنان' },
  { code: 'SY', label: 'سوريا' },
  { code: 'IQ', label: 'العراق' },
  { code: 'US', label: 'أمريكا / كندا' },
  { code: 'GB', label: 'بريطانيا' },
];

const defaultWhatsappCountry = 'PS';

const getDialByCountry = (countryCode) => {
  try {
    return `+${getCountryCallingCode(countryCode || defaultWhatsappCountry)}`;
  } catch {
    return `+${getCountryCallingCode(defaultWhatsappCountry)}`;
  }
};

const parseWhatsappParts = (input) => {
  const raw = String(input || '').trim();

  if (!raw) {
    return { country: defaultWhatsappCountry, local: '' };
  }

  try {
    const phone = parsePhoneNumberFromString(raw.startsWith('+') ? raw : `+${raw.replace(/\D/g, '')}`);

    if (phone?.country) {
      return {
        country: phone.country,
        local: phone.nationalNumber || '',
      };
    }
  } catch {
    // fallback below
  }

  const digitsOnly = raw.replace(/\D/g, '');

  const sorted = [...WHATSAPP_COUNTRIES].sort(
    (a, b) =>
      getDialByCountry(b.code).replace(/\D/g, '').length -
      getDialByCountry(a.code).replace(/\D/g, '').length
  );

  for (const country of sorted) {
    const dialDigits = getDialByCountry(country.code).replace(/\D/g, '');
    if (digitsOnly.startsWith(dialDigits)) {
      return {
        country: country.code,
        local: digitsOnly.slice(dialDigits.length),
      };
    }
  }

  return { country: defaultWhatsappCountry, local: digitsOnly };
};

const combineWhatsapp = (countryCode, localDigits) => {
  const local = String(localDigits || '').replace(/\D/g, '');
  if (!local) return '';
  return `${getDialByCountry(countryCode)}${local}`;
};

const getWhatsappValidation = (countryCode, localDigits) => {
  const full = combineWhatsapp(countryCode, localDigits);
  if (!full) return { isValid: true, message: '' };

  try {
    const phone = parsePhoneNumberFromString(full);
    if (!phone) {
      return { isValid: false, message: 'تعذر التحقق من رقم الواتساب' };
    }

    if (!phone.isPossible()) {
      return { isValid: false, message: 'رقم الواتساب غير مكتمل أو غير صحيح' };
    }

    return { isValid: true, message: '' };
  } catch {
    return { isValid: false, message: 'رقم الواتساب غير صحيح' };
  }
};

const BIO_MAX_LENGTH = 120;
const createInitialForm = (barberProfile) => ({
  name: barberProfile?.name || '',
  phone: barberProfile?.phone || '',
  whatsapp_number: barberProfile?.whatsapp_number || '',
  messenger_page_id: barberProfile?.messenger_page_id || '',
  address: barberProfile?.address || '',
  bio: barberProfile?.bio || '',
  profile_image_url: barberProfile?.profile_image_url || '',
});

function BarberProfileModal({
  barberId,
  onClose,
  barberProfile,
  barberProfileLoading,
  barberProfileSaving,
  onSave,
  onUploadImage,
  presentationActive = true,
}) {
  const [form, setForm] = useState(() => createInitialForm(barberProfile));
  const [whatsappCountry, setWhatsappCountry] = useState(defaultWhatsappCountry);
  const [whatsappLocal, setWhatsappLocal] = useState('');

  const [selectedImagePreview, setSelectedImagePreview] = useState('');
  const [uploadSuccessFlash, setUploadSuccessFlash] = useState(false);
  const [uploadErrorFlash, setUploadErrorFlash] = useState('');

  const [isImageUploading, setIsImageUploading] = useState(false);
  const fileInputRef = useRef(null);
  const isBusy = barberProfileSaving || isImageUploading;
  
  const selectedWhatsappCountry = useMemo(
  () =>
    WHATSAPP_COUNTRIES.find((country) => country.code === whatsappCountry) ||
    WHATSAPP_COUNTRIES[0],
  [whatsappCountry]
);

const combinedWhatsappNumber = useMemo(
  () => combineWhatsapp(whatsappCountry, whatsappLocal),
  [whatsappCountry, whatsappLocal]
);

const whatsappValidation = useMemo(
  () => getWhatsappValidation(whatsappCountry, whatsappLocal),
  [whatsappCountry, whatsappLocal]
);

  useEffect(() => {
  setForm(createInitialForm(barberProfile));
  const parts = parseWhatsappParts(barberProfile?.whatsapp_number);
  setWhatsappCountry(parts.country);
  setWhatsappLocal(parts.local);
}, [barberProfile]);

  useEffect(() => {
    if (!uploadSuccessFlash && !uploadErrorFlash) return undefined;
    const t = setTimeout(() => {
      setUploadSuccessFlash(false);
      setUploadErrorFlash('');
    }, 4200);
    return () => clearTimeout(t);
  }, [uploadSuccessFlash, uploadErrorFlash]);

  useLayoutEffect(() => {
    const id = 'barber-profile-upload-ux-styles';
    if (document.getElementById(id)) return undefined;
    const el = document.createElement('style');
    el.id = id;
    el.textContent = `

          .barber-smart-input,
      .barber-smart-textarea,
      .barber-whatsapp-smart {
        transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
      }

      .barber-smart-input:focus,
      .barber-smart-textarea:focus {
        border-color: rgba(184, 119, 74, 0.75) !important;
        box-shadow: 0 0 0 4px rgba(184, 119, 74, 0.12);
        background: #fffdfb;
      }

      .barber-whatsapp-smart:focus-within {
        border-color: rgba(184, 119, 74, 0.75) !important;
        box-shadow: 0 0 0 4px rgba(184, 119, 74, 0.10);
        background: #fffdfb;
      }

      @keyframes barberUploadSpin {
        to { transform: rotate(360deg); }
      }
      @keyframes barberPreviewFadeIn {
        from { opacity: 0; transform: scale(0.98); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes barberToastEnter {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .barber-upload-toast {
        animation: barberToastEnter 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .barber-preview-ring {
        transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
      }
      .barber-preview-ring:hover {
        transform: scale(1.02);
        box-shadow: 0 12px 28px rgba(62, 38, 26, 0.12), 0 0 0 1px rgba(184, 119, 74, 0.18);
      }
      .barber-preview-img {
        animation: barberPreviewFadeIn 0.45s ease both;
      }
      .barber-upload-spinner {
        display: inline-block;
        animation: barberUploadSpin 0.75s linear infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .barber-upload-toast { animation: none; }
        .barber-preview-img { animation: none; }
        .barber-upload-spinner { animation: none; opacity: 0.85; }
        .barber-preview-ring:hover { transform: none; }
      }
    `;
    document.head.appendChild(el);
    return undefined;
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleWhatsappCountryChange = (e) => {
  const country = e.target.value;
  setWhatsappCountry(country);
  setForm((prev) => ({
    ...prev,
    whatsapp_number: combineWhatsapp(country, whatsappLocal),
  }));
};

const handleWhatsappLocalChange = (e) => {
  const local = e.target.value.replace(/\D/g, '');
  setWhatsappLocal(local);
  setForm((prev) => ({
    ...prev,
    whatsapp_number: combineWhatsapp(whatsappCountry, local),
  }));
};

  const handleResetToInitialProfile = () => {
    const initialForm = createInitialForm(barberProfile);
    const parts = parseWhatsappParts(initialForm.whatsapp_number);

    setForm(initialForm);
    setWhatsappCountry(parts.country);
    setWhatsappLocal(parts.local);
    setUploadErrorFlash('');
    setUploadSuccessFlash(false);
    setSelectedImagePreview('');
  };

  const handleClearBio = () => {
    setForm((prev) => ({
      ...prev,
      bio: '',
    }));
  };

  const handleCopyPhoneToWhatsapp = () => {
    const phoneDigits = String(form.phone || '').replace(/\D/g, '');

    if (!phoneDigits) return;

    setWhatsappLocal(phoneDigits);
    setForm((prev) => ({
      ...prev,
      whatsapp_number: combineWhatsapp(whatsappCountry, phoneDigits),
    }));
  };

  const handleQuickSelectImage = () => {
    if (isImageUploading) return;
    fileInputRef.current?.click();
  };


  const handleSelectImage = async (event) => {
  const file = event.target.files?.[0];

  if (!file) {
    setSelectedImagePreview('');
    setUploadErrorFlash('');
    setUploadSuccessFlash(false);
    return;
  }

  if (!file.type.startsWith('image/')) {
    setSelectedImagePreview('');
    setUploadErrorFlash('الملف المختار يجب أن يكون صورة فقط');
    setUploadSuccessFlash(false);
    return;
  }

  if (!barberId) {
    setUploadErrorFlash('تعذر تحديد الحلاق المطلوب');
    setUploadSuccessFlash(false);
    return;
  }

  const previewUrl = URL.createObjectURL(file);

  setSelectedImagePreview(previewUrl);
  setUploadErrorFlash('');
  setUploadSuccessFlash(false);

  try {
    setIsImageUploading(true);

    const updatedBarber = await onUploadImage(file);

    setForm((prev) => ({
      ...prev,
      profile_image_url:
        updatedBarber?.profile_image_url || prev.profile_image_url,
    }));

    setUploadSuccessFlash(true);
    URL.revokeObjectURL(previewUrl);
    setSelectedImagePreview('');
  } catch (error) {
    setUploadSuccessFlash(false);
    setUploadErrorFlash(error?.message || 'فشل رفع الصورة، حاول مرة أخرى');
  } finally {
    setIsImageUploading(false);
    if (event.target) {
      event.target.value = '';
    }
  }
};

  
  const handleSubmit = async (event) => {
    event.preventDefault();

    await onSave({
      name: form.name.trim(),
      phone: form.phone.trim(),
      whatsapp_number: combinedWhatsappNumber.trim(),
      messenger_page_id: form.messenger_page_id.trim(),
      address: form.address.trim(),
      bio: form.bio.trim(),
      profile_image_url: form.profile_image_url.trim(),
    });
  };
  
    const profileCompletionItems = [
    {
      key: 'image',
      label: 'الصورة',
      done: Boolean(form.profile_image_url || selectedImagePreview),
    },
    {
      key: 'whatsapp',
      label: 'الواتساب',
      done: Boolean(combinedWhatsappNumber) && whatsappValidation.isValid,
    },
    {
      key: 'bio',
      label: 'النبذة',
      done: Boolean(form.bio.trim()),
    },
    {
      key: 'address',
      label: 'العنوان',
      done: Boolean(form.address.trim()),
    },
  ];

  const completedProfileItemsCount = profileCompletionItems.filter(
    (item) => item.done
  ).length;


  const currentPreviewImage = selectedImagePreview || form.profile_image_url;



  return (
  <div
    style={{
      ...styles.overlay,
      opacity: presentationActive ? 1 : 0,
      transition: 'opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
    }}
  >
    <div
      style={{
        ...styles.card,
        transform: presentationActive ? 'scale(1)' : 'scale(0.96)',
        opacity: presentationActive ? 1 : 0,
        transition:
          'opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1), transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div style={styles.header}>
        <button
          type="button"
          style={styles.closeButton}
          onClick={onClose}
          disabled={isBusy}
          aria-label="إغلاق"
        >
          ×
        </button>

        <div style={styles.headerCenter}>
          <h2 style={styles.title}>Barber Profile</h2>
          <p style={styles.subtitle}>تعديل بيانات الملف الشخصي للحلاق</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.profileSummaryCard}>
          <div style={styles.profileSummaryTop}>
            <div style={styles.profileSummaryAvatarWrap}>
              {currentPreviewImage ? (
                <img
                  src={currentPreviewImage}
                  alt="صورة الحلاق"
                  style={styles.profileSummaryAvatar}
                />
              ) : (
                <div style={styles.profileSummaryAvatarPlaceholder}>
                  <Scissors size={24} strokeWidth={1.8} />
                </div>
              )}
            </div>

            <div style={styles.profileSummaryMainInfo}>
              <div style={styles.profileSummaryBadge}>الملف الشخصي المهني</div>

              <h3 style={styles.profileSummaryName}>
                {form.name?.trim() || 'اسم الحلاق'}
              </h3>

              <p style={styles.profileSummarySubtext}>
                راجع بياناتك الأساسية وعدّلها بسهولة من هذه الصفحة
              </p>
            </div>
          </div>

          <div style={styles.profileSummaryMetaGrid}>
            <div style={styles.profileSummaryMetaItem}>
              <span style={styles.profileSummaryMetaLabel}>رقم الهاتف</span>
              <span style={styles.profileSummaryMetaValue}>
                {form.phone?.trim() || 'لم يتم إدخال رقم الهاتف'}
              </span>
            </div>

            <div style={styles.profileSummaryMetaItem}>
              <span style={styles.profileSummaryMetaLabel}>رقم الواتساب</span>
              <span style={styles.profileSummaryMetaValue}>
                {combinedWhatsappNumber?.trim() || 'لم يتم إدخال رقم الواتساب'}
              </span>
            </div>

            <div style={styles.profileSummaryMetaItem}>
              <span style={styles.profileSummaryMetaLabel}>العنوان</span>
              <span style={styles.profileSummaryMetaValue}>
                {form.address?.trim() || 'لم يتم إدخال العنوان'}
              </span>
            </div>
          </div>
        </div>

        <div style={styles.profileStatusCard}>
          <div style={styles.profileStatusHeader}>
            <p style={styles.profileStatusTitle}>حالة اكتمال الملف الشخصي</p>
            <div style={styles.profileStatusProgressBadge}>
              {completedProfileItemsCount} / {profileCompletionItems.length}
            </div>
          </div>

          <div style={styles.profileStatusChips}>
            {profileCompletionItems.map((item) => (
              <div
                key={item.key}
                style={{
                  ...styles.profileStatusChip,
                  ...(item.done
                    ? styles.profileStatusChipDone
                    : styles.profileStatusChipPending),
                }}
              >
                <span
                  style={{
                    ...styles.profileStatusDot,
                    ...(item.done
                      ? styles.profileStatusDotDone
                      : styles.profileStatusDotPending),
                  }}
                />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <p style={styles.profileStatusHint}>
            راجع العناصر غير المكتملة لإكمال بيانات الحساب بشكل أفضل
          </p>
        </div>

        <div style={styles.quickActionsCard}>
          <div style={styles.quickActionsHeader}>
            <p style={styles.quickActionsTitle}>إجراءات سريعة</p>
            <p style={styles.quickActionsHint}>
              اختصارات تساعدك على تعديل البيانات بسرعة أكبر
            </p>
          </div>

          <div style={styles.quickActionsRow}>
            <button
              type="button"
              style={styles.quickActionButton}
              onClick={handleQuickSelectImage}
              disabled={isImageUploading}
            >
              تغيير الصورة
            </button>

            <button
              type="button"
              style={styles.quickActionButton}
              onClick={handleClearBio}
              disabled={isBusy}
            >
              مسح النبذة
            </button>

            <button
              type="button"
              style={styles.quickActionButton}
              onClick={handleCopyPhoneToWhatsapp}
              disabled={isBusy || !form.phone.trim()}
            >
              نسخ الهاتف إلى الواتساب
            </button>

            <button
              type="button"
              style={styles.quickActionButtonMuted}
              onClick={handleResetToInitialProfile}
              disabled={isBusy}
            >
              استعادة البيانات الأصلية
            </button>
          </div>
        </div>

        <div style={styles.sectionCard}>
          <div style={styles.sectionCardHeader}>
            <h3 style={styles.sectionHeading}>صورة الملف الشخصي</h3>
            <p style={styles.sectionCardHint}>
              أضف أو غيّر صورة الحلاق لتظهر بشكل أنيق داخل الحساب
            </p>
          </div>

          <div style={styles.imageSection}>
            <div style={styles.imageUploadColumn}>
              <div
                className="barber-preview-ring"
                style={{
                  ...styles.imagePreviewWrap,
                  ...(isImageUploading ? styles.imagePreviewWrapUploading : {}),
                }}
              >
                {currentPreviewImage ? (
                  <img
                    key={currentPreviewImage}
                    src={currentPreviewImage}
                    alt="صورة الحلاق"
                    className="barber-preview-img"
                    style={styles.imagePreview}
                  />
                ) : (
                  <div style={styles.imagePlaceholder}>
                    <span style={styles.imagePlaceholderIcon} aria-hidden>
                      <Scissors size={26} strokeWidth={1.6} />
                    </span>
                    <span style={styles.imagePlaceholderText}>لا توجد صورة</span>
                    <span style={styles.imagePlaceholderHint}>
                      اختر صورة للعرض هنا
                    </span>
                  </div>
                )}
              </div>

              <div style={styles.imageControls}>
                <div style={styles.fieldGroup}>
                  <div style={styles.uploadCenterWrap}>
                    <input
                      id="barber-profile-file-input"
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleSelectImage}
                      style={{ display: 'none' }}
                    />

                    <button
                      type="button"
                      style={{
                        ...styles.uploadButtonBase,
                        ...(isImageUploading
                          ? {
                              ...styles.uploadButtonUploading,
                              ...styles.uploadPulse,
                            }
                          : styles.uploadButtonDefault),
                      }}
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isImageUploading}
                    >
                      {isImageUploading ? (
                        <span style={styles.uploadButtonInner}>
                          <span
                            className="barber-upload-spinner"
                            style={styles.uploadSpinner}
                            aria-hidden
                          />
                          <span>جاري رفع الصورة...</span>
                        </span>
                      ) : (
                        'اختيار صورة'
                      )}
                    </button>
                  </div>

                  <div style={styles.toastMount} aria-live="polite">
                    {uploadSuccessFlash && !uploadErrorFlash && (
                      <div
                        className="barber-upload-toast"
                        style={{ ...styles.toast, ...styles.toastSuccess }}
                        role="status"
                      >
                        <span style={styles.toastIconSuccess} aria-hidden>
                          <Check size={16} strokeWidth={2.5} />
                        </span>
                        <span style={styles.toastMessage}>
                          تم رفع صورة الحلاق بنجاح
                        </span>
                      </div>
                    )}

                    {uploadErrorFlash ? (
                      <div
                        className="barber-upload-toast"
                        style={{ ...styles.toast, ...styles.toastError }}
                        role="alert"
                      >
                        <span style={styles.toastMessage}>
                          {uploadErrorFlash}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {barberProfileLoading && (
          <p style={styles.infoText}>جاري تحميل بيانات الحلاق...</p>
        )}

        <div style={styles.sectionCard}>
          <div style={styles.sectionCardHeader}>
            <h3 style={styles.sectionHeading}>بيانات التواصل</h3>
            <p style={styles.sectionCardHint}>
              حدّث معلومات التواصل الأساسية المستخدمة في الإدارة والتواصل المباشر
            </p>
          </div>

          <div style={styles.grid}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>اسم الحلاق</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="اسم الحلاق"
                style={styles.input}
                className="barber-smart-input"
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>رقم الهاتف</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="رقم الهاتف"
                style={styles.input}
                className="barber-smart-input"
              />
              <p style={styles.fieldHelperText}>
                أدخل رقم الهاتف الأساسي المستخدم للتواصل المباشر
              </p>
            </div>

            <div style={{ ...styles.fieldGroup, gridColumn: '1 / -1' }}>
              <label style={styles.label}>رقم الواتساب</label>

              <div
                className="barber-whatsapp-smart"
                style={{
                  ...styles.whatsappUnifiedField,
                  ...(whatsappValidation.isValid
                    ? {}
                    : styles.whatsappUnifiedFieldError),
                }}
              >
                <div style={styles.whatsappCountrySection}>
                  <div style={styles.whatsappFlagWrap}>
                    <ReactCountryFlag
                      countryCode={selectedWhatsappCountry.code}
                      svg
                      style={styles.whatsappFlag}
                    />
                  </div>

                  <div style={styles.whatsappCountryTextWrap}>
                    <select
                      value={whatsappCountry}
                      onChange={handleWhatsappCountryChange}
                      style={styles.whatsappCountrySelect}
                      dir="rtl"
                    >
                      {WHATSAPP_COUNTRIES.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.label} ({getDialByCountry(country.code)})
                        </option>
                      ))}
                    </select>

                    <span style={styles.whatsappDialInline}>
                      {getDialByCountry(selectedWhatsappCountry.code)}
                    </span>
                  </div>

                  <span style={styles.whatsappSelectArrow}>⌄</span>
                </div>

                <div style={styles.whatsappDivider} />

                <input
                  type="tel"
                  inputMode="numeric"
                  value={whatsappLocal}
                  onChange={handleWhatsappLocalChange}
                  placeholder="أدخل رقم الجوال"
                  style={styles.whatsappUnifiedInput}
                  dir="ltr"
                />
              </div>

              <p style={styles.helperTextMuted}>
                الرقم الكامل المحفوظ: {combinedWhatsappNumber || '—'}
              </p>

              {!whatsappValidation.isValid ? (
                <p style={styles.helperTextError}>
                  {whatsappValidation.message}
                </p>
              ) : null}
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Messenger Page ID</label>
              <input
                type="text"
                value={form.messenger_page_id}
                onChange={(e) =>
                  handleChange('messenger_page_id', e.target.value)
                }
                placeholder="Messenger Page ID"
                style={styles.input}
                className="barber-smart-input"
              />
              <p style={styles.fieldHelperText}>
                اختياري، أضفه إذا كنت تستخدم صفحة ماسنجر للحجوزات أو التواصل
              </p>
            </div>
          </div>
        </div>

        <div style={styles.sectionCard}>
          <div style={styles.sectionCardHeader}>
            <h3 style={styles.sectionHeading}>العنوان</h3>
            <p style={styles.sectionCardHint}>
              اكتب موقع المحل أو المنطقة بطريقة واضحة ومختصرة
            </p>
          </div>

          <div style={styles.fieldGroup}>
            <input
              type="text"
              value={form.address}
              onChange={(e) => handleChange('address', e.target.value)}
              placeholder="عنوان المحل أو الحلاق"
              style={styles.input}
              className="barber-smart-input"
            />
            <p style={styles.fieldHelperText}>
              اكتب عنوان المحل أو المنطقة بشكل مختصر وواضح
            </p>
          </div>
        </div>

        <div style={styles.sectionCard}>
          <div style={styles.sectionCardHeader}>
            <h3 style={styles.sectionHeading}>نبذة قصيرة</h3>
            <p style={styles.sectionCardHint}>
              اكتب وصفًا قصيرًا يعكس هوية الحلاق أو طبيعة العمل بشكل مهني
            </p>
          </div>

          <div style={styles.bioCard}>
            <div style={styles.bioHeaderRow}>
              <div style={styles.bioHeaderTextWrap}>
                <p style={styles.bioHelperTitle}>نبذة تعريفية مختصرة</p>
                <p style={styles.bioHelperText}>
                  اكتب وصفًا قصيرًا ومرتبًا يعبر عن الحلاق أو المحل بشكل مهني
                </p>
              </div>

              <div
                style={{
                  ...styles.bioCounterBadge,
                  ...(form.bio.length >= BIO_MAX_LENGTH
                    ? styles.bioCounterBadgeLimit
                    : {}),
                }}
              >
                {form.bio.length} / {BIO_MAX_LENGTH}
              </div>
            </div>

            <div style={styles.fieldGroup}>
              <textarea
                value={form.bio}
                onChange={(e) =>
                  handleChange('bio', e.target.value.slice(0, BIO_MAX_LENGTH))
                }
                placeholder="مثال: حلاق متخصص في القصات العصرية واللحية والعناية الكاملة بالمظهر"
                style={styles.bioTextarea}
                rows={4}
                className="barber-smart-textarea"
              />
            </div>

            <p style={styles.bioFooterHint}>
              يفضّل أن تكون النبذة قصيرة، واضحة، ومباشرة بدون تفاصيل زائدة
            </p>
          </div>
        </div>

        <div style={styles.actionBarCard}>
          <div style={styles.actionBarTextWrap}>
            <p style={styles.actionBarTitle}>حفظ التعديلات</p>
            <p style={styles.actionBarHint}>
              تأكد من البيانات قبل الحفظ، وسيتم تحديث معلومات الملف الشخصي مباشرة
            </p>
          </div>

          <div style={styles.actions}>
            <button
              type="submit"
              style={{
                ...styles.primaryButton,
                ...(barberProfileSaving ? styles.primaryButtonDisabled : {}),
              }}
              disabled={barberProfileSaving}
            >
              {barberProfileSaving ? (
                <span style={styles.primaryButtonInner}>
                  <span
                    className="barber-upload-spinner"
                    style={styles.uploadSpinner}
                    aria-hidden
                  />
                  <span>جاري حفظ التعديلات...</span>
                </span>
              ) : (
                'حفظ التعديلات'
              )}
            </button>

            <button
              type="button"
              style={{
                ...styles.secondaryButton,
                ...(isBusy ? styles.secondaryButtonDisabled : {}),
              }}
              onClick={onClose}
              disabled={isBusy}
            >
              إلغاء
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
);

}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15, 23, 42, 0.45)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    zIndex: 200,
  },

 card: {
  width: '100%',
  maxWidth: '760px',
  minWidth: 0,
  maxHeight: '90vh',
  overflowY: 'auto',
  background: '#ffffff',
  borderRadius: '26px',
  boxShadow: '0 24px 60px rgba(15, 23, 42, 0.22)',
  border: '1px solid #eef2f7',
},

  header: {
    position: 'relative',
    padding: '22px 52px 18px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.22)',
    background: 'linear-gradient(135deg, #b8774a 0%, #8a4e2e 100%)',
  },

  headerCenter: {
    textAlign: 'center',
    paddingInline: '8px',
  },

  title: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#ffffff',
  },

  subtitle: {
    margin: '8px 0 0 0',
    color: 'rgba(255, 255, 255, 0.88)',
    fontSize: '13px',
    lineHeight: 1.6,
  },

  closeButton: {
    position: 'absolute',
    top: '16px',
    insetInlineStart: '16px',
    width: '42px',
    height: '42px',
    borderRadius: '14px',
    border: '1px solid rgba(255, 255, 255, 0.35)',
    background: 'rgba(255, 255, 255, 0.12)',
    color: '#ffffff',
    fontSize: '24px',
    lineHeight: 1,
    cursor: 'pointer',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  form: {
    padding: '22px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },

  sectionHeading: {
    margin: '4px 0 0 0',
    textAlign: 'center',
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#5c4030',
    padding: '10px 12px',
    borderRadius: '14px',
    background: 'linear-gradient(135deg, rgba(31, 122, 90, 0.08) 0%, rgba(20, 83, 45, 0.06) 100%)',
    border: '1px solid rgba(31, 122, 90, 0.15)',
  },

  profileSummaryCard: {
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',
  padding: '18px',
  borderRadius: '22px',
  background: 'linear-gradient(180deg, #fffdfb 0%, #f8f5f1 100%)',
  border: '1px solid rgba(184, 119, 74, 0.14)',
  boxShadow: '0 14px 34px rgba(62, 38, 26, 0.08)',
},

profileSummaryTop: {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  flexWrap: 'wrap',
},

profileSummaryAvatarWrap: {
  width: '84px',
  height: '84px',
  minWidth: '84px',
  minHeight: '84px',
  maxWidth: '84px',
  maxHeight: '84px',
  borderRadius: '50%',
  overflow: 'hidden',
  flexShrink: 0,
  border: '1px solid rgba(184, 119, 74, 0.2)',
  background: 'linear-gradient(160deg, #f7efe7 0%, #efe4d9 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 8px 18px rgba(62, 38, 26, 0.08)',
  aspectRatio: '1 / 1',
},

profileSummaryAvatar: {
  width: '100%',
  height: '100%',
  minWidth: '100%',
  minHeight: '100%',
  maxWidth: '100%',
  maxHeight: '100%',
  objectFit: 'cover',
  display: 'block',
},

profileSummaryAvatarPlaceholder: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'rgba(120, 90, 70, 0.5)',
},

profileSummaryMainInfo: {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  minWidth: 0,
  flex: 1,
},

profileSummaryBadge: {
  alignSelf: 'flex-start',
  padding: '6px 12px',
  borderRadius: '999px',
  background: 'rgba(184, 119, 74, 0.12)',
  color: '#8a4e2e',
  fontSize: '11px',
  fontWeight: 'bold',
  border: '1px solid rgba(184, 119, 74, 0.18)',
},

profileSummaryName: {
  margin: 0,
  fontSize: '22px',
  fontWeight: 'bold',
  color: '#2f1f17',
  lineHeight: 1.3,
},

profileSummarySubtext: {
  margin: 0,
  fontSize: '13px',
  color: '#6b7280',
  lineHeight: 1.6,
},

profileSummaryMetaGrid: {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
  gap: '12px',
},

profileSummaryMetaItem: {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  padding: '12px 14px',
  borderRadius: '16px',
  background: '#ffffff',
  border: '1px solid #ece7e2',
},

profileSummaryMetaLabel: {
  fontSize: '12px',
  fontWeight: 'bold',
  color: '#8b5e3c',
},

profileSummaryMetaValue: {
  fontSize: '13px',
  color: '#1f2937',
  lineHeight: 1.5,
  wordBreak: 'break-word',
},

profileStatusCard: {
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  padding: '16px 18px',
  borderRadius: '20px',
  background: 'linear-gradient(180deg, #fffefe 0%, #f8f6f3 100%)',
  border: '1px solid rgba(184, 119, 74, 0.12)',
  boxShadow: '0 10px 26px rgba(62, 38, 26, 0.05)',
},

quickActionsCard: {
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  padding: '16px 18px',
  borderRadius: '20px',
  background: 'linear-gradient(180deg, #fffdfb 0%, #f8f5f1 100%)',
  border: '1px solid rgba(184, 119, 74, 0.12)',
  boxShadow: '0 10px 26px rgba(62, 38, 26, 0.05)',
},

quickActionsHeader: {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  textAlign: 'center',
},

quickActionsTitle: {
  margin: 0,
  fontSize: '14px',
  fontWeight: 'bold',
  color: '#2f1f17',
},

quickActionsHint: {
  margin: 0,
  fontSize: '12px',
  color: '#6b7280',
  lineHeight: 1.6,
},

quickActionsRow: {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
  justifyContent: 'center',
},

quickActionButton: {
  border: '1px solid rgba(184, 119, 74, 0.16)',
  background: '#ffffff',
  color: '#8a4e2e',
  borderRadius: '999px',
  padding: '10px 14px',
  fontSize: '12px',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
},

quickActionButtonMuted: {
  border: '1px solid rgba(148, 163, 184, 0.18)',
  background: '#ffffff',
  color: '#475569',
  borderRadius: '999px',
  padding: '10px 14px',
  fontSize: '12px',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
},

profileStatusHeader: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  flexWrap: 'wrap',
},

profileStatusTitle: {
  margin: 0,
  fontSize: '14px',
  fontWeight: 'bold',
  color: '#2f1f17',
},

profileStatusProgressBadge: {
  padding: '7px 12px',
  borderRadius: '999px',
  background: 'rgba(184, 119, 74, 0.12)',
  color: '#8a4e2e',
  fontSize: '12px',
  fontWeight: 'bold',
  border: '1px solid rgba(184, 119, 74, 0.18)',
},

profileStatusChips: {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
},

profileStatusChip: {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 14px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 'bold',
  lineHeight: 1,
},

profileStatusChipDone: {
  background: 'rgba(22, 163, 74, 0.10)',
  color: '#166534',
  border: '1px solid rgba(22, 163, 74, 0.16)',
},

profileStatusChipPending: {
  background: 'rgba(148, 163, 184, 0.10)',
  color: '#475569',
  border: '1px solid rgba(148, 163, 184, 0.16)',
},

profileStatusDot: {
  width: '8px',
  height: '8px',
  borderRadius: '999px',
  flexShrink: 0,
},

profileStatusDotDone: {
  background: '#16a34a',
  boxShadow: '0 0 0 4px rgba(22, 163, 74, 0.10)',
},

profileStatusDotPending: {
  background: '#94a3b8',
  boxShadow: '0 0 0 4px rgba(148, 163, 184, 0.10)',
},

profileStatusHint: {
  margin: 0,
  fontSize: '12px',
  color: '#6b7280',
  lineHeight: 1.6,
  textAlign: 'center',
},
  imageSection: {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
},

 imageUploadColumn: {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '14px',
  width: '100%',
  maxWidth: '320px',
  margin: '0 auto',
},

  imagePreviewWrap: {
  width: '128px',
  height: '128px',
  minWidth: '128px',
  minHeight: '128px',
  maxWidth: '128px',
  maxHeight: '128px',
  borderRadius: '50%',
  overflow: 'hidden',
  aspectRatio: '1 / 1',
  },

  imagePreviewWrapUploading: {
    opacity: 0.92,
    pointerEvents: 'none',
    boxShadow: '0 8px 22px rgba(62, 38, 26, 0.1), inset 0 0 0 1px rgba(184, 119, 74, 0.15)',
  },

 imagePreview: {
  width: '100%',
  height: '100%',
  minWidth: '100%',
  minHeight: '100%',
  maxWidth: '100%',
  maxHeight: '100%',
  objectFit: 'cover',
  display: 'block',
}, 

  imagePlaceholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '12px',
    textAlign: 'center',
  },

  imagePlaceholderIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'rgba(120, 90, 70, 0.35)',
  },

  imagePlaceholderText: {
    color: '#78716c',
    fontSize: '13px',
    fontWeight: 600,
    letterSpacing: '0.02em',
  },

  imagePlaceholderHint: {
    color: '#a8a29e',
    fontSize: '11px',
    fontWeight: 500,
    lineHeight: 1.4,
    maxWidth: '12ch',
  },

  imageControls: {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '10px',
  width: '100%',
},

  uploadActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },

  fileInput: {
  textAlign: 'center',
  fontSize: '13px',
},

  helperTextMuted: {
    margin: '4px 0 0 0',
    color: '#64748b',
    fontSize: '12px',
    lineHeight: 1.5,
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '16px',
  },

  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },

  label: {
  fontSize: '13px',
  fontWeight: 'bold',
  color: '#3b2a21',
  textAlign: 'center',
  letterSpacing: '0.01em',
},

 whatsappUnifiedField: {
  display: 'flex',
  flexDirection: 'row-reverse', 
  alignItems: 'stretch',
  minHeight: '58px',
  borderRadius: '18px',
  border: '1px solid #dbe3ea',
  background: '#ffffff',
  overflow: 'hidden',
  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.04)',
},
whatsappUnifiedFieldError: {
  border: '1px solid #ef4444',
  boxShadow: '0 0 0 3px rgba(239, 68, 68, 0.08)',
},

whatsappCountrySection: {
  position: 'relative',
  width: '120px',       
  minWidth: '120px',
  maxWidth: '120px',
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  padding: '0 8px',
  background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
  flexShrink: 0,
},

whatsappFlagWrap: {
  width: '34px',
  height: '34px',
  borderRadius: '999px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#ffffff',
  border: '1px solid #e2e8f0',
  boxShadow: '0 4px 10px rgba(15, 23, 42, 0.05)',
  flexShrink: 0,
},

whatsappFlag: {
  width: '20px',
  height: '20px',
  borderRadius: '999px',
},

whatsappCountryTextWrap: {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  minWidth: 0,
  flex: 1,
},

whatsappCountrySelect: {
  border: 'none',
  background: 'transparent',
  outline: 'none',
  fontSize: '12px',    
  fontWeight: 'bold',
  color: '#0f172a',
  cursor: 'pointer',
  width: '100%',
  paddingInlineEnd: '12px',
  appearance: 'none',
  WebkitAppearance: 'none',
  MozAppearance: 'none',
},

whatsappDialInline: {
  fontSize: '11px',
  color: '#64748b',
  marginTop: '2px',
  fontWeight: 'bold',
  direction: 'ltr',
  textAlign: 'right',
},

whatsappSelectArrow: {
  position: 'absolute',
  insetInlineEnd: '12px',
  top: '50%',
  transform: 'translateY(-50%)',
  fontSize: '16px',
  color: '#64748b',
  pointerEvents: 'none',
},

whatsappDivider: {
  width: '1px',
  background: '#e2e8f0',
  flexShrink: 0,
},

whatsappUnifiedInput: {
  flex: 1, 
  minWidth: 0,
  border: 'none',
  outline: 'none',
  padding: '0 16px',
  fontSize: '16px',
  color: '#0f172a',
  background: '#ffffff',
  direction: 'ltr',
  textAlign: 'left',
},

helperTextError: {
  margin: '4px 0 0 0',
  color: '#dc2626',
  fontSize: '12px',
  fontWeight: 'bold',
  lineHeight: 1.5,
},
  
input: {
  height: '48px',
  borderRadius: '16px',
  border: '1px solid #dbe3ea',
  padding: '0 14px',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
  width: '100%',
  background: '#ffffff',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
},

 textarea: {
  borderRadius: '16px',
  border: '1px solid #dbe3ea',
  padding: '14px',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
  width: '100%',
  resize: 'vertical',
  fontFamily: 'Arial, sans-serif',
  background: '#ffffff',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
  lineHeight: 1.7,
},

  bioCard: {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  padding: '16px',
  borderRadius: '20px',
  background: 'linear-gradient(180deg, #fffdfb 0%, #f8f6f3 100%)',
  border: '1px solid rgba(184, 119, 74, 0.12)',
  boxShadow: '0 10px 26px rgba(62, 38, 26, 0.05)',
},

bioHeaderRow: {
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '12px',
  flexWrap: 'wrap',
},

bioHeaderTextWrap: {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  minWidth: 0,
  flex: 1,
},

bioHelperTitle: {
  margin: 0,
  fontSize: '14px',
  fontWeight: 'bold',
  color: '#2f1f17',
},

bioHelperText: {
  margin: 0,
  fontSize: '12px',
  color: '#6b7280',
  lineHeight: 1.6,
},

bioCounterBadge: {
  padding: '7px 12px',
  borderRadius: '999px',
  background: 'rgba(184, 119, 74, 0.10)',
  color: '#8a4e2e',
  fontSize: '12px',
  fontWeight: 'bold',
  border: '1px solid rgba(184, 119, 74, 0.16)',
  whiteSpace: 'nowrap',
},

bioCounterBadgeLimit: {
  background: 'rgba(239, 68, 68, 0.10)',
  color: '#b91c1c',
  border: '1px solid rgba(239, 68, 68, 0.18)',
},

bioTextarea: {
  borderRadius: '16px',
  border: '1px solid #dbe3ea',
  padding: '14px',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
  width: '100%',
  resize: 'vertical',
  fontFamily: 'Arial, sans-serif',
  background: '#ffffff',
  minHeight: '108px',
  lineHeight: 1.7,
},

bioFooterHint: {
  margin: 0,
  fontSize: '12px',
  color: '#8b5e3c',
  lineHeight: 1.6,
  textAlign: 'center',
},

  infoText: {
    margin: 0,
    color: '#6b7280',
    fontSize: '13px',
    textAlign: 'center',
  },

  actions: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: '6px',
  },

  actionBarCard: {
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  padding: '18px',
  borderRadius: '22px',
  background: 'linear-gradient(180deg, #fffdfb 0%, #f8f5f1 100%)',
  border: '1px solid rgba(184, 119, 74, 0.12)',
  boxShadow: '0 12px 30px rgba(62, 38, 26, 0.06)',
  marginTop: '4px',
},

actionBarTextWrap: {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  textAlign: 'center',
},

actionBarTitle: {
  margin: 0,
  fontSize: '15px',
  fontWeight: 'bold',
  color: '#2f1f17',
},

actionBarHint: {
  margin: 0,
  fontSize: '12px',
  color: '#6b7280',
  lineHeight: 1.6,
},

secondaryButtonDisabled: {
  opacity: 0.65,
  cursor: 'not-allowed',
},

primaryButtonInner: {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  flexDirection: 'row',
},

  primaryButton: {
  border: 'none',
  borderRadius: '16px',
  padding: '13px 22px',
  minWidth: '190px',
  background: 'linear-gradient(135deg, #b8774a 0%, #8a4e2e 100%)',
  color: '#ffffff',
  fontWeight: 'bold',
  cursor: 'pointer',
  boxShadow: '0 12px 22px rgba(138, 78, 46, 0.22)',
  transition: 'transform 0.2s ease, box-shadow 0.25s ease, opacity 0.2s ease',
},

  primaryButtonDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
    boxShadow: 'none',
  },

  secondaryButton: {
  border: '1px solid #d8dee6',
  borderRadius: '16px',
  padding: '13px 20px',
  minWidth: '130px',
  background: '#ffffff',
  color: '#111827',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'transform 0.2s ease, box-shadow 0.25s ease, opacity 0.2s ease',
},


uploadCenterWrap: {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
},

uploadButtonBase: {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '46px',
  padding: '12px 26px',
  borderRadius: '14px',
  border: 'none',
  color: '#fffbf7',
  fontSize: '14px',
  fontWeight: 600,
  transition: 'transform 0.2s ease, box-shadow 0.25s ease, background 0.25s ease',
},

uploadButtonDefault: {
  cursor: 'pointer',
  background: 'linear-gradient(145deg, #3d2a20 0%, #2c1c14 48%, #241610 100%)',
  boxShadow:
    '0 8px 22px rgba(20, 12, 8, 0.38), 0 0 0 1px rgba(120, 82, 58, 0.22), 0 0 32px rgba(62, 40, 28, 0.18)',
  opacity: 1,
},

uploadPulse: {
  animation: 'pulse 1.6s ease-in-out infinite',
},

uploadButtonUploading: {
  cursor: 'wait',
  background: 'linear-gradient(145deg, #17834a 0%, #136c3d 45%, #0f5130 100%)',
  boxShadow:
    '0 10px 28px rgba(12, 74, 42, 0.42), 0 0 0 1px rgba(134, 220, 170, 0.28), 0 0 36px rgba(34, 160, 90, 0.22)',
  opacity: 1,
},

uploadButtonInner: {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  flexDirection: 'row',
},

uploadSpinner: {
  width: '16px',
  height: '16px',
  borderRadius: '999px',
  border: '2px solid rgba(255,255,255,0.35)',
  borderTopColor: 'rgba(255,255,255,0.95)',
  flexShrink: 0,
  boxSizing: 'border-box',
},

toastMount: {
  position: 'relative',
  width: '100%',
  minHeight: '0',
  display: 'flex',
  justifyContent: 'center',
  marginTop: '14px',
},

toast: {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  maxWidth: '100%',
  padding: '11px 16px',
  borderRadius: '14px',
  fontSize: '13px',
  fontWeight: 600,
  lineHeight: 1.45,
  textAlign: 'center',
  boxSizing: 'border-box',
  boxShadow: '0 14px 36px rgba(15, 23, 42, 0.12), 0 2px 8px rgba(62, 38, 26, 0.06)',
  border: '1px solid rgba(255,255,255,0.65)',
},

toastSuccess: {
  background: 'linear-gradient(180deg, #f8faf8 0%, #eef6f0 100%)',
  color: '#1e4a32',
  border: '1px solid rgba(120, 168, 140, 0.35)',
},

toastError: {
  background: 'linear-gradient(180deg, #fffafa 0%, #fcefef 100%)',
  color: '#7f1d1d',
  border: '1px solid rgba(248, 113, 113, 0.35)',
},

toastIconSuccess: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '28px',
  height: '28px',
  borderRadius: '999px',
  background: 'rgba(74, 124, 92, 0.12)',
  color: '#2d6a45',
  flexShrink: 0,
},

toastMessage: {
  flex: '1 1 auto',
  minWidth: 0,
  textAlign: 'center',
},

fieldHelperText: {
  margin: '2px 0 0 0',
  fontSize: '12px',
  color: '#6b7280',
  lineHeight: 1.6,
  textAlign: 'center',
},

sectionCard: {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '18px',
  borderRadius: '22px',
  background: 'linear-gradient(180deg, #ffffff 0%, #fcfaf8 100%)',
  border: '1px solid rgba(184, 119, 74, 0.10)',
  boxShadow: '0 12px 28px rgba(62, 38, 26, 0.05)',
},

sectionCardHeader: {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
},

sectionCardHint: {
  margin: 0,
  fontSize: '12px',
  color: '#6b7280',
  lineHeight: 1.6,
  textAlign: 'center',
},

};

export default BarberProfileModal;
