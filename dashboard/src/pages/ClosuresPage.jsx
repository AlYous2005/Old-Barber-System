import { useEffect, useState } from 'react';
import {
  Ban,
  CalendarX2,
  Info,
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  X,
  Save,
} from 'lucide-react';
import PageFeedbackAlerts from '../components/PageFeedbackAlerts';

function ClosuresPage({
  closures,
  loading,
  onCreateClosure,
  onUpdateClosure,
  onDeleteClosure,
  actionLoadingId,
}) {
  const [animateIn, setAnimateIn] = useState(false);
  const [hoveredCardIndex, setHoveredCardIndex] = useState(null);

  const [newClosureDate, setNewClosureDate] = useState('');
  const [newClosureReason, setNewClosureReason] = useState('');

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editClosureId, setEditClosureId] = useState(null);
  const [editClosureDate, setEditClosureDate] = useState('');
  const [editClosureReason, setEditClosureReason] = useState('');

  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateIn(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const resetAddForm = () => {
    setNewClosureDate('');
    setNewClosureReason('');
  };

  const handleResetAddForm = () => {
    resetAddForm();
    setErrorMessage('');
    setSuccessMessage('تمت إعادة تعيين الحقول');
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditClosureId(null);
    setEditClosureDate('');
    setEditClosureReason('');
  };

  const closeDeleteConfirm = () => {
    setDeleteTarget(null);
    setIsDeleteConfirmOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isDeleteConfirmOpen) {
          closeDeleteConfirm();
          return;
        }

        if (isEditModalOpen) {
          closeEditModal();
        }
      }
    };

    if (!isEditModalOpen && !isDeleteConfirmOpen) return;

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEditModalOpen, isDeleteConfirmOpen]);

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

  const handleCreateClosure = async () => {
    try {
      setSuccessMessage('');
      setErrorMessage('');

      if (!newClosureDate) {
        setErrorMessage('يرجى اختيار تاريخ يوم الإغلاق');
        return;
      }

      await onCreateClosure(newClosureDate, newClosureReason.trim());
      setSuccessMessage('تمت إضافة يوم الإغلاق بنجاح');
      resetAddForm();
    } catch (error) {
      console.error('Create closure page error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء إضافة يوم الإغلاق');
    }
  };

  const openEditModal = (closure) => {
    setSuccessMessage('');
    setErrorMessage('');
    setEditClosureId(closure.id);
    setEditClosureDate(closure.closure_date || '');
    setEditClosureReason(closure.reason || '');
    setIsEditModalOpen(true);
  };



  const handleSaveEdit = async () => {
    try {
      setSuccessMessage('');
      setErrorMessage('');

      if (!editClosureId) {
        setErrorMessage('تعذر تحديد الإغلاق المطلوب تعديله');
        return;
      }

      if (!editClosureDate) {
        setErrorMessage('يرجى اختيار تاريخ يوم الإغلاق');
        return;
      }

      await onUpdateClosure(editClosureId, editClosureDate, editClosureReason.trim());
      setSuccessMessage('تم تعديل يوم الإغلاق بنجاح');
      closeEditModal();
    } catch (error) {
      console.error('Update closure page error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء تعديل يوم الإغلاق');
    }
  };

  const openDeleteConfirm = (closure) => {
    setSuccessMessage('');
    setErrorMessage('');
    setDeleteTarget(closure);
    setIsDeleteConfirmOpen(true);
  };



  const handleDeleteClosure = async () => {
    try {
      if (!deleteTarget?.id) {
        setErrorMessage('تعذر تحديد يوم الإغلاق المطلوب حذفه');
        return;
      }

      setSuccessMessage('');
      setErrorMessage('');

      await onDeleteClosure(deleteTarget.id);
      setSuccessMessage('تم حذف يوم الإغلاق بنجاح');
      closeDeleteConfirm();
    } catch (error) {
      console.error('Delete closure page error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء حذف يوم الإغلاق');
    }
  };

  return (
    <section
      style={{
        ...styles.sectionCard,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
      }}
    >
      <div
        style={{
          ...styles.headerRow,
          opacity: animateIn ? 1 : 0,
          transform: animateIn ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.45s ease, transform 0.45s ease',
        }}
      >
        <div style={styles.titleWrap}>
          <span style={styles.titleIconWrap}>
            <Ban size={20} strokeWidth={2.4} />
          </span>
          <h2 style={styles.sectionTitle}>الإغلاقات الخاصة</h2>
        </div>
      </div>

      <PageFeedbackAlerts successMessage={successMessage} errorMessage={errorMessage} />

      <div
        style={{
          ...styles.addCard,
          opacity: animateIn ? 1 : 0,
          transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
          transition: 'opacity 0.45s ease, transform 0.45s ease',
          transitionDelay: '0.06s',
        }}
      >
        <div style={styles.addCardHeader}>
          <div style={styles.addCardTitleWrap}>
            <span style={styles.addCardIcon}>
              <Plus size={18} strokeWidth={2.5} />
            </span>
            <div>
              <h3 style={styles.addCardTitle}>إضافة يوم إغلاق</h3>
              <p style={styles.addCardSubtitle}>
                أضف تاريخ الإغلاق مع السبب بطريقة مرتبة وواضحة
              </p>
            </div>
          </div>
        </div>

        <div style={styles.formGrid}>
          <div style={styles.fieldCol}>
            <label style={styles.label}>تاريخ الإغلاق</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <CalendarDays size={16} strokeWidth={2.3} />
              </span>
              <input
                type="date"
                value={newClosureDate}
                onChange={(e) => setNewClosureDate(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.fieldCol}>
            <label style={styles.label}>سبب الإغلاق</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <Info size={16} strokeWidth={2.3} />
              </span>
              <input
                type="text"
                value={newClosureReason}
                onChange={(e) => setNewClosureReason(e.target.value)}
                style={styles.input}
                placeholder="مثال: إجازة خاصة / ظرف طارئ"
              />
            </div>
          </div>
        </div>

        <div style={styles.addActions}>
          <button
            type="button"
            onClick={handleCreateClosure}
            disabled={actionLoadingId === 'create'}
            {...getPressHandlers('create-closure')}
            style={getPressableStyle(styles.primaryButton, 'create-closure')}
          >
            <span style={styles.buttonContent}>
              <Plus size={16} strokeWidth={2.4} />
              <span>
                {actionLoadingId === 'create' ? 'جاري الإضافة...' : 'إضافة يوم الإغلاق'}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={handleResetAddForm}
            {...getPressHandlers('reset-closure-form')}
            style={getPressableStyle(styles.secondaryButton, 'reset-closure-form')}
          >
            <span style={styles.buttonContent}>
              <X size={16} strokeWidth={2.4} />
              <span>إعادة تعيين</span>
            </span>
          </button>
        </div>
      </div>

      {loading ? (
        <p style={styles.infoText}>جاري تحميل الإغلاقات...</p>
      ) : closures.length === 0 ? (
        <div style={styles.emptyState}>لا توجد إغلاقات خاصة حاليًا</div>
      ) : (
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
      )}

      {isEditModalOpen && (
        <div style={styles.modalOverlay} onMouseDown={closeEditModal}>
          <div style={styles.modalCard} onMouseDown={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div style={styles.modalTitleWrap}>
                <span style={styles.modalTitleIcon}>
                  <Pencil size={17} strokeWidth={2.4} />
                </span>
                <h3 style={styles.modalTitle}>تعديل يوم الإغلاق</h3>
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
                <label style={styles.label}>تاريخ الإغلاق</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>
                    <CalendarDays size={16} strokeWidth={2.3} />
                  </span>
                  <input
                    type="date"
                    value={editClosureDate}
                    onChange={(e) => setEditClosureDate(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={styles.fieldCol}>
                <label style={styles.label}>سبب الإغلاق</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>
                    <Info size={16} strokeWidth={2.3} />
                  </span>
                  <input
                    type="text"
                    value={editClosureReason}
                    onChange={(e) => setEditClosureReason(e.target.value)}
                    style={styles.input}
                    placeholder="سبب الإغلاق"
                  />
                </div>
              </div>
            </div>

            <div style={styles.modalActions}>
              <button
                type="button"
                onClick={handleSaveEdit}
                disabled={actionLoadingId === editClosureId}
                {...getPressHandlers('save-edit-closure')}
                style={getPressableStyle(styles.primaryButton, 'save-edit-closure')}
              >
                <span style={styles.buttonContent}>
                  <Save size={16} strokeWidth={2.4} />
                  <span>
                    {actionLoadingId === editClosureId
                      ? 'جاري الحفظ...'
                      : 'حفظ التعديلات'}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={closeEditModal}
                {...getPressHandlers('cancel-edit-closure')}
                style={getPressableStyle(styles.secondaryButton, 'cancel-edit-closure')}
              >
                <span style={styles.buttonContent}>
                  <X size={16} strokeWidth={2.4} />
                  <span>إلغاء</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteConfirmOpen && (
        <div style={styles.modalOverlay} onMouseDown={closeDeleteConfirm}>
          <div style={styles.confirmCard} onMouseDown={(e) => e.stopPropagation()}>
            <h3 style={styles.confirmTitle}>تأكيد حذف يوم الإغلاق</h3>
            <p style={styles.confirmMessage}>
              هل تريد حذف يوم الإغلاق بتاريخ "{deleteTarget?.closure_date}"؟
            </p>

            <div style={styles.confirmActions}>
              <button
                type="button"
                onClick={handleDeleteClosure}
                disabled={actionLoadingId === deleteTarget?.id}
                {...getPressHandlers('confirm-delete-closure')}
                style={getPressableStyle(styles.deleteButton, 'confirm-delete-closure')}
              >
                <span style={styles.buttonContent}>
                  <Trash2 size={15} strokeWidth={2.4} />
                  <span>
                    {actionLoadingId === deleteTarget?.id ? 'جاري الحذف...' : 'حذف'}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={closeDeleteConfirm}
                {...getPressHandlers('cancel-delete-closure')}
                style={getPressableStyle(styles.secondaryButton, 'cancel-delete-closure')}
              >
                <span style={styles.buttonContent}>
                  <X size={15} strokeWidth={2.4} />
                  <span>إلغاء</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const styles = {
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: '28px',
    padding: '26px',
    boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
  },

  headerRow: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },

  titleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#f3fbf6',
    border: '1px solid #d8ede0',
    borderRadius: '16px',
    padding: '10px 16px',
  },

  titleIconWrap: {
    width: '36px',
    height: '36px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
  },

  sectionTitle: {
    margin: 0,
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#111827',
  },

  addCard: {
    background: 'linear-gradient(180deg, #fbfffc 0%, #f5fbf7 100%)',
    border: '1px solid #e3efe7',
    borderRadius: '26px',
    padding: '20px',
    marginBottom: '20px',
    boxShadow: '0 10px 22px rgba(15,23,42,0.04)',
  },

  addCardHeader: {
    marginBottom: '18px',
  },

  addCardTitleWrap: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },

  addCardIcon: {
    width: '40px',
    height: '40px',
    minWidth: '40px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 18px rgba(22,163,74,0.18)',
  },

  addCardTitle: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#5c4030',
  },

  addCardSubtitle: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#4b5563',
    lineHeight: 1.7,
  },

  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '16px',
  },

  fieldCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    minWidth: 0,
  },

  label: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#374151',
    margin: 0,
    textAlign: 'center',
  },

  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    background: '#ffffff',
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

  addActions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '18px',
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

  buttonContent: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    textAlign: 'center',
  },

  infoText: {
    textAlign: 'center',
    padding: '20px',
    borderRadius: '20px',
    background: '#f8fafc',
    color: '#475569',
  },

  emptyState: {
    textAlign: 'center',
    padding: '22px',
    borderRadius: '20px',
    background: '#f9fafb',
    border: '1px dashed #dbe3ea',
    color: '#6b7280',
    fontSize: '15px',
  },

  closuresList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '16px',
  },

  closureCard: {
    background: '#ffffff',
    borderRadius: '24px',
    padding: '18px',
    border: '1px solid #edf1f3',
  },

  closureInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '12px',
    marginBottom: '16px',
  },

  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },

  cardIconWrap: {
    width: '40px',
    height: '40px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  closureDate: {
    margin: 0,
    fontSize: '19px',
    fontWeight: 'bold',
    color: '#111827',
    wordBreak: 'break-word',
  },

  closureReason: {
    margin: 0,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    color: '#475569',
    borderRadius: '999px',
    padding: '10px 14px',
    fontSize: '13px',
    fontWeight: 'bold',
    lineHeight: 1.6,
    flexWrap: 'wrap',
  },

  reasonIconWrap: {
    width: '24px',
    height: '24px',
    borderRadius: '999px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef2ff',
    color: '#4f46e5',
    flexShrink: 0,
  },

  cardActions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    justifyContent: 'center',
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
    maxWidth: '560px',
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
    maxWidth: '500px',
    background: '#ffffff',
    borderRadius: '28px',
    padding: '24px',
    boxShadow: '0 24px 50px rgba(15,23,42,0.20)',
    border: '1px solid #edf1f3',
  },

  confirmTitle: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
  },

  confirmMessage: {
    margin: '12px 0 0 0',
    fontSize: '15px',
    color: '#4b5563',
    lineHeight: 1.8,
    textAlign: 'center',
  },

  confirmActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '20px',
  },
};

export default ClosuresPage;