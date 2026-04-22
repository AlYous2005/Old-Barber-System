function SectionHeader({
  title,
  subtitle,
  headerRef,
  isVisible,
  wrapStyle,
  titleStyle,
  subtitleStyle,
}) {
  return (
    <div
      ref={headerRef}
      className={`reveal-on-scroll ${isVisible ? 'is-visible' : ''}`}
      style={wrapStyle}
    >
      <h2 style={titleStyle}>{title}</h2>
      <p style={subtitleStyle}>{subtitle}</p>
    </div>
  );
}

export default SectionHeader;