import { useCallback, useEffect, useState } from 'react';

function useServicesPageState({
  onCreateService,
  onUpdateService,
  onDeleteService,
  onViewLinkedAppointments,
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
        const { serviceId } = confirmPayload;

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
              payload: confirmPayload,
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

  return {
    serviceName,
    setServiceName,
    durationMinutes,
    setDurationMinutes,
    servicePrice,
    setServicePrice,

    isEditModalOpen,
    editServiceId,
    editServiceName,
    setEditServiceName,
    editDurationMinutes,
    setEditDurationMinutes,
    editServicePrice,
    setEditServicePrice,

    successMessage,
    errorMessage,
    hoveredCardId,
    setHoveredCardId,
    animateIn,
    isCompact,

    isConfirmModalOpen,
    confirmActionType,
    confirmPayload,
    confirmLoading,
    confirmTitle,
    confirmMessage,
    confirmConfirmText,
    confirmCancelText,

    getPressHandlers,
    getPressableStyle,

    openConfirm,
    closeConfirm,
    resetForm,
    closeEditModal,
    increaseDuration,
    decreaseDuration,
    increasePrice,
    decreasePrice,
    increaseEditDuration,
    decreaseEditDuration,
    increaseEditPrice,
    decreaseEditPrice,
    handleSubmit,
    handleEdit,
    handleDelete,
    handleSaveEdit,
    handleConfirmYes,
  };
}

export default useServicesPageState;