import { Check, RefreshCw, Wifi } from 'lucide-react';

function BarberPoleRefresh({
  isRefreshing = false,
  isSuccess = false,
  isCoolingDown = false,
  autoRefreshLabel = 'المزامنة التلقائية فعّالة',
  refreshingLabel = 'جاري تحديث البيانات...',
  successLabel = 'تمت المزامنة',
}) {
  return (
    <div
      className={`barber-refresh-rail barber-refresh-rail--status ${
        isRefreshing ? 'is-refreshing' : ''
      } ${isSuccess ? 'is-success' : ''} ${
        isCoolingDown ? 'is-cooling-down' : ''
      }`}
      role="status"
      aria-live="polite"
      aria-label="حالة التحديث التلقائي"
    >
      <div className="barber-refresh-rail__shell">
        <span className="barber-refresh-rail__cap barber-refresh-rail__cap--start" />

        <span className="barber-refresh-rail__track">
          <span className="barber-refresh-rail__ambient-glow" />
          <span className="barber-refresh-rail__glass" />
          <span className="barber-refresh-rail__liquid" />
          <span className="barber-refresh-rail__shine" />

          <span className="barber-refresh-rail__label">
            <span className="barber-refresh-rail__label-layer barber-refresh-rail__label-layer--default">
              <span className="barber-refresh-rail__icon-surface" aria-hidden>
                <Wifi
                  size={15}
                  strokeWidth={2.35}
                  className="barber-refresh-rail__icon"
                />
              </span>
              <span>{autoRefreshLabel}</span>
            </span>

            <span className="barber-refresh-rail__label-layer barber-refresh-rail__label-layer--refreshing">
              <span className="barber-refresh-rail__icon-surface" aria-hidden>
                <RefreshCw
                  size={15}
                  strokeWidth={2.35}
                  className="barber-refresh-rail__icon barber-refresh-rail__icon--spinning"
                />
              </span>
              <span>{refreshingLabel}</span>
            </span>

            <span className="barber-refresh-rail__label-layer barber-refresh-rail__label-layer--success">
              <span className="barber-refresh-rail__icon-surface" aria-hidden>
                <Check
                  size={16}
                  strokeWidth={2.4}
                  className="barber-refresh-rail__icon"
                />
              </span>
              <span>{successLabel}</span>
            </span>
          </span>
        </span>

        <span className="barber-refresh-rail__cap barber-refresh-rail__cap--end" />
      </div>
    </div>
  );
}

export default BarberPoleRefresh;