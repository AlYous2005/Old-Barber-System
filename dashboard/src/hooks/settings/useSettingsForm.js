import { useEffect, useState } from 'react';

function useSettingsForm({
  settings,
  setSuccessMessage,
  setErrorMessage,
}) {
  const [reminderTime, setReminderTime] = useState('');
  const [graceTime, setGraceTime] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!settings) return;

    setReminderTime(
      settings.reminder_minutes_before !== undefined &&
        settings.reminder_minutes_before !== null
        ? String(settings.reminder_minutes_before)
        : ''
    );

    setGraceTime(
      settings.late_grace_minutes !== undefined &&
        settings.late_grace_minutes !== null
        ? String(settings.late_grace_minutes)
        : ''
    );
  }, [settings]);

  const handleReset = () => {
    if (!settings) return;

    setReminderTime(
      settings.reminder_minutes_before !== undefined &&
        settings.reminder_minutes_before !== null
        ? String(settings.reminder_minutes_before)
        : ''
    );

    setGraceTime(
      settings.late_grace_minutes !== undefined &&
        settings.late_grace_minutes !== null
        ? String(settings.late_grace_minutes)
        : ''
    );

    setSuccessMessage('');
    setErrorMessage('');
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setSuccessMessage('');
      setErrorMessage('');

      const reminderValue = Number(reminderTime);
      const graceValue = Number(graceTime);

      if (Number.isNaN(reminderValue) || Number.isNaN(graceValue)) {
        setErrorMessage('يرجى إدخال أرقام صحيحة فقط');
        return;
      }

      if (reminderValue < 0 || graceValue < 0) {
        setErrorMessage('لا يمكن إدخال قيم سالبة');
        return;
      }

      const barberId = settings?.barber_id || 1;

      const response = await fetch(`/api/barber-settings/${barberId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          reminder_minutes_before: reminderValue,
          late_grace_minutes: graceValue,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'فشل في حفظ التعديلات');
      }

      setReminderTime(
        data?.data?.reminder_minutes_before !== undefined &&
          data?.data?.reminder_minutes_before !== null
          ? String(data.data.reminder_minutes_before)
          : ''
      );

      setGraceTime(
        data?.data?.late_grace_minutes !== undefined &&
          data?.data?.late_grace_minutes !== null
          ? String(data.data.late_grace_minutes)
          : ''
      );

      setSuccessMessage('تم حفظ التعديلات بنجاح');
    } catch (error) {
      console.error('Settings update error:', error);
      setErrorMessage(error.message || 'حدث خطأ أثناء حفظ التعديلات');
    } finally {
      setIsSaving(false);
    }
  };

  return {
    reminderTime,
    setReminderTime,
    graceTime,
    setGraceTime,
    isSaving,
    handleReset,
    handleSave,
  };
}

export default useSettingsForm;