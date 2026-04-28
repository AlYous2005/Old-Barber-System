import { useCallback, useEffect, useState } from 'react';
import { getAchievementsSummary } from '../../services/dashboardApi';
import { localYmdToday } from '../../utils/achievements/achievementsSummaryUtils';

function useAchievementsSummary({ barberId }) {
  const [range, setRange] = useState('month');
  const [specificDate, setSpecificDate] = useState(localYmdToday);
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [payload, setPayload] = useState(null);
  const [contentVisible, setContentVisible] = useState(false);

  const load = useCallback(async () => {
    if (!barberId) {
      setLoading(false);
      setError('معرّف الحلاق غير متوفر');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const res = await getAchievementsSummary({
        barberId,
        range,
        status,
        ...(range === 'day' ? { date: specificDate } : {}),
      });

      setPayload(res?.data || null);
    } catch (e) {
      console.error('Achievements summary error:', e);
      setError(e?.message || 'تعذر تحميل البيانات');
      setPayload(null);
    } finally {
      setLoading(false);
    }
  }, [barberId, range, status, specificDate]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (loading || !payload?.summary) {
      setContentVisible(false);
      return;
    }

    setContentVisible(false);
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setContentVisible(true));
    });

    return () => window.cancelAnimationFrame(id);
  }, [loading, payload, range, status, specificDate]);

  return {
    range,
    setRange,
    specificDate,
    setSpecificDate,
    status,
    setStatus,
    loading,
    error,
    payload,
    contentVisible,
    summary: payload?.summary,
    distribution: payload?.distribution,
    topInsights: payload?.topInsights,
    appointments: payload?.appointments || [],
    period: payload?.period,
  };
}

export default useAchievementsSummary;