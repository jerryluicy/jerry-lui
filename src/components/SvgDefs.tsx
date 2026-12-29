// Presentational only: ink-bleed filters used by the sheet and stamp styles.
function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="ink-bleed-heavy" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={4} seed={11} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={3.4} />
        </filter>
      </defs>
    </svg>
  )
}

export default SvgDefs
