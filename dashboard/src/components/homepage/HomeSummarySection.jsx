import SummaryCards from "../achievements/SummaryCards";

function HomeSummarySection({
  summaryRef,
  isVisible,
  summary,
  selectedMetric,
  onSelectMetric,
}) {
  return (
    <section
      ref={summaryRef}
      className={`reveal-on-scroll reveal-delay-2 ${
        isVisible ? "is-visible" : ""
      }`}
      style={styles.section}
    >
      <SummaryCards
        summary={summary}
        selectedMetric={selectedMetric}
        onSelectMetric={onSelectMetric}
      />
    </section>
  );
}

const styles = {
  section: {
    marginBottom: "6px",
  },
};

export default HomeSummarySection;