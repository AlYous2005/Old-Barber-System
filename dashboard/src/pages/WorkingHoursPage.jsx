import PageFeedbackAlerts from "../components/shared/PageFeedbackAlerts";
import styles from "../styles/workingHoursPageStyles";
import useWorkingHoursPageState from "../hooks/working-hours/useWorkingHoursPageState";
import WorkingHoursHeader from "../components/working-hours/WorkingHoursHeader";
import WorkingHoursDaysSection from "../components/working-hours/WorkingHoursDaysSection";
import WorkingHoursEditModal from "../components/working-hours/WorkingHoursEditModal";

function WorkingHoursPage({
  workingHours,
  loading,
  onUpdateWorkingHours,
  actionLoadingDay,
}) {
  const {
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
  } = useWorkingHoursPageState({
    onUpdateWorkingHours,
  });

  return (
    <section
      style={{
        ...styles.sectionCard,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? "translateY(0)" : "translateY(18px)",
        transition: "opacity 0.45s ease, transform 0.45s ease",
      }}
    >
      <WorkingHoursHeader animateIn={animateIn} />

      <PageFeedbackAlerts
        successMessage={successMessage}
        errorMessage={errorMessage}
      />

      <WorkingHoursDaysSection
        loading={loading}
        workingHours={workingHours}
        animateIn={animateIn}
        hoveredCardIndex={hoveredCardIndex}
        setHoveredCardIndex={setHoveredCardIndex}
        actionLoadingDay={actionLoadingDay}
        getPressHandlers={getPressHandlers}
        getPressableStyle={getPressableStyle}
        openEditModal={openEditModal}
        getDayName={getDayName}
      />

      <WorkingHoursEditModal
        isEditModalOpen={isEditModalOpen}
        closeEditModal={closeEditModal}
        isMobile={isMobile}
        editDayOfWeek={editDayOfWeek}
        editStartTime={editStartTime}
        setEditStartTime={setEditStartTime}
        editEndTime={editEndTime}
        setEditEndTime={setEditEndTime}
        editIsActive={editIsActive}
        setEditIsActive={setEditIsActive}
        actionLoadingDay={actionLoadingDay}
        getPressHandlers={getPressHandlers}
        getPressableStyle={getPressableStyle}
        handleDayStatusToggle={handleDayStatusToggle}
        handleSaveEdit={handleSaveEdit}
        getDayName={getDayName}
      />
    </section>
  );
}

export default WorkingHoursPage;
