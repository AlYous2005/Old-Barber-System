import { useCallback, useEffect, useState } from 'react';
import {
  TIME_BLOCK_TYPE,
  formatTimeForInput,
} from '../../utils/closures/timeBlockCopy';

function useTimeBlocksPageState({
  onCreateTimeBlock,
  onUpdateTimeBlock,
  onDeleteTimeBlock,
}) {
  const [animateIn] = useState(true);
  const [hoveredCardIndex, setHoveredCardIndex] = useState(null);

  const [formBlockType, setFormBlockType] = useState(TIME_BLOCK_TYPE.RECURRING);
  const [formSpecificDate, setFormSpecificDate] = useState('');
  const [formStartTime, setFormStartTime] = useState('');
  const [formEndTime, setFormEndTime] = useState('');
  const [formReason, setFormReason] = useState('');

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editBlockId, setEditBlockId] = useState(null);
  const [editBlockType, setEditBlockType] = useState(TIME_BLOCK_TYPE.RECURRING);
  const [editSpecificDate, setEditSpecificDate] = useState('');
  const [editStartTime, setEditStartTime] = useState('');
  const [editEndTime, setEditEndTime] = useState('');
  const [editReason, setEditReason] = useState('');

  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const resetAddForm = useCallback(() => {
    setFormBlockType(TIME_BLOCK_TYPE.RECURRING);
    setFormSpecificDate('');
    setFormStartTime('');
    setFormEndTime('');
    setFormReason('');
  }, []);

  const closeEditModal = useCallback(() => {
    setIsEditModalOpen(false);
    setEditBlockId(null);
    setEditBlockType(TIME_BLOCK_TYPE.RECURRING);
    setEditSpecificDate('');
    setEditStartTime('');
    setEditEndTime('');
    setEditReason('');
  }, []);

  const closeDeleteConfirm = useCallback(() => {
    setDeleteTarget(null);
    setIsDeleteConfirmOpen(false);
  }, []);

  useEffect(() => {
    if (!isEditModalOpen && !isDeleteConfirmOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;

      if (isDeleteConfirmOpen) {
        closeDeleteConfirm();
        return;
      }

      if (isEditModalOpen) {
        closeEditModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEditModalOpen, isDeleteConfirmOpen, closeDeleteConfirm, closeEditModal]);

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

  const handleResetAddForm = () => {
    resetAddForm();
    setErrorMessage('');
    setSuccessMessage('تمت إعادة تعيين الحقول');
  };

  const validateForm = (blockType, specificDate, startTime, endTime) => {
    if (!startTime || !endTime) {
      return 'يرجى تحديد وقت البداية والنهاية';
    }
    if (blockType === TIME_BLOCK_TYPE.SPECIFIC && !specificDate) {
      return 'يرجى اختيار التاريخ للفترة ليوم محدد';
    }
    const [sh, sm] = startTime.split(':').map(Number);
    const [eh, em] = endTime.split(':').map(Number);
    const startM = sh * 60 + sm;
    const endM = eh * 60 + em;
    if (!Number.isFinite(startM) || !Number.isFinite(endM)) {
      return 'صيغة الوقت غير صالحة';
    }
    if (startM >= endM) {
      return 'وقت البداية يجب أن يكون قبل وقت النهاية';
    }
    return '';
  };

  const handleCreateTimeBlock = async () => {
    try {
      setSuccessMessage('');
      setErrorMessage('');

      const err = validateForm(
        formBlockType,
        formSpecificDate,
        formStartTime,
        formEndTime
      );
      if (err) {
        setErrorMessage(err);
        return;
      }

      await onCreateTimeBlock({
        block_type: formBlockType,
        specific_date:
          formBlockType === TIME_BLOCK_TYPE.SPECIFIC ? formSpecificDate : null,
        start_time: formStartTime,
        end_time: formEndTime,
        reason: formReason.trim() || null,
      });
      setSuccessMessage('تمت إضافة فترة عدم التوفر بنجاح');
      resetAddForm();
    } catch (error) {
      console.error('Create time block error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء إضافة الفترة');
    }
  };

  const openEditModal = (block) => {
    setSuccessMessage('');
    setErrorMessage('');
    setEditBlockId(block.id);
    setEditBlockType(block.block_type || TIME_BLOCK_TYPE.RECURRING);
    setEditSpecificDate(block.specific_date ? String(block.specific_date).slice(0, 10) : '');
    setEditStartTime(formatTimeForInput(block.start_time));
    setEditEndTime(formatTimeForInput(block.end_time));
    setEditReason(block.reason || '');
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async () => {
    try {
      setSuccessMessage('');
      setErrorMessage('');

      if (!editBlockId) {
        setErrorMessage('تعذر تحديد الفترة المطلوب تعديلها');
        return;
      }

      const err = validateForm(
        editBlockType,
        editSpecificDate,
        editStartTime,
        editEndTime
      );
      if (err) {
        setErrorMessage(err);
        return;
      }

      await onUpdateTimeBlock(editBlockId, {
        block_type: editBlockType,
        specific_date:
          editBlockType === TIME_BLOCK_TYPE.SPECIFIC ? editSpecificDate : null,
        start_time: editStartTime,
        end_time: editEndTime,
        reason: editReason.trim() || null,
      });
      setSuccessMessage('تم تعديل فترة عدم التوفر بنجاح');
      closeEditModal();
    } catch (error) {
      console.error('Update time block error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء تعديل الفترة');
    }
  };

  const openDeleteConfirm = (block) => {
    setSuccessMessage('');
    setErrorMessage('');
    setDeleteTarget(block);
    setIsDeleteConfirmOpen(true);
  };

  const handleDeleteTimeBlock = async () => {
    try {
      if (!deleteTarget?.id) {
        setErrorMessage('تعذر تحديد الفترة المطلوب حذفها');
        return;
      }

      setSuccessMessage('');
      setErrorMessage('');

      await onDeleteTimeBlock(deleteTarget.id);
      setSuccessMessage('تم حذف فترة عدم التوفر بنجاح');
      closeDeleteConfirm();
    } catch (error) {
      console.error('Delete time block error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء حذف الفترة');
    }
  };

  return {
    animateIn,
    hoveredCardIndex,
    setHoveredCardIndex,
    formBlockType,
    setFormBlockType,
    formSpecificDate,
    setFormSpecificDate,
    formStartTime,
    setFormStartTime,
    formEndTime,
    setFormEndTime,
    formReason,
    setFormReason,

    successMessage,
    errorMessage,

    isEditModalOpen,
    editBlockId,
    editBlockType,
    setEditBlockType,
    editSpecificDate,
    setEditSpecificDate,
    editStartTime,
    setEditStartTime,
    editEndTime,
    setEditEndTime,
    editReason,
    setEditReason,

    isDeleteConfirmOpen,
    deleteTarget,

    getPressHandlers,
    getPressableStyle,

    handleResetAddForm,
    handleCreateTimeBlock,
    openEditModal,
    closeEditModal,
    handleSaveEdit,
    openDeleteConfirm,
    closeDeleteConfirm,
    handleDeleteTimeBlock,
  };
}

export default useTimeBlocksPageState;
