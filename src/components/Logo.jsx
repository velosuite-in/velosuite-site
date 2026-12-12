// VeloSuite mark: a brass "V" cut into a bottle-green tile.
export function VeloMark({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0c3a2c" />
      <path d="M8 9.5 16 23.5 24 9.5" fill="none" stroke="#e4d0a0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.5 9.5h7" stroke="#e4d0a0" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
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
