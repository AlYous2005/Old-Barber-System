import { useEffect, useState } from 'react';
import {
  getDayName,
  normalizeTimeForDb,
  normalizeTimeForInput,
} from '../../utils/workingHours/workingHoursPageUtils';

function useWorkingHoursPageState({ onUpdateWorkingHours }) {
  const [animateIn, setAnimateIn] = useState(false);
  const [hoveredCardIndex, setHoveredCardIndex] = useState(null);
  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editDayOfWeek, setEditDayOfWeek] = useState(null);
  const [editStartTime, setEditStartTime] = useState('');
  const [editEndTime, setEditEndTime] = useState('');
  const [editIsActive, setEditIsActive] = useState(true);

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setAnimateIn(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditDayOfWeek(null);
    setEditStartTime('');
    setEditEndTime('');
    setEditIsActive(true);
  };

  useEffect(() => {
    if (!isEditModalOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeEditModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEditModalOpen]);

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

  const openEditModal = (day) => {
    setSuccessMessage('');
    setErrorMessage('');

    setEditDayOfWeek(day.day_of_week);
    setEditStartTime(normalizeTimeForInput(day.start_time));
    setEditEndTime(normalizeTimeForInput(day.end_time));
    setEditIsActive(Boolean(day.is_active));
    setIsEditModalOpen(true);
  };

  const handleDayStatusToggle = async () => {
    if (!editIsActive) {
      setEditIsActive(true);
      setErrorMessage('');
      return;
    }

    try {
      setSuccessMessage('');
      setErrorMessage('');

      if (editDayOfWeek === null || editDayOfWeek === undefined) {
        setErrorMessage('تعذر تحديد اليوم المطلوب تعديله');
        return;
      }

      await onUpdateWorkingHours(editDayOfWeek, { is_active: false });
      setSuccessMessage('تم حفظ حالة الإغلاق لليوم بنجاح');
      closeEditModal();
    } catch (error) {
      console.error('Update day closed state error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء حفظ حالة اليوم');
    }
  };

  const handleSaveEdit = async () => {
    try {
      setSuccessMessage('');
      setErrorMessage('');

      if (editDayOfWeek === null || editDayOfWeek === undefined) {
        setErrorMessage('تعذر تحديد اليوم المطلوب تعديله');
        return;
      }

      if (editIsActive) {
        if (!editStartTime || !editEndTime) {
          setErrorMessage('يرجى إدخال وقت البداية ووقت النهاية');
          return;
        }

        if (editStartTime >= editEndTime) {
          setErrorMessage('يجب أن يكون وقت البداية قبل وقت النهاية');
          return;
        }
      }

      const updates = editIsActive
        ? {
            is_active: true,
            start_time: normalizeTimeForDb(editStartTime),
            end_time: normalizeTimeForDb(editEndTime),
          }
        : {
            is_active: false,
          };

      await onUpdateWorkingHours(editDayOfWeek, updates);

      setSuccessMessage('تم تعديل ساعات العمل بنجاح');
      closeEditModal();
    } catch (error) {
      console.error('Update working hours error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء تعديل ساعات العمل');
    }
  };

  return {
    animateIn,
    hoveredCardIndex,
    setHoveredCardIndex,
    isMobile,

    isEditModalOpen,
    editDayOfWeek,
    editStartTime,
    setEditStartTime,
    editEndTime,
    setEditEndTime,
    editIsActive,
    setEditIsActive,

    successMessage,
    errorMessage,

    closeEditModal,
    getPressHandlers,
    getPressableStyle,
    openEditModal,
    handleDayStatusToggle,
    handleSaveEdit,
    getDayName,
  };
}

export default useWorkingHoursPageState;