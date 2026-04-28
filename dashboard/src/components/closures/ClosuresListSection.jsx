import { CalendarX2, Info, Pencil, Trash2 } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';

function ClosuresListSection({
  loading,
  closures,
  animateIn,
  hoveredCardIndex,
  setHoveredCardIndex,
  actionLoadingId,
  getPressHandlers,
  getPressableStyle,
  openEditModal,
  openDeleteConfirm,
}) {
  if (loading) {
    return <p style={styles.infoText}>جاري تحميل الإغلاقات...</p>;
  }

  if (closures.length === 0) {
    return <div style={styles.emptyState}>لا توجد إغلاقات خاصة حاليًا</div>;
  }

  return (
    <div style={styles.closuresList}>
      {closures.map((closure, index) => {
        const isHovered = hoveredCardIndex === index;
        const closureKey = closure.id ?? `${closure.closure_date}-${index}`;
        const isBusy = actionLoadingId === closure.id;

        return (
          <div
            key={closureKey}
            style={{
              ...styles.closureCard,
              opacity: animateIn ? 1 : 0,
              transform: animateIn
                ? isHovered
                  ? 'translateY(-4px)'
                  : 'translateY(0)'
                : 'translateY(20px)',
              boxShadow: isHovered
                ? '0 14px 28px rgba(0,0,0,0.10)'
                : '0 6px 12px rgba(0,0,0,0.05)',
              transition:
                'opacity 0.42s ease, transform 0.42s ease, box-shadow 0.16s ease',
              transitionDelay: `${0.15 + index * 0.08}s`,
            }}
            onMouseEnter={() => setHoveredCardIndex(index)}
            onMouseLeave={() => setHoveredCardIndex(null)}
          >
            <div style={styles.closureInfo}>
              <div style={styles.cardTop}>
                <span style={styles.cardIconWrap}>
                  <CalendarX2 size={18} strokeWidth={2.2} />
                </span>
                <h3 style={styles.closureDate}>{closure.closure_date}</h3>
              </div>

              <p style={styles.closureReason}>
                <span style={styles.reasonIconWrap}>
                  <Info size={14} strokeWidth={2.4} />
                </span>
                <span>{closure.reason || 'غير محدد'}</span>
              </p>
            </div>

            <div style={styles.cardActions}>
              <button
                type="button"
                onClick={() => openEditModal(closure)}
                disabled={isBusy}
                {...getPressHandlers(`edit-closure-${closureKey}`)}
                style={getPressableStyle(
                  styles.editButton,
                  `edit-closure-${closureKey}`
                )}
              >
                <span style={styles.buttonContent}>
                  <Pencil size={15} strokeWidth={2.4} />
                  <span>{isBusy ? 'جاري التنفيذ...' : 'تعديل'}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => openDeleteConfirm(closure)}
                disabled={isBusy}
                {...getPressHandlers(`delete-closure-${closureKey}`)}
                style={getPressableStyle(
                  styles.deleteButton,
                  `delete-closure-${closureKey}`
                )}
              >
                <span style={styles.buttonContent}>
                  <Trash2 size={15} strokeWidth={2.4} />
                  <span>{isBusy ? 'جاري التنفيذ...' : 'حذف'}</span>
                </span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ClosuresListSection;