import { useState } from "react";
import PageFeedbackAlerts from "../components/shared/PageFeedbackAlerts";
import styles from "../styles/closuresPageStyles";
import useClosuresPageState from "../hooks/closures/useClosuresPageState";
import useTimeBlocksPageState from "../hooks/closures/useTimeBlocksPageState";
import ClosuresHeader from "../components/closures/ClosuresHeader";
import AvailabilitySubnav from "../components/closures/AvailabilitySubnav";
import ClosureAddCard from "../components/closures/ClosureAddCard";
import ClosuresListSection from "../components/closures/ClosuresListSection";
import ClosureEditModal from "../components/closures/ClosureEditModal";
import ClosureDeleteConfirmModal from "../components/closures/ClosureDeleteConfirmModal";
import TimeBlockAddCard from "../components/closures/TimeBlockAddCard";
import TimeBlocksListSection from "../components/closures/TimeBlocksListSection";
import TimeBlockEditModal from "../components/closures/TimeBlockEditModal";
import TimeBlockDeleteConfirmModal from "../components/closures/TimeBlockDeleteConfirmModal";

function ClosuresPage({
  closures,
  timeBlocks,
  loading,
  onCreateClosure,
  onUpdateClosure,
  onDeleteClosure,
  onCreateTimeBlock,
  onUpdateTimeBlock,
  onDeleteTimeBlock,
  actionLoadingId,
  timeBlockActionLoadingId,
}) {
  const [mainTab, setMainTab] = useState("full_day");

  const closuresState = useClosuresPageState({
    onCreateClosure,
    onUpdateClosure,
    onDeleteClosure,
  });

  const timeBlocksState = useTimeBlocksPageState({
    onCreateTimeBlock,
    onUpdateTimeBlock,
    onDeleteTimeBlock,
  });

  const setMainTabSafe = (next) => {
    closuresState.closeEditModal();
    closuresState.closeDeleteConfirm();
    timeBlocksState.closeEditModal();
    timeBlocksState.closeDeleteConfirm();
    setMainTab(next);
  };

  const mergedSuccess =
    closuresState.successMessage || timeBlocksState.successMessage;
  const mergedError = closuresState.errorMessage || timeBlocksState.errorMessage;

  return (
    <section
      style={{
        ...styles.sectionCard,
        opacity: closuresState.animateIn ? 1 : 0,
        transform: closuresState.animateIn ? "translateY(0)" : "translateY(18px)",
        transition: "opacity 0.45s ease, transform 0.45s ease",
      }}
    >
      <ClosuresHeader animateIn={closuresState.animateIn} />

      <AvailabilitySubnav
        mainTab={mainTab}
        setMainTab={setMainTabSafe}
        animateIn={closuresState.animateIn}
      />

      <PageFeedbackAlerts
        successMessage={mergedSuccess}
        errorMessage={mergedError}
      />

      <div
        className="closures-tab-content"
        key={mainTab}
        style={styles.tabContentShell}
      >
      {mainTab === "full_day" ? (
        <>
          <ClosureAddCard
            animateIn={closuresState.animateIn}
            newClosureDate={closuresState.newClosureDate}
            setNewClosureDate={closuresState.setNewClosureDate}
            newClosureReason={closuresState.newClosureReason}
            setNewClosureReason={closuresState.setNewClosureReason}
            actionLoadingId={actionLoadingId}
            getPressHandlers={closuresState.getPressHandlers}
            getPressableStyle={closuresState.getPressableStyle}
            handleCreateClosure={closuresState.handleCreateClosure}
            handleResetAddForm={closuresState.handleResetAddForm}
          />

          <ClosuresListSection
            loading={loading}
            closures={closures}
            animateIn={closuresState.animateIn}
            hoveredCardIndex={closuresState.hoveredCardIndex}
            setHoveredCardIndex={closuresState.setHoveredCardIndex}
            actionLoadingId={actionLoadingId}
            getPressHandlers={closuresState.getPressHandlers}
            getPressableStyle={closuresState.getPressableStyle}
            openEditModal={closuresState.openEditModal}
            openDeleteConfirm={closuresState.openDeleteConfirm}
          />

          <ClosureEditModal
            isEditModalOpen={closuresState.isEditModalOpen}
            closeEditModal={closuresState.closeEditModal}
            editClosureDate={closuresState.editClosureDate}
            setEditClosureDate={closuresState.setEditClosureDate}
            editClosureReason={closuresState.editClosureReason}
            setEditClosureReason={closuresState.setEditClosureReason}
            editClosureId={closuresState.editClosureId}
            actionLoadingId={actionLoadingId}
            getPressHandlers={closuresState.getPressHandlers}
            getPressableStyle={closuresState.getPressableStyle}
            handleSaveEdit={closuresState.handleSaveEdit}
          />

          <ClosureDeleteConfirmModal
            isDeleteConfirmOpen={closuresState.isDeleteConfirmOpen}
            closeDeleteConfirm={closuresState.closeDeleteConfirm}
            deleteTarget={closuresState.deleteTarget}
            actionLoadingId={actionLoadingId}
            getPressHandlers={closuresState.getPressHandlers}
            getPressableStyle={closuresState.getPressableStyle}
            handleDeleteClosure={closuresState.handleDeleteClosure}
          />
        </>
      ) : (
        <>
          <TimeBlockAddCard
            animateIn={timeBlocksState.animateIn}
            formBlockType={timeBlocksState.formBlockType}
            setFormBlockType={timeBlocksState.setFormBlockType}
            formSpecificDate={timeBlocksState.formSpecificDate}
            setFormSpecificDate={timeBlocksState.setFormSpecificDate}
            formStartTime={timeBlocksState.formStartTime}
            setFormStartTime={timeBlocksState.setFormStartTime}
            formEndTime={timeBlocksState.formEndTime}
            setFormEndTime={timeBlocksState.setFormEndTime}
            formReason={timeBlocksState.formReason}
            setFormReason={timeBlocksState.setFormReason}
            timeBlockActionLoadingId={timeBlockActionLoadingId}
            getPressHandlers={timeBlocksState.getPressHandlers}
            getPressableStyle={timeBlocksState.getPressableStyle}
            handleCreateTimeBlock={timeBlocksState.handleCreateTimeBlock}
            handleResetAddForm={timeBlocksState.handleResetAddForm}
          />

          <TimeBlocksListSection
            loading={loading}
            timeBlocks={timeBlocks}
            animateIn={timeBlocksState.animateIn}
            hoveredCardIndex={timeBlocksState.hoveredCardIndex}
            setHoveredCardIndex={timeBlocksState.setHoveredCardIndex}
            timeBlockActionLoadingId={timeBlockActionLoadingId}
            getPressHandlers={timeBlocksState.getPressHandlers}
            getPressableStyle={timeBlocksState.getPressableStyle}
            openEditModal={timeBlocksState.openEditModal}
            openDeleteConfirm={timeBlocksState.openDeleteConfirm}
          />

          <TimeBlockEditModal
            isEditModalOpen={timeBlocksState.isEditModalOpen}
            closeEditModal={timeBlocksState.closeEditModal}
            editBlockType={timeBlocksState.editBlockType}
            setEditBlockType={timeBlocksState.setEditBlockType}
            editSpecificDate={timeBlocksState.editSpecificDate}
            setEditSpecificDate={timeBlocksState.setEditSpecificDate}
            editStartTime={timeBlocksState.editStartTime}
            setEditStartTime={timeBlocksState.setEditStartTime}
            editEndTime={timeBlocksState.editEndTime}
            setEditEndTime={timeBlocksState.setEditEndTime}
            editReason={timeBlocksState.editReason}
            setEditReason={timeBlocksState.setEditReason}
            editBlockId={timeBlocksState.editBlockId}
            timeBlockActionLoadingId={timeBlockActionLoadingId}
            getPressHandlers={timeBlocksState.getPressHandlers}
            getPressableStyle={timeBlocksState.getPressableStyle}
            handleSaveEdit={timeBlocksState.handleSaveEdit}
          />

          <TimeBlockDeleteConfirmModal
            isDeleteConfirmOpen={timeBlocksState.isDeleteConfirmOpen}
            closeDeleteConfirm={timeBlocksState.closeDeleteConfirm}
            deleteTarget={timeBlocksState.deleteTarget}
            timeBlockActionLoadingId={timeBlockActionLoadingId}
            getPressHandlers={timeBlocksState.getPressHandlers}
            getPressableStyle={timeBlocksState.getPressableStyle}
            handleDeleteTimeBlock={timeBlocksState.handleDeleteTimeBlock}
          />
        </>
      )}
      </div>
    </section>
  );
}

export default ClosuresPage;
