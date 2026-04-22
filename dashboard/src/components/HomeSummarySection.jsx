import SummaryCards from './SummaryCards';

function HomeSummarySection({
  summaryRef,
  isVisible,
  summary,
  selectedMetric,
  onSelectMetric,
}) {
  return (
    <div
      ref={summaryRef}
      className={`reveal-on-scroll reveal-delay-2 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SummaryCards
        summary={summary}
        selectedMetric={selectedMetric}
        onSelectMetric={onSelectMetric}
      />
    </div>
  );
}

export default HomeSummarySection;