import { useCallback, useEffect, useState } from 'react';
import {
  PUSH_API_BASE_URL,
  vapidPublicKey,
  urlBase64ToUint8Array,
  getDeviceLabel,
} from '../../utils/settings/settingsNotifications';

function useSettingsNotifications({
  settings,
  setSuccessMessage,
  setErrorMessage,
}) {
  const [isEnablingNotifications, setIsEnablingNotifications] = useState(false);
  const [isCheckingNotificationStatus, setIsCheckingNotificationStatus] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const syncNotificationStatus = useCallback(async () => {
    try {
      setIsCheckingNotificationStatus(true);
      setErrorMessage('');

      if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        setNotificationsEnabled(false);
        return;
      }

      if (Notification.permission !== 'granted') {
        setNotificationsEnabled(false);
        return;
      }

      const barberId = settings?.barber_id || 1;
      const registration = await navigator.serviceWorker.register('/service-worker.js');
      const subscription = await registration.pushManager.getSubscription();

      if (!subscription) {
        setNotificationsEnabled(false);
        return;
      }

      const subscriptionJson = subscription.toJSON();
      const endpoint = subscriptionJson?.endpoint;

      if (!endpoint) {
        setNotificationsEnabled(false);
        return;
      }

      const response = await fetch(`${PUSH_API_BASE_URL}/api/push-subscriptions/status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          barber_id: barberId,
          endpoint,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'فشل في قراءة حالة الإشعارات');
      }

      setNotificationsEnabled(Boolean(data?.data?.is_active));
    } catch (error) {
      console.error('Sync notification status error:', error);
      setNotificationsEnabled(false);
    } finally {
      setIsCheckingNotificationStatus(false);
    }
  }, [settings, setErrorMessage]);

  useEffect(() => {
    if (!settings) return;
    syncNotificationStatus();
  }, [settings, syncNotificationStatus]);

  const handleToggleNotifications = async () => {
    try {
      setIsEnablingNotifications(true);
      setSuccessMessage('');
      setErrorMessage('');

      if (!('serviceWorker' in navigator)) {
        throw new Error('هذا المتصفح لا يدعم Service Worker');
      }

      if (!('Notification' in window)) {
        throw new Error('هذا الجهاز لا يدعم الإشعارات');
      }

      if (!('PushManager' in window)) {
        throw new Error('هذا الجهاز لا يدعم Push Notifications');
      }

      if (!vapidPublicKey) {
        throw new Error('مفتاح VAPID العام غير موجود داخل dashboard/.env');
      }

      const barberId = settings?.barber_id || 1;
      const registration = await navigator.serviceWorker.register('/service-worker.js');

      if (notificationsEnabled) {
        const existingSubscription = await registration.pushManager.getSubscription();

        if (!existingSubscription) {
          setNotificationsEnabled(false);
          setSuccessMessage('تم إيقاف إشعارات التطبيق بنجاح');
          return;
        }

        const subscriptionJson = existingSubscription.toJSON();

        const disableResponse = await fetch(`${PUSH_API_BASE_URL}/api/push-subscriptions/status`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            barber_id: barberId,
            endpoint: subscriptionJson.endpoint,
            is_active: false,
          }),
        });

        const disableData = await disableResponse.json();

        if (!disableResponse.ok || !disableData.success) {
          throw new Error(disableData.message || 'فشل في إيقاف إشعارات التطبيق');
        }

        setNotificationsEnabled(false);
        setSuccessMessage('تم إيقاف إشعارات التطبيق بنجاح');
        return;
      }

      let permission = Notification.permission;

      if (permission === 'default') {
        permission = await Notification.requestPermission();
      }

      if (permission !== 'granted') {
        throw new Error('لم يتم منح إذن الإشعارات');
      }

      let subscription = await registration.pushManager.getSubscription();

      if (!subscription) {
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
        });
      }

      const subscriptionJson = subscription.toJSON();

      if (
        !subscriptionJson?.endpoint ||
        !subscriptionJson?.keys?.p256dh ||
        !subscriptionJson?.keys?.auth
      ) {
        throw new Error('بيانات الاشتراك غير مكتملة');
      }

      const response = await fetch(`${PUSH_API_BASE_URL}/api/push-subscriptions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          barber_id: barberId,
          endpoint: subscriptionJson.endpoint,
          p256dh: subscriptionJson.keys.p256dh,
          auth: subscriptionJson.keys.auth,
          device_label: getDeviceLabel(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'فشل في حفظ اشتراك الإشعارات');
      }

      setNotificationsEnabled(true);
      setSuccessMessage('تم تفعيل إشعارات التطبيق بنجاح');
    } catch (error) {
      console.error('Toggle notifications error:', error);
      setErrorMessage(error.message || 'حدث خطأ أثناء تحديث حالة الإشعارات');
    } finally {
      setIsEnablingNotifications(false);
    }
  };

  return {
    notificationsEnabled,
    isEnablingNotifications,
    isCheckingNotificationStatus,
    handleToggleNotifications,
  };
}

export default useSettingsNotifications;