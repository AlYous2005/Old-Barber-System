const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) ||
  '/api';

/** يتجنب صفحة التحذير HTML من ngrok التي تكسر استجابة JSON */
const DEFAULT_FETCH_HEADERS = {
  'ngrok-skip-browser-warning': '1',
};

const safeParseJson = async (response) => {
  try {
    return await response.json();
  } catch {
    return null;
  }
};

const fetchJson = async (url, options = {}, defaultErrorMessage = 'حدث خطأ غير متوقع') => {
  const { headers: optionHeaders, ...rest } = options;
  const mergedHeaders = {
    ...DEFAULT_FETCH_HEADERS,
    ...optionHeaders,
  };

  const response = await fetch(url, {
    ...rest,
    headers: mergedHeaders,
  });
  const data = await safeParseJson(response);

  if (!response.ok) {
    const error = new Error(data?.message || data?.error || defaultErrorMessage);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  if (data && Object.prototype.hasOwnProperty.call(data, 'success') && data.success === false) {
    const error = new Error(data?.message || data?.error || defaultErrorMessage);
    error.data = data;
    throw error;
  }

  return data;
};

const requestWithFallback = async (requests, defaultErrorMessage) => {
  let lastError = null;

  for (const request of requests) {
    try {
      return await fetchJson(
        request.url,
        request.options || {},
        defaultErrorMessage
      );
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error(defaultErrorMessage);
};

export const loginBarber = async (username, password) => {
  const u = typeof username === 'string' ? username.trim().toLowerCase() : '';
  return fetchJson(
    `${API_BASE_URL}/auth/login`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username: u, password }),
    },
    'اسم المستخدم أو كلمة المرور غير صحيحة'
  );
};

export const getTodaySummary = async (barberId, date) => {
  return fetchJson(
    `${API_BASE_URL}/dashboard/today-summary?barberId=${barberId}&date=${date}`,
    {},
    'فشل في جلب ملخص اليوم'
  );
};

export const getAchievementsSummary = async ({
  barberId,
  range = 'month',
  status = 'all',
  date,
}) => {
  const params = new URLSearchParams({
    barberId: String(barberId),
    range,
    status,
  });
  if (range === 'day' && date) {
    params.set('date', String(date));
  }
  return fetchJson(
    `${API_BASE_URL}/dashboard/achievements-summary?${params.toString()}`,
    {},
    'فشل في جلب ملخص الإنجازات'
  );
};

export const getAppointmentsDetails = async (barberId, date) => {
  return fetchJson(
    `${API_BASE_URL}/appointments/details?barberId=${barberId}&date=${date}`,
    {},
    'فشل في جلب مواعيد اليوم'
  );
};

export const getOtherAppointments = async (barberId, date) => {
  return requestWithFallback(
    [
      {
        url: `${API_BASE_URL}/appointments/other?barberId=${barberId}&date=${date}`,
      },
      {
        url: `${API_BASE_URL}/appointments/upcoming?barberId=${barberId}&date=${date}`,
      },
      {
        url: `${API_BASE_URL}/appointments/details?barberId=${barberId}&date=${date}&scope=other`,
      },
      {
        url: `${API_BASE_URL}/appointments/details?barberId=${barberId}&date=${date}&type=other`,
      },
      {
        url: `${API_BASE_URL}/appointments/details?barberId=${barberId}&date=${date}&upcoming=true`,
      },
    ],
    'فشل في جلب الحجوزات الأخرى'
  );
};

export const confirmAppointment = async (appointmentId) => {
  return fetchJson(
    `${API_BASE_URL}/appointments/${appointmentId}/confirm`,
    {
      method: 'PATCH',
    },
    'فشل في تأكيد الموعد'
  );
};

export const cancelAppointment = async (appointmentId) => {
  return fetchJson(
    `${API_BASE_URL}/appointments/${appointmentId}/cancel`,
    {
      method: 'PATCH',
    },
    'فشل في إلغاء الموعد'
  );
};

export const checkInAppointment = async (appointmentId) => {
  return fetchJson(
    `${API_BASE_URL}/appointments/${appointmentId}/check-in`,
    {
      method: 'PATCH',
    },
    'فشل في تسجيل حضور الزبون'
  );
};

export const noShowAppointment = async (appointmentId) => {
  return fetchJson(
    `${API_BASE_URL}/appointments/${appointmentId}/no-show`,
    {
      method: 'PATCH',
    },
    'فشل في تحديث الموعد إلى عدم حضور'
  );
};

export const getBarberServices = async (barberId) => {
  return fetchJson(
    `${API_BASE_URL}/services/${barberId}`,
    {},
    'فشل في جلب خدمات الحلاق'
  );
};

export const getWorkingHours = async (barberId) => {
  return fetchJson(
    `${API_BASE_URL}/working-hours/${barberId}`,
    {},
    'فشل في جلب ساعات العمل'
  );
};

export const updateWorkingHours = async (barberId, dayOfWeek, updates) => {
  return fetchJson(
    `${API_BASE_URL}/working-hours/${barberId}/${dayOfWeek}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates || {}),
    },
    'فشل في تحديث ساعات العمل'
  );
};

export const getBarberClosures = async (barberId) => {
  return fetchJson(
    `${API_BASE_URL}/barber-closures/${barberId}`,
    {},
    'فشل في جلب الإغلاقات'
  );
};

export const createBarberClosure = async (barberId, closureDate, reason) => {
  const payload = {
    barber_id: barberId,
    closure_date: closureDate,
    reason,
  };

  return requestWithFallback(
    [
      {
        url: `${API_BASE_URL}/barber-closures`,
        options: {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        },
      },
      {
        url: `${API_BASE_URL}/barber-closures/${barberId}`,
        options: {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            closure_date: closureDate,
            reason,
          }),
        },
      },
    ],
    'فشل في إضافة يوم الإغلاق'
  );
};

export const updateBarberClosure = async (closureId, closureDate, reason) => {
  const payload = {
    closure_date: closureDate,
    reason,
  };

  return requestWithFallback(
    [
      {
        url: `${API_BASE_URL}/barber-closures/${closureId}`,
        options: {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        },
      },
      {
        url: `${API_BASE_URL}/barber-closures/${closureId}`,
        options: {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        },
      },
    ],
    'فشل في تعديل يوم الإغلاق'
  );
};

export const deleteBarberClosure = async (closureId) => {
  return requestWithFallback(
    [
      {
        url: `${API_BASE_URL}/barber-closures/${closureId}`,
        options: {
          method: 'DELETE',
        },
      },
      {
        url: `${API_BASE_URL}/barber-closures?id=${closureId}`,
        options: {
          method: 'DELETE',
        },
      },
    ],
    'فشل في حذف يوم الإغلاق'
  );
};

export const getBarberTimeBlocks = async (barberId) => {
  return fetchJson(
    `${API_BASE_URL}/barber-time-blocks/${barberId}`,
    {},
    'فشل في جلب فترات عدم التوفر'
  );
};

export const createBarberTimeBlock = async (barberId, payload) => {
  return fetchJson(
    `${API_BASE_URL}/barber-time-blocks`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        barber_id: barberId,
        ...payload,
      }),
    },
    'فشل في إضافة فترة عدم التوفر'
  );
};

export const updateBarberTimeBlock = async (blockId, payload) => {
  return fetchJson(
    `${API_BASE_URL}/barber-time-blocks/${blockId}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload || {}),
    },
    'فشل في تعديل فترة عدم التوفر'
  );
};

export const deleteBarberTimeBlock = async (blockId) => {
  return fetchJson(
    `${API_BASE_URL}/barber-time-blocks/${blockId}`,
    {
      method: 'DELETE',
    },
    'فشل في حذف فترة عدم التوفر'
  );
};

export const getBarberSettings = async (barberId) => {
  return fetchJson(
    `${API_BASE_URL}/barber-settings/${barberId}`,
    {},
    'فشل في جلب إعدادات الحلاق'
  );
};

export const createBarberService = async (
  barberId,
  serviceName,
  durationMinutes,
  servicePrice
) => {
  return fetchJson(
    `${API_BASE_URL}/services`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        barber_id: barberId,
        service_name: serviceName,
        duration_minutes: durationMinutes,
        service_price: servicePrice,
      }),
    },
    'فشل في إنشاء الخدمة'
  );
};

export const updateBarberService = async (
  serviceId,
  serviceName,
  durationMinutes,
  servicePrice
) => {
  return fetchJson(
    `${API_BASE_URL}/services/${serviceId}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_name: serviceName,
        duration_minutes: durationMinutes,
        service_price: servicePrice,
      }),
    },
    'فشل في تحديث الخدمة'
  );
};

export const deleteBarberService = async (serviceId, force = false) => {
  const response = await fetch(
    `${API_BASE_URL}/services/${serviceId}?force=${force}`,
    { method: 'DELETE', headers: { ...DEFAULT_FETCH_HEADERS } }
  );

  const data = await safeParseJson(response);

  if (!response.ok) {
    const error = new Error(data?.message || 'تعذر تعطيل الخدمة');
    error.code = data?.code;
    error.linkedAppointmentsCount = data?.linkedAppointmentsCount;
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

export const getBarberProfile = async (barberId) => {
  return fetchJson(
    `${API_BASE_URL}/barbers/${barberId}`,
    {},
    'فشل في جلب بيانات الحلاق'
  );
};

export const updateBarberProfile = async (barberId, updates) => {
  return fetchJson(
    `${API_BASE_URL}/barbers/${barberId}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates || {}),
    },
    'فشل في تحديث بيانات الحلاق'
  );
};

export const uploadBarberProfileImage = async (barberId, imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);

  const response = await fetch(
    `${API_BASE_URL}/barbers/${barberId}/upload-image`,
    {
      method: 'POST',
      headers: { ...DEFAULT_FETCH_HEADERS },
      body: formData,
    }
  );

  const data = await safeParseJson(response);

  if (!response.ok) {
    const error = new Error(data?.error || data?.message || 'فشل في رفع صورة الحلاق');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};