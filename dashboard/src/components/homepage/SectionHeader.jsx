function SectionHeader({
  title,
  subtitle,
  eyebrow,
  statusText,
  badgeText,
  headerRef,
  isVisible,
  wrapStyle,
  titleStyle,
  subtitleStyle,
}) {
  return (
    <div
      ref={headerRef}
      className={`reveal-on-scroll ${isVisible ? "is-visible" : ""}`}
      style={{
        ...wrapStyle,
        position: "relative",
      }}
    >
    <div className="pointer-events-none absolute left-1/2 -top-2 h-36 w-80 -translate-x-1/2 rounded-full bg-slate-100/80 blur-3xl sm:h-40 sm:w-88" />      
    <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center overflow-hidden rounded-4xl border border-white/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.9)_0%,rgba(248,250,252,0.8)_48%,rgba(250,246,242,0.7)_100%)] px-5 py-6 text-center shadow-[0_24px_80px_rgba(148,163,184,0.12)] backdrop-blur-xl ring-1 ring-black/2.5 sm:px-8 sm:py-8">        {" "}
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.95),rgba(226,232,240,0.9),transparent)]" />        
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.72),rgba(241,245,249,0.28),transparent_72%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.62),transparent_72%)]" />
        {eyebrow ? (
          <div className="mb-4 flex justify-center sm:mb-5">
            {" "}
          <span className="inline-flex items-center justify-center rounded-full border border-slate-200/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(244,247,250,0.92)_100%)] px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.24em] text-amber-700 shadow-[0_10px_24px_rgba(148,163,184,0.08)] backdrop-blur-md">              {" "}
              {eyebrow}
            </span>
          </div>
        ) : null}
        <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {" "}
          <h2
            style={titleStyle}
            className="max-w-[18ch] text-balance leading-[1.02] tracking-[-0.035em] drop-shadow-[0_1px_0_rgba(255,255,255,0.35)] sm:max-w-[20ch]"
          >
            {title}
          </h2>
          {badgeText ? (
            <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-[linear-gradient(135deg,rgba(180,83,9,0.94)_0%,rgba(234,88,12,0.92)_56%,rgba(217,119,6,0.94)_100%)] px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.17em] text-white shadow-[0_12px_28px_rgba(180,83,9,0.14)] ring-1 ring-white/10">
              {" "}
              <span className="h-1.5 w-1.5 rounded-full bg-white/90 shadow-[0_0_8px_rgba(255,255,255,0.75)]" />{" "}
              <span>{badgeText}</span>
            </span>
          ) : null}
        </div>
        <p
          style={subtitleStyle}
          className="mt-3 max-w-md text-balance text-[15px] font-medium leading-7 text-stone-600/90 sm:mt-4"
        >
          {subtitle}
        </p>
        {statusText ? (
          <p className="mt-3 max-w-md text-[12px] font-semibold leading-7 tracking-[0.01em] text-stone-400/85 sm:mt-4">
            {" "}
            {statusText}
          </p>
        ) : null}
      </div>
    </div>
  );
}



export default SectionHeader;
