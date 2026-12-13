// VeloSuite mark: the crystal "V" logo (public/assets/velosuite-mark.png, 192px for sharp 2x/3x screens).
export function VeloMark({ size = 30 }) {
  return <img src="/assets/velosuite-mark.png" width={size} height={size} alt="" className="shrink-0" style={{ width: size, height: size }} />
}

export function Wordmark({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <VeloMark />
      <span className="text-[1.3rem] font-extrabold tracking-tight">
        Velo<span className="font-semibold">Suite</span>
      </span>
    </span>
  )
}
