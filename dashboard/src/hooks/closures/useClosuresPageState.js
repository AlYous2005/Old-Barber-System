import { useEffect, useState } from 'react';

function useClosuresPageState({
  onCreateClosure,
  onUpdateClosure,
  onDeleteClosure,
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
    if (!isEditModalOpen && !isDeleteConfirmOpen) return;

    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;

      if (isDeleteConfirmOpen) {
        setDeleteTarget(null);
        setIsDeleteConfirmOpen(false);
        return;
      }

      if (isEditModalOpen) {
        setIsEditModalOpen(false);
        setEditClosureId(null);
        setEditClosureDate('');
        setEditClosureReason('');
      }
    };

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

  return {
    animateIn,
    hoveredCardIndex,
    setHoveredCardIndex,

    newClosureDate,
    setNewClosureDate,
    newClosureReason,
    setNewClosureReason,

    successMessage,
    errorMessage,

    isEditModalOpen,
    editClosureId,
    editClosureDate,
    setEditClosureDate,
    editClosureReason,
    setEditClosureReason,

    isDeleteConfirmOpen,
    deleteTarget,

    getPressHandlers,
    getPressableStyle,

    handleResetAddForm,
    handleCreateClosure,
    openEditModal,
    closeEditModal,
    handleSaveEdit,
    openDeleteConfirm,
    closeDeleteConfirm,
    handleDeleteClosure,
  };
}

export default useClosuresPageState;