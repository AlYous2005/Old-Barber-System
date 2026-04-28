import PageFeedbackAlerts from "../components/shared/PageFeedbackAlerts";
import styles from "../styles/servicesPageStyles";
import useServicesPageState from "../hooks/services/useServicesPageState";
import ServicesFormCard from "../components/services/ServicesFormCard";
import ServicesBanner from "../components/services/ServicesBanner";
import ServicesGridSection from "../components/services/ServicesGridSection";
import ServiceEditModal from "../components/services/ServiceEditModal";
import ServiceConfirmModal from "../components/services/ServiceConfirmModal";

function ServicesPage({
  services,
  loading,
  onCreateService,
  onUpdateService,
  onDeleteService,
  onViewLinkedAppointments,
  actionLoadingId,
}) {
  const {
    serviceName,
    setServiceName,
    durationMinutes,
    setDurationMinutes,
    servicePrice,
    setServicePrice,

    isEditModalOpen,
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
  } = useServicesPageState({
    onCreateService,
    onUpdateService,
    onDeleteService,
    onViewLinkedAppointments,
  });

  return (
    <section style={styles.pageSection}>
      <PageFeedbackAlerts
        successMessage={successMessage}
        errorMessage={errorMessage}
      />

      <ServicesFormCard
        animateIn={animateIn}
        serviceName={serviceName}
        setServiceName={setServiceName}
        durationMinutes={durationMinutes}
        setDurationMinutes={setDurationMinutes}
        servicePrice={servicePrice}
        setServicePrice={setServicePrice}
        getPressHandlers={getPressHandlers}
        getPressableStyle={getPressableStyle}
        increaseDuration={increaseDuration}
        decreaseDuration={decreaseDuration}
        increasePrice={increasePrice}
        decreasePrice={decreasePrice}
        handleSubmit={handleSubmit}
        openConfirm={openConfirm}
      />

      <ServicesBanner animateIn={animateIn} />

      <ServicesGridSection
        loading={loading}
        services={services}
        animateIn={animateIn}
        hoveredCardId={hoveredCardId}
        setHoveredCardId={setHoveredCardId}
        actionLoadingId={actionLoadingId}
        isCompact={isCompact}
        getPressHandlers={getPressHandlers}
        getPressableStyle={getPressableStyle}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        openConfirm={openConfirm}
      />

      <ServiceEditModal
        isEditModalOpen={isEditModalOpen}
        closeEditModal={closeEditModal}
        editServiceName={editServiceName}
        setEditServiceName={setEditServiceName}
        editDurationMinutes={editDurationMinutes}
        setEditDurationMinutes={setEditDurationMinutes}
        editServicePrice={editServicePrice}
        setEditServicePrice={setEditServicePrice}
        getPressHandlers={getPressHandlers}
        getPressableStyle={getPressableStyle}
        decreaseEditDuration={decreaseEditDuration}
        increaseEditDuration={increaseEditDuration}
        decreaseEditPrice={decreaseEditPrice}
        increaseEditPrice={increaseEditPrice}
        handleSaveEdit={handleSaveEdit}
      />

      <ServiceConfirmModal
        isConfirmModalOpen={isConfirmModalOpen}
        closeConfirm={closeConfirm}
        confirmActionType={confirmActionType}
        confirmPayload={confirmPayload}
        confirmLoading={confirmLoading}
        confirmTitle={confirmTitle}
        confirmMessage={confirmMessage}
        confirmConfirmText={confirmConfirmText}
        confirmCancelText={confirmCancelText}
        getPressHandlers={getPressHandlers}
        getPressableStyle={getPressableStyle}
        handleConfirmYes={handleConfirmYes}
        onViewLinkedAppointments={onViewLinkedAppointments}
      />
    </section>
  );
}

export default ServicesPage;
