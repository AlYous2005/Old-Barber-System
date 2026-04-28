import { Clock, Pencil, Trash2 } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';
import {
  TIME_BLOCK_TYPE,
  formatTimeForInput,
  timeBlockTypeBadgeLabel,
} from '../../utils/closures/timeBlockCopy';

function TimeBlocksListSection({
  loading,
  timeBlocks,
  animateIn,
  hoveredCardIndex,
  setHoveredCardIndex,
  timeBlockActionLoadingId,
  getPressHandlers,
  getPressableStyle,
  openEditModal,
  openDeleteConfirm,
}) {
  if (loading) {
    return (
      <div style={styles.infoText}>
        <p style={{ margin: 0 }}>جاري تحميل فترات عدم التوفر...</p>
      </div>
    );
  }

  if (!timeBlocks || timeBlocks.length === 0) {
    return (
      <div style={styles.emptyState}>
        لا توجد فترات عدم توفر مسجّلة بعد. أضف فترة للاستراحة أو لظرف لمرة واحدة.
      </div>
    );
  }

  return (
    <div style={styles.closuresList}>
      {timeBlocks.map((block, index) => {
        const blockKey = block.id ?? `tb-${index}`;
        const isBusy = timeBlockActionLoadingId === block.id;
        const isRecurring = block.block_type === TIME_BLOCK_TYPE.RECURRING;
        const dateLabel = block.specific_date
          ? String(block.specific_date).slice(0, 10)
          : null;

        return (
          <div
            key={blockKey}
            style={{
              ...styles.closureCard,
              opacity: animateIn ? 1 : 0,
              transform: animateIn ? 'translateY(0)' : 'translateY(14px)',
              transition: 'opacity 0.45s ease, transform 0.45s ease',
              transitionDelay: `${0.08 + index * 0.04}s`,
              boxShadow:
                hoveredCardIndex === index
                  ? '0 14px 28px rgba(15,23,42,0.08)'
                  : '0 8px 18px rgba(15,23,42,0.04)',
            }}
            onMouseEnter={() => setHoveredCardIndex(index)}
            onMouseLeave={() => setHoveredCardIndex(null)}
          >
            <div style={styles.closureInfo}>
              <div style={styles.badgeRow}>
                <span
                  style={{
                    ...styles.typeBadge,
                    ...(isRecurring ? styles.badgeRecurring : styles.badgeSpecific),
                  }}
                >
                  {timeBlockTypeBadgeLabel(block.block_type)}
                </span>
              </div>
              <div style={styles.cardTop}>
                <span style={styles.cardIconWrap}>
                  <Clock size={18} strokeWidth={2.2} />
                </span>
              </div>
              <p style={styles.timeBlockMeta}>
                {formatTimeForInput(block.start_time)} — {formatTimeForInput(block.end_time)}
                {dateLabel ? (
                  <>
                    <br />
                    <span style={{ fontSize: '15px', color: '#334155' }}>{dateLabel}</span>
                  </>
                ) : null}
              </p>
              <p style={styles.timeBlockHint}>
                {isRecurring
                  ? 'تُطبَّق تلقائياً على أيام الدوام المفعّلة في ساعات العمل.'
                  : 'تُطبَّق على التاريخ أعلاه فقط.'}
              </p>
              <p style={styles.closureReason}>
                <span>{block.reason?.trim() ? block.reason : 'بدون سبب مذكور'}</span>
              </p>
            </div>

            <div style={styles.cardActions}>
              <button
                type="button"
                onClick={() => openEditModal(block)}
                disabled={isBusy}
                {...getPressHandlers(`edit-time-block-${blockKey}`)}
                style={getPressableStyle(styles.editButton, `edit-time-block-${blockKey}`)}
              >
                <span style={styles.buttonContent}>
                  <Pencil size={15} strokeWidth={2.3} />
                  <span>تعديل</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => openDeleteConfirm(block)}
                disabled={isBusy}
                {...getPressHandlers(`delete-time-block-${blockKey}`)}
                style={getPressableStyle(
                  styles.deleteButton,
                  `delete-time-block-${blockKey}`
                )}
              >
                <span style={styles.buttonContent}>
                  <Trash2 size={15} strokeWidth={2.3} />
                  <span>حذف</span>
                </span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TimeBlocksListSection;
