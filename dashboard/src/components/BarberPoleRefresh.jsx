import { Check, RefreshCw } from 'lucide-react';

function BarberPoleRefresh({
  onClick,
  disabled = false,
  isRefreshing = false,
  isSuccess = false,
  isCoolingDown = false,
}) {
  return (
    <button
      type="button"
      className={`barber-refresh-rail ${
        isRefreshing ? 'is-refreshing' : ''
      } ${isSuccess ? 'is-success' : ''} ${
        isCoolingDown ? 'is-cooling-down' : ''
      }`}
      onClick={onClick}
      disabled={disabled}
      aria-label="تحديث الصفحة"
    >
      <span className="barber-refresh-rail__shell">
        <span className="barber-refresh-rail__cap barber-refresh-rail__cap--start" />

        <span className="barber-refresh-rail__track">
          <span className="barber-refresh-rail__liquid" />
          <span className="barber-refresh-rail__shine" />

          <span className="barber-refresh-rail__label">
            <span className="barber-refresh-rail__label-layer barber-refresh-rail__label-layer--default">
              <RefreshCw
                size={15}
                strokeWidth={2.4}
                className="barber-refresh-rail__icon"
              />
              <span>تحديث الصفحة</span>
            </span>

            <span className="barber-refresh-rail__label-layer barber-refresh-rail__label-layer--refreshing">
              <RefreshCw
                size={15}
                strokeWidth={2.4}
                className="barber-refresh-rail__icon barber-refresh-rail__icon--spinning"
              />
              <span>جاري تحديث الصفحة...</span>
            </span>

            <span className="barber-refresh-rail__label-layer barber-refresh-rail__label-layer--success">
              <Check
                size={16}
                strokeWidth={2.6}
                className="barber-refresh-rail__icon"
              />
              <span>تم التحديث</span>
            </span>
          </span>
        </span>

        <span className="barber-refresh-rail__cap barber-refresh-rail__cap--end" />
      </span>
    </button>
  );
}

export default BarberPoleRefresh;