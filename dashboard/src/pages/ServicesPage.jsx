import { useCallback, useEffect, useState } from 'react';
import {
  Scissors,
  Clock3,
  Pencil,
  Trash2,
  Plus,
  Minus,
  Package,
  Eye,
  DollarSign,
  Sparkles,
  X,
} from 'lucide-react';
import PageFeedbackAlerts from '../components/PageFeedbackAlerts';

function ServicesPage({
  services,
  loading,
  onCreateService,
  onUpdateService,
  onDeleteService,
  onViewLinkedAppointments,
  actionLoadingId,
}) {
  const [serviceName, setServiceName] = useState('');
  const [durationMinutes, setDurationMinutes] = useState('');
  const [servicePrice, setServicePrice] = useState('');

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editServiceId, setEditServiceId] = useState(null);
  const [editServiceName, setEditServiceName] = useState('');
  const [editDurationMinutes, setEditDurationMinutes] = useState('');
  const [editServicePrice, setEditServicePrice] = useState('');

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [animateIn, setAnimateIn] = useState(false);
  const [isCompact, setIsCompact] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [confirmActionType, setConfirmActionType] = useState(null);
  const [confirmPayload, setConfirmPayload] = useState({});
  const [confirmLoading, setConfirmLoading] = useState(false);

  const [confirmTitle, setConfirmTitle] = useState('');
  const [confirmMessage, setConfirmMessage] = useState('');
  const [confirmConfirmText, setConfirmConfirmText] = useState('تأكيد');
  const [confirmCancelText, setConfirmCancelText] = useState('إلغاء');
  

  useEffect(() => {
    const timer = setTimeout(() => setAnimateIn(true), 90);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsCompact(window.innerWidth <= 900);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const openConfirm = ({ title, message, actionType, payload, confirmText, cancelText }) => {
    setIsConfirmModalOpen(true);
    setConfirmActionType(actionType);
    setConfirmPayload(payload || {});
    setConfirmLoading(false);
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmConfirmText(confirmText || 'تأكيد');
    setConfirmCancelText(cancelText || 'إلغاء');
  };

  const closeConfirm = useCallback(
    (force = false) => {
      if (confirmLoading && !force) return;
      setIsConfirmModalOpen(false);
      setConfirmActionType(null);
      setConfirmPayload({});
      setConfirmTitle('');
      setConfirmMessage('');
      setConfirmConfirmText('تأكيد');
      setConfirmCancelText('إلغاء');
    },
    [confirmLoading]
  );

  const resetFormFieldsOnly = () => {
    setServiceName('');
    setDurationMinutes('');
    setServicePrice('');
    setErrorMessage('');
  };

  const resetForm = () => {
    resetFormFieldsOnly();
    setSuccessMessage('');
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditServiceId(null);
    setEditServiceName('');
    setEditDurationMinutes('');
    setEditServicePrice('');
  };

  const increaseDuration = () => {
    setDurationMinutes((prev) => String(Math.max(Number(prev || 0) + 1, 1)));
  };

  const decreaseDuration = () => {
    setDurationMinutes((prev) => String(Math.max(Number(prev || 1) - 1, 1)));
  };

  const increasePrice = () => {
    setServicePrice((prev) => String(Math.max(Number(prev || 0) + 1, 0)));
  };

  const decreasePrice = () => {
    setServicePrice((prev) => String(Math.max(Number(prev || 0) - 1, 0)));
  };

  const increaseEditDuration = () => {
    setEditDurationMinutes((prev) => String(Math.max(Number(prev || 0) + 1, 1)));
  };

  const decreaseEditDuration = () => {
    setEditDurationMinutes((prev) => String(Math.max(Number(prev || 1) - 1, 1)));
  };

  const increaseEditPrice = () => {
    setEditServicePrice((prev) => String(Math.max(Number(prev || 0) + 1, 0)));
  };

  const decreaseEditPrice = () => {
    setEditServicePrice((prev) => String(Math.max(Number(prev || 0) - 1, 0)));
  };

  const getPressHandlers = (buttonKey) => ({
    onMouseDown: () => setPressedButton(buttonKey),
    onMouseUp: () => setPressedButton(null),
    onMouseEnter: () => setHoveredButton(buttonKey),
    onMouseLeave: () => {
      setPressedButton(null);
      setHoveredButton(null);
    },
    onTouchStart: () => setPressedButton(buttonKey),
    onTouchEnd: () => {
      setPressedButton(null);
      setHoveredButton(null);
    },
  });

  const getPressableStyle = (baseStyle, buttonKey) => ({
    ...baseStyle,
    transition: 'transform 0.1s ease, box-shadow 0.12s ease, opacity 0.12s ease',
    transform:
      pressedButton === buttonKey
        ? 'translateY(3px)'
        : hoveredButton === buttonKey
          ? 'translateY(-2px)'
          : 'translateY(0)',
    boxShadow:
      pressedButton === buttonKey
        ? '0 4px 10px rgba(0,0,0,0.14)'
        : hoveredButton === buttonKey
          ? '0 14px 24px rgba(0,0,0,0.10)'
          : baseStyle.boxShadow || '0 8px 18px rgba(0,0,0,0.08)',
    opacity: hoveredButton === buttonKey ? 0.98 : 1,
  });

  const handleSubmit = () => {
    setSuccessMessage('');
    setErrorMessage('');

    const durationValue = Number(durationMinutes);
    const priceValue = Number(servicePrice);

    if (!serviceName.trim()) {
      setErrorMessage('يرجى إدخال اسم الخدمة');
      return;
    }

    if (Number.isNaN(durationValue) || durationValue <= 0) {
      setErrorMessage('يرجى إدخال مدة صحيحة للخدمة');
      return;
    }

    if (Number.isNaN(priceValue) || priceValue < 0) {
      setErrorMessage('يرجى إدخال سعر صحيح للخدمة');
      return;
    }

    openConfirm({
      title: 'تأكيد إضافة الخدمة',
      message: `هل تريد إضافة الخدمة "${serviceName.trim()}"؟`,
      actionType: 'create',
      payload: {
        name: serviceName.trim(),
        duration: durationValue,
        price: priceValue,
      },
      confirmText: 'إضافة الخدمة',
    });
  };

  const handleEdit = (service) => {
    setSuccessMessage('');
    setErrorMessage('');
    setEditServiceId(service.id);
    setEditServiceName(service.service_name || '');
    setEditDurationMinutes(String(service.duration_minutes || ''));
    setEditServicePrice(String(service.service_price ?? ''));
    setIsEditModalOpen(true);
  };

  const handleDelete = (service) => {
    setSuccessMessage('');
    setErrorMessage('');

    openConfirm({
      title: 'تأكيد تعطيل الخدمة',
      message: `هل تريد تعطيل الخدمة "${service.service_name}"؟`,
      actionType: 'delete',
      payload: {
        serviceId: service.id,
        serviceName: service.service_name,
      },
      confirmText: 'تعطيل الخدمة',
    });
  };

  const handleSaveEdit = () => {
    if (!editServiceId) return;

    setSuccessMessage('');
    setErrorMessage('');

    const durationValue = Number(editDurationMinutes);
    const nameValue = editServiceName.trim();
    const priceValue = Number(editServicePrice);

    if (!nameValue) {
      setErrorMessage('يرجى إدخال اسم الخدمة');
      return;
    }

    if (Number.isNaN(durationValue) || durationValue <= 0) {
      setErrorMessage('يرجى إدخال مدة صحيحة للخدمة');
      return;
    }

    if (Number.isNaN(priceValue) || priceValue < 0) {
      setErrorMessage('يرجى إدخال سعر صحيح للخدمة');
      return;
    }

    openConfirm({
      title: 'تأكيد تعديل الخدمة',
      message: `هل تريد حفظ التعديلات على "${nameValue}"؟`,
      actionType: 'update',
      payload: {
        serviceId: editServiceId,
        name: nameValue,
        duration: durationValue,
        price: priceValue,
      },
      confirmText: 'حفظ التعديلات',
    });
  };

  const handleConfirmYes = async () => {
    if (!confirmActionType) return;

    let keepModalOpen = false;

    setConfirmLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      if (confirmActionType === 'create') {
        const { name, duration, price } = confirmPayload;
        await onCreateService(name, duration, price);
        resetFormFieldsOnly();
        setSuccessMessage('تمت إضافة الخدمة بنجاح');
      }

      if (confirmActionType === 'update') {
        const { serviceId, name, duration, price } = confirmPayload;
        await onUpdateService(serviceId, name, duration, price);
        setSuccessMessage('تم تعديل الخدمة بنجاح');
        closeEditModal();
      }

      if (confirmActionType === 'delete') {
        const { serviceId, serviceName } = confirmPayload;

        try {
          await onDeleteService(serviceId);
          setSuccessMessage('تم تعطيل الخدمة بنجاح');

          if (editServiceId === serviceId) {
            closeEditModal();
          }
        } catch (error) {
          if (error?.code === 'HAS_ACTIVE_APPOINTMENTS') {
            keepModalOpen = true;
            setConfirmLoading(false);

            openConfirm({
              title: 'الخدمة مرتبطة بمواعيد',
              message:
                'هذه الخدمة مرتبطة بمواعيد حالية أو قادمة. يمكنك عرض المواعيد المرتبطة، أو إلغاء هذه المواعيد ثم تعطيل الخدمة، أو التراجع.',
              actionType: 'forceDelete',
              payload: {
                serviceId,
                serviceName,
              },
              confirmText: 'إلغاء المواعيد وتعطيل الخدمة',
              cancelText: 'تراجع',
            });

            return;
          }

          throw error;
        }
      }

      if (confirmActionType === 'forceDelete') {
        const { serviceId } = confirmPayload;
        await onDeleteService(serviceId, true);
        setSuccessMessage('تم إلغاء المواعيد المرتبطة وتعطيل الخدمة بنجاح');

        if (editServiceId === serviceId) {
          closeEditModal();
        }
      }

      if (confirmActionType === 'reset') {
        resetFormFieldsOnly();
        setSuccessMessage('تمت إعادة تعيين الحقول');
      }

      if (confirmActionType === 'viewLinked') {
        const { serviceId, serviceName } = confirmPayload;
        onViewLinkedAppointments(serviceId, serviceName);
      }
    } catch (error) {
      console.error('Confirm action error:', error);

      if (confirmActionType === 'create') {
        setErrorMessage(error?.message || 'حدث خطأ أثناء حفظ الخدمة');
      }

      if (confirmActionType === 'update') {
        setErrorMessage(error?.message || 'حدث خطأ أثناء تعديل الخدمة');
      }

      if (confirmActionType === 'delete' || confirmActionType === 'forceDelete') {
        setErrorMessage(error?.message || 'حدث خطأ أثناء تعطيل الخدمة');
      }

      if (confirmActionType === 'reset') {
        setErrorMessage('حدث خطأ أثناء إعادة تعيين الحقول');
      }
    } finally {
      setConfirmLoading(false);
      if (!keepModalOpen) {
        closeConfirm(true);
      }
    }
  };

  useEffect(() => {
    if (!isEditModalOpen && !isConfirmModalOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isConfirmModalOpen) {
          closeConfirm();
          return;
        }

        if (isEditModalOpen) {
          closeEditModal();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEditModalOpen, isConfirmModalOpen, closeConfirm]);

  return (
    <section style={styles.pageSection}>
      <PageFeedbackAlerts successMessage={successMessage} errorMessage={errorMessage} />

      <div
        style={{
          ...styles.formCard,
          opacity: animateIn ? 1 : 0,
          transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
          transition: 'opacity 0.45s ease, transform 0.45s ease',
        }}
      >
        <div style={styles.formHeader}>
          <div style={styles.formTitleWrap}>
            <span style={styles.formTitleIcon}>
              <Sparkles size={18} strokeWidth={2.4} />
            </span>
            <h2 style={styles.formTitle}>إضافة خدمة جديدة</h2>
          </div>

          <p style={styles.formSubtitle}>
            أضف الخدمة مع مدتها وسعرها بطريقة مرتبة وواضحة
          </p>
        </div>

        <div style={styles.formGrid}>
          <div style={styles.fieldCol}>
            <label style={styles.labelCentered}>اسم الخدمة</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <Scissors size={16} strokeWidth={2.3} />
              </span>
              <input
                type="text"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                style={styles.input}
                placeholder="مثال: قص شعر"
              />
            </div>
          </div>

          <div style={styles.fieldCol}>
            <label style={styles.labelCentered}>مدة الخدمة بالدقائق</label>
            <div style={styles.controlWrap}>
              <button
                type="button"
                onClick={decreaseDuration}
                {...getPressHandlers('minus-duration')}
                style={getPressableStyle(styles.adjustButton, 'minus-duration')}
              >
                <Minus size={18} strokeWidth={2.6} />
              </button>

              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <Clock3 size={16} strokeWidth={2.3} />
                </span>
                <input
                  type="number"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(e.target.value)}
                  style={styles.input}
                  placeholder="مثال: 30"
                  min="1"
                />
              </div>

              <button
                type="button"
                onClick={increaseDuration}
                {...getPressHandlers('plus-duration')}
                style={getPressableStyle(styles.adjustButton, 'plus-duration')}
              >
                <Plus size={18} strokeWidth={2.6} />
              </button>
            </div>
          </div>

          <div style={styles.fieldCol}>
            <label style={styles.labelCentered}>سعر الخدمة</label>
            <div style={styles.controlWrap}>
              <button
                type="button"
                onClick={decreasePrice}
                {...getPressHandlers('minus-price')}
                style={getPressableStyle(styles.adjustButton, 'minus-price')}
              >
                <Minus size={18} strokeWidth={2.6} />
              </button>

              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <DollarSign size={16} strokeWidth={2.3} />
                </span>
                <input
                  type="number"
                  value={servicePrice}
                  onChange={(e) => setServicePrice(e.target.value)}
                  style={styles.input}
                  placeholder="مثال: 30"
                  min="0"
                />
              </div>

              <button
                type="button"
                onClick={increasePrice}
                {...getPressHandlers('plus-price')}
                style={getPressableStyle(styles.adjustButton, 'plus-price')}
              >
                <Plus size={18} strokeWidth={2.6} />
              </button>
            </div>
          </div>
        </div>

        <div style={styles.formActions}>
          <button
            type="button"
            onClick={handleSubmit}
            {...getPressHandlers('create-service')}
            style={getPressableStyle(styles.primaryButton, 'create-service')}
          >
            <span style={styles.buttonContent}>
              <Plus size={16} strokeWidth={2.4} />
              <span>إضافة الخدمة</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              openConfirm({
                title: 'إعادة تعيين الحقول',
                message: 'هل تريد مسح جميع بيانات النموذج الحالي؟',
                actionType: 'reset',
                confirmText: 'إعادة التعيين',
              })
            }
            {...getPressHandlers('reset-service-form')}
            style={getPressableStyle(styles.secondaryButton, 'reset-service-form')}
          >
            <span style={styles.buttonContent}>
              <X size={16} strokeWidth={2.4} />
              <span>إعادة تعيين</span>
            </span>
          </button>
        </div>
      </div>

      <div
        style={{
          ...styles.currentServicesBanner,
          opacity: animateIn ? 1 : 0,
          transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
          transition: 'opacity 0.45s ease, transform 0.45s ease',
          transitionDelay: '0.08s',
        }}
      >
        <div style={styles.currentServicesBannerInner}>
          <span style={styles.currentServicesBannerIcon}>
            <Package size={19} strokeWidth={2.3} />
          </span>

          <div>
            <h3 style={styles.currentServicesBannerTitle}>الخدمات الحالية</h3>
            <p style={styles.currentServicesBannerText}>
              جميع الخدمات المتوفرة حالياً للحلاق مع المدة والسعر وخيارات الإدارة
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div style={styles.loadingBox}>جاري تحميل الخدمات...</div>
      ) : services.length === 0 ? (
        <div style={styles.emptyState}>لا توجد خدمات مضافة حاليًا</div>
      ) : (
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
      )}

      {isEditModalOpen && (
        <div style={styles.modalOverlay} onMouseDown={closeEditModal}>
          <div
            style={styles.modalCard}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div style={styles.modalHeader}>
              <div style={styles.modalTitleWrap}>
                <span style={styles.modalTitleIcon}>
                  <Pencil size={17} strokeWidth={2.4} />
                </span>
                <h3 style={styles.modalTitle}>تعديل الخدمة</h3>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                style={styles.modalCloseButton}
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            <div style={styles.modalBody}>
              <div style={styles.fieldCol}>
                <label style={styles.labelCentered}>اسم الخدمة</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>
                    <Scissors size={16} strokeWidth={2.3} />
                  </span>
                  <input
                    type="text"
                    value={editServiceName}
                    onChange={(e) => setEditServiceName(e.target.value)}
                    style={styles.input}
                    placeholder="اسم الخدمة"
                  />
                </div>
              </div>

              <div style={styles.fieldCol}>
                <label style={styles.labelCentered}>مدة الخدمة بالدقائق</label>
                <div style={styles.controlWrap}>
                  <button
                    type="button"
                    onClick={decreaseEditDuration}
                    {...getPressHandlers('minus-edit-duration')}
                    style={getPressableStyle(styles.adjustButton, 'minus-edit-duration')}
                  >
                    <Minus size={18} strokeWidth={2.6} />
                  </button>

                  <div style={styles.inputWrap}>
                    <span style={styles.inputIcon}>
                      <Clock3 size={16} strokeWidth={2.3} />
                    </span>
                    <input
                      type="number"
                      value={editDurationMinutes}
                      onChange={(e) => setEditDurationMinutes(e.target.value)}
                      style={styles.input}
                      placeholder="المدة"
                      min="1"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={increaseEditDuration}
                    {...getPressHandlers('plus-edit-duration')}
                    style={getPressableStyle(styles.adjustButton, 'plus-edit-duration')}
                  >
                    <Plus size={18} strokeWidth={2.6} />
                  </button>
                </div>
              </div>

              <div style={styles.fieldCol}>
                <label style={styles.labelCentered}>سعر الخدمة</label>
                <div style={styles.controlWrap}>
                  <button
                    type="button"
                    onClick={decreaseEditPrice}
                    {...getPressHandlers('minus-edit-price')}
                    style={getPressableStyle(styles.adjustButton, 'minus-edit-price')}
                  >
                    <Minus size={18} strokeWidth={2.6} />
                  </button>

                  <div style={styles.inputWrap}>
                    <span style={styles.inputIcon}>
                      <DollarSign size={16} strokeWidth={2.3} />
                    </span>
                    <input
                      type="number"
                      value={editServicePrice}
                      onChange={(e) => setEditServicePrice(e.target.value)}
                      style={styles.input}
                      placeholder="السعر"
                      min="0"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={increaseEditPrice}
                    {...getPressHandlers('plus-edit-price')}
                    style={getPressableStyle(styles.adjustButton, 'plus-edit-price')}
                  >
                    <Plus size={18} strokeWidth={2.6} />
                  </button>
                </div>
              </div>
            </div>

            <div style={styles.modalActions}>
              <button
                type="button"
                onClick={handleSaveEdit}
                {...getPressHandlers('save-edit-service')}
                style={getPressableStyle(styles.primaryButton, 'save-edit-service')}
              >
                <span style={styles.buttonContent}>
                  <Pencil size={16} strokeWidth={2.4} />
                  <span>حفظ التعديلات</span>
                </span>
              </button>

              <button
                type="button"
                onClick={closeEditModal}
                {...getPressHandlers('cancel-edit-service')}
                style={getPressableStyle(styles.secondaryButton, 'cancel-edit-service')}
              >
                <span style={styles.buttonContent}>
                  <X size={16} strokeWidth={2.4} />
                  <span>إغلاق</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {isConfirmModalOpen && (
        <div style={styles.modalOverlay} onMouseDown={() => closeConfirm()}>
          <div
            style={styles.confirmCard}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div style={styles.confirmTop}>
              <h3 style={styles.confirmTitle}>{confirmTitle}</h3>
              <p style={styles.confirmMessage}>{confirmMessage}</p>
            </div>

            {confirmActionType === 'forceDelete' && (
              <div style={styles.forceDeleteHint}>
                يمكنك أيضًا الرجوع ثم استخدام خيار عرض المواعيد المرتبطة قبل التعطيل.
              </div>
            )}

            <div style={styles.confirmActions}>
              {confirmActionType === 'forceDelete' && (
                <button
                  type="button"
                  onClick={() => {
                    closeConfirm(true);
                    const { serviceId, serviceName } = confirmPayload || {};
                    if (serviceId) {
                      onViewLinkedAppointments(serviceId, serviceName);
                    }
                  }}
                  {...getPressHandlers('view-linked-from-confirm')}
                  style={getPressableStyle(styles.viewButton, 'view-linked-from-confirm')}
                >
                  <span style={styles.buttonContent}>
                    <Eye size={15} strokeWidth={2.4} />
                    <span>عرض المواعيد المرتبطة</span>
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={handleConfirmYes}
                disabled={confirmLoading}
                {...getPressHandlers('confirm-main-action')}
                style={getPressableStyle(styles.primaryButton, 'confirm-main-action')}
              >
                <span style={styles.buttonContent}>
                  {confirmLoading ? 'جاري التنفيذ...' : confirmConfirmText}
                </span>
              </button>

              <button
                type="button"
                onClick={() => closeConfirm()}
                disabled={confirmLoading}
                {...getPressHandlers('cancel-main-action')}
                style={getPressableStyle(styles.secondaryButton, 'cancel-main-action')}
              >
                <span style={styles.buttonContent}>{confirmCancelText}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const styles = {
  pageSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },

  formCard: {
    background: '#ffffff',
    borderRadius: '30px',
    padding: '24px',
    boxShadow: '0 12px 28px rgba(15,23,42,0.08)',
    border: '1px solid #edf1f3',
    overflow: 'hidden',
  },

  formHeader: {
    textAlign: 'center',
    marginBottom: '22px',
  },

  formTitleWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px',
  },

  formTitleIcon: {
    width: '38px',
    height: '38px',
    borderRadius: '13px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 18px rgba(20,83,45,0.20)',
  },

  formTitle: {
    margin: 0,
    fontSize: '25px',
    fontWeight: 'bold',
    color: '#111827',
  },

  formSubtitle: {
    margin: 0,
    color: '#6b7280',
    fontSize: '14px',
    lineHeight: 1.7,
  },

  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '18px',
    alignItems: 'start',
  },

  fieldCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    minWidth: 0,
  },

  labelCentered: {
    textAlign: 'center',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#374151',
    margin: 0,
  },

  controlWrap: {
    display: 'grid',
    gridTemplateColumns: '50px minmax(0, 1fr) 50px',
    gap: '10px',
    alignItems: 'stretch',
  },

  adjustButton: {
    border: 'none',
    borderRadius: '16px',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    cursor: 'pointer',
    minHeight: '54px',
    boxShadow: '0 10px 18px rgba(20,83,45,0.18)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    background: '#f9fbfa',
    border: '1px solid #e4ece7',
    borderRadius: '18px',
    minHeight: '54px',
    boxSizing: 'border-box',
    width: '100%',
  },

  inputIcon: {
    width: '42px',
    minWidth: '42px',
    height: '42px',
    marginRight: '8px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  input: {
    flex: 1,
    minWidth: 0,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    padding: '0 14px',
    fontSize: '15px',
    color: '#111827',
    fontFamily: 'inherit',
  },

  formActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    justifyContent: 'center',
    marginTop: '22px',
  },

  primaryButton: {
    border: 'none',
    borderRadius: '16px',
    padding: '13px 18px',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 12px 20px rgba(20,83,45,0.18)',
    minHeight: '48px',
  },

  secondaryButton: {
    border: '1px solid #e5ebe7',
    borderRadius: '16px',
    padding: '13px 18px',
    background: '#ffffff',
    color: '#1f2937',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 8px 16px rgba(15,23,42,0.05)',
    minHeight: '48px',
  },

  buttonContent: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    textAlign: 'center',
  },

  currentServicesBanner: {
    background: 'linear-gradient(135deg, #effcf3 0%, #dcfce7 100%)',
    border: '1px solid #b7efc5',
    borderRadius: '26px',
    padding: '18px 20px',
    boxShadow: '0 10px 20px rgba(34,197,94,0.08)',
  },

  currentServicesBannerInner: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },

  currentServicesBannerIcon: {
    width: '42px',
    height: '42px',
    minWidth: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 18px rgba(22,163,74,0.20)',
  },

  currentServicesBannerTitle: {
    margin: 0,
    fontSize: '21px',
    fontWeight: 'bold',
    color: '#5c4030',
  },

  currentServicesBannerText: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#166534',
    lineHeight: 1.7,
  },

  loadingBox: {
    textAlign: 'center',
    padding: '24px',
    borderRadius: '22px',
    background: '#f8fafc',
    color: '#475569',
    border: '1px dashed #dbe3ea',
  },

  emptyState: {
    textAlign: 'center',
    padding: '26px',
    borderRadius: '24px',
    background: '#f9fafb',
    color: '#6b7280',
    border: '1px dashed #dbe3ea',
  },

  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
    gap: '16px',
  },

  serviceCard: {
    background: '#ffffff',
    border: '1px solid #e9eff0',
    borderRadius: '26px',
    padding: '18px',
    boxShadow: '0 10px 20px rgba(15,23,42,0.05)',
  },

  serviceCardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    marginBottom: '14px',
  },

  serviceTitleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    minWidth: 0,
  },

  serviceTitleIcon: {
    width: '42px',
    height: '42px',
    minWidth: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  serviceName: {
    margin: 0,
    fontSize: '19px',
    fontWeight: 'bold',
    color: '#111827',
    wordBreak: 'break-word',
  },

  metaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '16px',
  },

  metaBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '9px 12px',
    borderRadius: '999px',
    background: '#f4f8f5',
    color: '#5c4030',
    border: '1px solid #dcefe2',
    fontSize: '13px',
    fontWeight: 'bold',
  },

  priceBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '9px 12px',
    borderRadius: '999px',
    background: '#eefbf2',
    color: '#15803d',
    border: '1px solid #bbf7d0',
    fontSize: '13px',
    fontWeight: 'bold',
  },

  cardActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },

  cardActionsCompact: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },

  editButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 14px',
    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(37,99,235,0.18)',
    minHeight: '46px',
  },

  viewButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 14px',
    background: 'linear-gradient(135deg, #0f766e 0%, #0f766e 100%)',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(15,118,110,0.18)',
    minHeight: '46px',
  },

  deleteButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 14px',
    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(239,68,68,0.18)',
    minHeight: '46px',
  },

  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,23,42,0.38)',
    backdropFilter: 'blur(6px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    zIndex: 2000,
  },

  modalCard: {
    width: '100%',
    maxWidth: '620px',
    background: '#ffffff',
    borderRadius: '28px',
    padding: '22px',
    boxShadow: '0 24px 50px rgba(15,23,42,0.20)',
    border: '1px solid #edf1f3',
  },

  modalHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    marginBottom: '18px',
  },

  modalTitleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },

  modalTitleIcon: {
    width: '38px',
    height: '38px',
    borderRadius: '13px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  modalTitle: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#111827',
  },

  modalCloseButton: {
    width: '42px',
    height: '42px',
    borderRadius: '14px',
    border: '1px solid #e7ece9',
    background: '#ffffff',
    color: '#374151',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalBody: {
    display: 'grid',
    gap: '16px',
  },

  modalActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    justifyContent: 'center',
    marginTop: '22px',
  },

  confirmCard: {
    width: '100%',
    maxWidth: '560px',
    background: '#ffffff',
    borderRadius: '28px',
    padding: '24px',
    boxShadow: '0 24px 50px rgba(15,23,42,0.20)',
    border: '1px solid #edf1f3',
  },

  confirmTop: {
    textAlign: 'center',
    marginBottom: '18px',
  },

  confirmTitle: {
    margin: 0,
    fontSize: '23px',
    fontWeight: 'bold',
    color: '#111827',
  },

  confirmMessage: {
    margin: '10px 0 0 0',
    fontSize: '15px',
    color: '#4b5563',
    lineHeight: 1.8,
  },

  forceDeleteHint: {
    background: '#fff7ed',
    border: '1px solid #fed7aa',
    color: '#9a3412',
    borderRadius: '18px',
    padding: '12px 14px',
    marginBottom: '16px',
    fontSize: '14px',
    textAlign: 'center',
    lineHeight: 1.7,
  },

  confirmActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
};

export default ServicesPage;