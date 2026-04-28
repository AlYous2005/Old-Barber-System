import {
  Scissors,
  Clock3,
  Pencil,
  Trash2,
  Eye,
  DollarSign,
} from 'lucide-react';
import styles from '../../styles/servicesPageStyles';

function ServicesGridSection({
  loading,
  services,
  animateIn,
  hoveredCardId,
  setHoveredCardId,
  actionLoadingId,
  isCompact,
  getPressHandlers,
  getPressableStyle,
  handleEdit,
  handleDelete,
  openConfirm,
}) {
  if (loading) {
    return <div style={styles.loadingBox}>جاري تحميل الخدمات...</div>;
  }

  if (services.length === 0) {
    return <div style={styles.emptyState}>لا توجد خدمات مضافة حاليًا</div>;
  }

  return (
    <div style={styles.servicesGrid}>
      {services.map((service, index) => {
        const isHovered = hoveredCardId === service.id;
        const isBusy = actionLoadingId === service.id;

        return (
          <div
            key={service.id}
            style={{
              ...styles.serviceCard,
              opacity: animateIn ? 1 : 0,
              transform: animateIn
                ? isHovered
                  ? 'translateY(-6px)'
                  : 'translateY(0)'
                : 'translateY(18px)',
              transition:
                'opacity 0.42s ease, transform 0.42s ease, box-shadow 0.16s ease, border-color 0.16s ease',
              transitionDelay: `${0.12 + index * 0.06}s`,
              boxShadow: isHovered
                ? '0 18px 30px rgba(15,23,42,0.10)'
                : '0 10px 20px rgba(15,23,42,0.05)',
              borderColor: isHovered ? '#cde6d7' : '#e9eff0',
            }}
            onMouseEnter={() => setHoveredCardId(service.id)}
            onMouseLeave={() => setHoveredCardId(null)}
          >
            <div style={styles.serviceCardTop}>
              <div style={styles.serviceTitleWrap}>
                <span style={styles.serviceTitleIcon}>
                  <Scissors size={18} strokeWidth={2.3} />
                </span>
                <h3 style={styles.serviceName}>{service.service_name}</h3>
              </div>
            </div>

            <div style={styles.metaRow}>
              <span style={styles.metaBadge}>
                <Clock3 size={15} strokeWidth={2.3} />
                <span>{service.duration_minutes} دقيقة</span>
              </span>

              <span style={styles.priceBadge}>
                <DollarSign size={15} strokeWidth={2.3} />
                <span>₪{service.service_price ?? 0}</span>
              </span>
            </div>

            <div
              style={{
                ...styles.cardActions,
                ...(isCompact ? styles.cardActionsCompact : {}),
              }}
            >
              <button
                type="button"
                onClick={() => handleEdit(service)}
                {...getPressHandlers(`edit-${service.id}`)}
                style={getPressableStyle(styles.editButton, `edit-${service.id}`)}
                disabled={isBusy}
              >
                <span style={styles.buttonContent}>
                  <Pencil size={15} strokeWidth={2.4} />
                  <span>{isBusy ? 'جاري التنفيذ...' : 'تعديل'}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  openConfirm({
                    title: 'عرض المواعيد المرتبطة',
                    message: `هل تريد فتح صفحة المواعيد المرتبطة بالخدمة "${service.service_name}"؟`,
                    actionType: 'viewLinked',
                    payload: {
                      serviceId: service.id,
                      serviceName: service.service_name,
                    },
                    confirmText: 'عرض المواعيد',
                  })
                }
                {...getPressHandlers(`view-${service.id}`)}
                style={getPressableStyle(styles.viewButton, `view-${service.id}`)}
                disabled={isBusy}
              >
                <span style={styles.buttonContent}>
                  <Eye size={15} strokeWidth={2.4} />
                  <span>المواعيد المرتبطة</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleDelete(service)}
                {...getPressHandlers(`delete-${service.id}`)}
                style={getPressableStyle(styles.deleteButton, `delete-${service.id}`)}
                disabled={isBusy}
              >
                <span style={styles.buttonContent}>
                  <Trash2 size={15} strokeWidth={2.4} />
                  <span>{isBusy ? 'جاري التنفيذ...' : 'تعطيل'}</span>
                </span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ServicesGridSection;