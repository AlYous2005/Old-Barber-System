/* eslint-env serviceworker */
/* global clients */

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

const focusOrOpenApp = async (targetUrl) => {
  const clientList = await clients.matchAll({
    type: 'window',
    includeUncontrolled: true,
  });

  for (const client of clientList) {
    if ('focus' in client) {
      try {
        if ('navigate' in client) {
          await client.navigate(targetUrl);
        }
      } catch {
        // ignore navigation errors
      }

      return client.focus();
    }
  }

  if (clients.openWindow) {
    return clients.openWindow(targetUrl);
  }

  return null;
};

const sendAppointmentStatusUpdate = async ({
  apiBaseUrl,
  appointmentId,
  action,
}) => {
  const normalizedBaseUrl = String(apiBaseUrl || '').replace(/\/$/, '');

  if (!normalizedBaseUrl) {
    throw new Error('apiBaseUrl is missing');
  }

  if (!appointmentId) {
    throw new Error('appointmentId is missing');
  }

  let endpoint = '';

  if (action === 'mark-attended') {
    endpoint = `${normalizedBaseUrl}/api/appointments/${appointmentId}/check-in`;
  } else if (action === 'mark-no-show') {
    endpoint = `${normalizedBaseUrl}/api/appointments/${appointmentId}/no-show`;
  } else {
    throw new Error('Unsupported notification action');
  }

  const response = await fetch(endpoint, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  let data = null;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || data?.success === false) {
    throw new Error(
      data?.error || data?.message || 'Failed to update appointment status'
    );
  }

  return data;
};

self.addEventListener('push', (event) => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {
      title: 'إشعار جديد',
      body: event.data ? event.data.text() : 'لديك إشعار جديد من التطبيق',
    };
  }

  const isLateGraceNotification =
    data.type === 'late_grace_expired' &&
    data.appointmentId &&
    data.apiBaseUrl;

  const options = {
    body: data.body || 'لديك إشعار جديد من التطبيق',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    data: {
      url: data.url || '/appointments',
      appointmentId: data.appointmentId || null,
      type: data.type || 'general',
      apiBaseUrl: data.apiBaseUrl || '',
    },
    tag: data.tag || 'barber-notification',
    renotify: true,
  };

  if (isLateGraceNotification) {
    options.actions = [
      {
        action: 'mark-attended',
        title: 'حضر',
      },
      {
        action: 'mark-no-show',
        title: 'لم يحضر',
      },
    ];
  }

  event.waitUntil(
    self.registration.showNotification(
      data.title || 'إشعار جديد',
      options
    )
  );
});


const buildNotificationTargetUrl = (notificationData = {}) => {
  const appointmentId = notificationData.appointmentId;

  if (appointmentId) {
    const params = new URLSearchParams({
      page: 'appointments',
      appointmentId: String(appointmentId),
      source: 'notification',
    });

    if (notificationData.type) {
      params.set('type', notificationData.type);
    }

    return `/?${params.toString()}`;
  }

  return notificationData.url || '/';
};


self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const notificationData = event.notification?.data || {};
  const targetUrl = buildNotificationTargetUrl(notificationData);
  const appointmentId = notificationData.appointmentId || null;
  const apiBaseUrl = notificationData.apiBaseUrl || '';

  if (
    event.action === 'mark-attended' ||
    event.action === 'mark-no-show'
  ) {
    event.waitUntil(
      (async () => {
        try {
          await sendAppointmentStatusUpdate({
            apiBaseUrl,
            appointmentId,
            action: event.action,
          });

          await self.registration.showNotification('تم تحديث الحالة', {
            body:
              event.action === 'mark-attended'
                ? 'تم تسجيل حضور الزبون بنجاح'
                : 'تم تسجيل الزبون كعدم حضور',
            icon: '/icon-192.png',
            badge: '/icon-192.png',
            data: {
              url: targetUrl,
            },
            tag: `appointment-status-updated-${appointmentId}`,
          });
        } catch (error) {
          console.error('Notification action error:', error);

          await self.registration.showNotification('تعذر تحديث الحالة', {
            body: 'اضغط لفتح التطبيق وتحديث الحالة يدويًا',
            icon: '/icon-192.png',
            badge: '/icon-192.png',
            data: {
              url: targetUrl,
            },
            tag: `appointment-status-error-${appointmentId}`,
          });
        }
      })()
    );

    return;
  }

  event.waitUntil(focusOrOpenApp(targetUrl));
});